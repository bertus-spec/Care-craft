<?php

namespace App\Http\Controllers;

use App\Models\Donation;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Storage;

class DonationController extends Controller
{
    /**
     * Display a listing of donations
     */
    public function index(Request $request)
    {
        // Set CORS headers
        if ($request->isMethod('options')) {
            return response('', 200)
                ->header('Access-Control-Allow-Origin', '*')
                ->header('Access-Control-Allow-Methods', 'GET, OPTIONS')
                ->header('Access-Control-Allow-Headers', 'Content-Type');
        }

        try {
            $query = Donation::query();

            // Filter by category if provided
            if ($request->has('category')) {
                $query->where('category', $request->category);
            }

            // Filter by active status if provided
            if ($request->has('active') && $request->active == 'true') {
                $query->active();
            }

            // Search by title if provided
            if ($request->has('search')) {
                $query->where('title', 'like', '%' . $request->search . '%');
            }

            // Order by created_at desc by default
            $donations = $query->orderBy('created_at', 'desc')->get();

            // Add computed attributes
            $donations->each(function ($donation) {
                $donation->progress_percentage = $donation->progress_percentage;
                $donation->formatted_target = $donation->formatted_target_amount;
                $donation->formatted_current = $donation->formatted_current_amount;
            });

            return response()->json([
                'success' => true,
                'data' => $donations,
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch donations',
            ], 500);
        }
    }

    /**
     * Store a newly created donation
     */
    public function store(Request $request)
    {
        // Set CORS headers
        if ($request->isMethod('options')) {
            return response('', 200)
                ->header('Access-Control-Allow-Origin', '*')
                ->header('Access-Control-Allow-Methods', 'POST, OPTIONS')
                ->header('Access-Control-Allow-Headers', 'Content-Type');
        }

        $validator = Validator::make($request->all(), [
            'title' => 'required|string|max:255',
            'description' => 'nullable|string',
            'category' => 'required|string|max:100',
            'target_amount' => 'required|numeric|min:0',
            'image' => 'nullable|string', // Can be base64 or URL
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => $validator->errors()->first(),
            ], 400);
        }

        try {
            $data = $request->only(['title', 'description', 'category', 'target_amount']);
            $data['current_amount'] = 0; // Always start at 0
            
            // Handle image upload if provided
            if ($request->has('image')) {
                $imageData = $request->image;
                
                // Check if it's a base64 image
                if (preg_match('/^data:image\/(\w+);base64,/', $imageData, $type)) {
                    $imageData = substr($imageData, strpos($imageData, ',') + 1);
                    $type = strtolower($type[1]); // jpg, png, gif
                    $imageData = base64_decode($imageData);
                    
                    if ($imageData === false) {
                        throw new \Exception('Base64 decode failed');
                    }
                    
                    $fileName = 'don_' . uniqid() . '.' . $type;
                    $filePath = 'uploads/donations/' . $fileName;
                    
                    // Save to public directory
                    Storage::disk('public')->put($filePath, $imageData);
                    $data['image'] = '/storage/' . $filePath;
                } else {
                    // It's already a URL or path
                    $data['image'] = $request->image;
                }
            }

            $donation = Donation::create($data);

            return response()->json([
                'success' => true,
                'message' => 'Donation campaign created successfully',
                'data' => $donation,
            ], 201);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to create donation campaign',
                'error' => $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Display the specified donation
     */
    public function show($id)
    {
        try {
            $donation = Donation::findOrFail($id);
            
            // Add computed attributes
            $donation->progress_percentage = $donation->progress_percentage;
            $donation->formatted_target = $donation->formatted_target_amount;
            $donation->formatted_current = $donation->formatted_current_amount;

            return response()->json([
                'success' => true,
                'data' => $donation,
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Donation not found',
            ], 404);
        }
    }

    /**
     * Update the specified donation
     */
    public function update(Request $request, $id)
    {
        // Set CORS headers
        if ($request->isMethod('options')) {
            return response('', 200)
                ->header('Access-Control-Allow-Origin', '*')
                ->header('Access-Control-Allow-Methods', 'PUT, PATCH, OPTIONS')
                ->header('Access-Control-Allow-Headers', 'Content-Type');
        }

        $validator = Validator::make($request->all(), [
            'title' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'category' => 'sometimes|required|string|max:100',
            'target_amount' => 'sometimes|required|numeric|min:0',
            'image' => 'nullable|string',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => $validator->errors()->first(),
            ], 400);
        }

        try {
            $donation = Donation::findOrFail($id);
            
            // Don't allow updating current_amount through this endpoint
            $data = $request->only(['title', 'description', 'category', 'target_amount']);
            
            // Handle image update if provided
            if ($request->has('image')) {
                $imageData = $request->image;
                
                // Check if it's a base64 image
                if (preg_match('/^data:image\/(\w+);base64,/', $imageData, $type)) {
                    // Delete old image if exists and is stored locally
                    if ($donation->image && str_starts_with($donation->image, '/storage/')) {
                        $oldPath = str_replace('/storage/', '', $donation->image);
                        Storage::disk('public')->delete($oldPath);
                    }
                    
                    $imageData = substr($imageData, strpos($imageData, ',') + 1);
                    $type = strtolower($type[1]);
                    $imageData = base64_decode($imageData);
                    
                    if ($imageData === false) {
                        throw new \Exception('Base64 decode failed');
                    }
                    
                    $fileName = 'don_' . uniqid() . '.' . $type;
                    $filePath = 'uploads/donations/' . $fileName;
                    
                    Storage::disk('public')->put($filePath, $imageData);
                    $data['image'] = '/storage/' . $filePath;
                } else {
                    $data['image'] = $request->image;
                }
            }

            $donation->update($data);

            return response()->json([
                'success' => true,
                'message' => 'Donation campaign updated successfully',
                'data' => $donation,
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to update donation campaign',
                'error' => $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Remove the specified donation
     */
    public function destroy($id)
    {
        try {
            $donation = Donation::findOrFail($id);
            
            // Delete image if exists and is stored locally
            if ($donation->image && str_starts_with($donation->image, '/storage/')) {
                $path = str_replace('/storage/', '', $donation->image);
                Storage::disk('public')->delete($path);
            }
            
            $donation->delete();

            return response()->json([
                'success' => true,
                'message' => 'Donation campaign deleted successfully',
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to delete donation campaign',
            ], 500);
        }
    }

    /**
     * Process a donation from a user
     */
    public function processDonation(Request $request)
    {
        // Set CORS headers
        if ($request->isMethod('options')) {
            return response('', 200)
                ->header('Access-Control-Allow-Origin', '*')
                ->header('Access-Control-Allow-Methods', 'POST, OPTIONS')
                ->header('Access-Control-Allow-Headers', 'Content-Type');
        }

        $validator = Validator::make($request->all(), [
            'donation_id' => 'required|exists:donations,id',
            'amount' => 'required|numeric|min:1000',
            'user_id' => 'nullable|exists:users,id',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => $validator->errors()->first(),
            ], 400);
        }

        try {
            DB::beginTransaction();

            $donation = Donation::findOrFail($request->donation_id);
            $amount = $request->amount;
            
            // Check if user is authenticated or use provided user_id
            $userId = $request->user_id ?? (Auth::check() ? Auth::id() : null);
            
            if ($userId) {
                $user = User::findOrFail($userId);
                
                // Check if user has sufficient balance
                if ($user->balance < $amount) {
                    DB::rollBack();
                    return response()->json([
                        'success' => false,
                        'message' => 'Insufficient balance',
                    ], 400);
                }
                
                // Deduct from user balance
                $user->balance -= $amount;
                $user->save();
                
                // Update session if current user
                if (Auth::check() && Auth::id() == $userId) {
                    session(['user_balance' => $user->balance]);
                }
            }
            
            // Add to donation current amount
            $donation->current_amount += $amount;
            $donation->save();
            
            DB::commit();

            return response()->json([
                'success' => true,
                'message' => 'Donation processed successfully',
                'data' => [
                    'donation' => $donation,
                    'new_balance' => $userId ? $user->balance : null,
                    'progress_percentage' => $donation->progress_percentage,
                ],
            ]);

        } catch (\Exception $e) {
            DB::rollBack();
            return response()->json([
                'success' => false,
                'message' => 'Failed to process donation',
                'error' => $e->getMessage(),
            ], 500);
        }
    }
}
