<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Storage;

class ProductController extends Controller
{
    /**
     * Display a listing of products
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
            $query = Product::query();

            // Filter by category if provided
            if ($request->has('category')) {
                $query->where('category', $request->category);
            }

            // Search by name if provided
            if ($request->has('search')) {
                $query->where('name', 'like', '%' . $request->search . '%');
            }

            // Order by created_at desc by default
            $products = $query->orderBy('created_at', 'desc')->get();

            return response()->json([
                'success' => true,
                'data' => $products,
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to fetch products',
            ], 500);
        }
    }

    /**
     * Store a newly created product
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
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'required|numeric|min:0',
            'category' => 'required|string|max:100',
            'rating' => 'nullable|numeric|min:0|max:5',
            'location' => 'nullable|string|max:255',
            'image' => 'nullable|string', // Can be base64 or URL
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => $validator->errors()->first(),
            ], 400);
        }

        try {
            $data = $request->only(['name', 'description', 'price', 'category', 'rating', 'location']);
            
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
                    
                    $fileName = 'prod_' . uniqid() . '.' . $type;
                    $filePath = 'uploads/products/' . $fileName;
                    
                    // Save to public directory
                    Storage::disk('public')->put($filePath, $imageData);
                    $data['image'] = '/storage/' . $filePath;
                } else {
                    // It's already a URL or path
                    $data['image'] = $request->image;
                }
            }

            $product = Product::create($data);

            return response()->json([
                'success' => true,
                'message' => 'Product created successfully',
                'data' => $product,
            ], 201);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to create product',
                'error' => $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Display the specified product
     */
    public function show($id)
    {
        try {
            $product = Product::findOrFail($id);

            return response()->json([
                'success' => true,
                'data' => $product,
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Product not found',
            ], 404);
        }
    }

    /**
     * Update the specified product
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
            'name' => 'sometimes|required|string|max:255',
            'description' => 'nullable|string',
            'price' => 'sometimes|required|numeric|min:0',
            'category' => 'sometimes|required|string|max:100',
            'rating' => 'nullable|numeric|min:0|max:5',
            'location' => 'nullable|string|max:255',
            'image' => 'nullable|string',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => $validator->errors()->first(),
            ], 400);
        }

        try {
            $product = Product::findOrFail($id);
            
            $data = $request->only(['name', 'description', 'price', 'category', 'rating', 'location']);
            
            // Handle image update if provided
            if ($request->has('image')) {
                $imageData = $request->image;
                
                // Check if it's a base64 image
                if (preg_match('/^data:image\/(\w+);base64,/', $imageData, $type)) {
                    // Delete old image if exists and is stored locally
                    if ($product->image && str_starts_with($product->image, '/storage/')) {
                        $oldPath = str_replace('/storage/', '', $product->image);
                        Storage::disk('public')->delete($oldPath);
                    }
                    
                    $imageData = substr($imageData, strpos($imageData, ',') + 1);
                    $type = strtolower($type[1]);
                    $imageData = base64_decode($imageData);
                    
                    if ($imageData === false) {
                        throw new \Exception('Base64 decode failed');
                    }
                    
                    $fileName = 'prod_' . uniqid() . '.' . $type;
                    $filePath = 'uploads/products/' . $fileName;
                    
                    Storage::disk('public')->put($filePath, $imageData);
                    $data['image'] = '/storage/' . $filePath;
                } else {
                    $data['image'] = $request->image;
                }
            }

            $product->update($data);

            return response()->json([
                'success' => true,
                'message' => 'Product updated successfully',
                'data' => $product,
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to update product',
                'error' => $e->getMessage(),
            ], 500);
        }
    }

    /**
     * Remove the specified product
     */
    public function destroy($id)
    {
        try {
            $product = Product::findOrFail($id);
            
            // Delete image if exists and is stored locally
            if ($product->image && str_starts_with($product->image, '/storage/')) {
                $path = str_replace('/storage/', '', $product->image);
                Storage::disk('public')->delete($path);
            }
            
            $product->delete();

            return response()->json([
                'success' => true,
                'message' => 'Product deleted successfully',
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'success' => false,
                'message' => 'Failed to delete product',
            ], 500);
        }
    }
}
