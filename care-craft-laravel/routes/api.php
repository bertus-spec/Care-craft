<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Auth\AuthController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\DonationController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

// Authentication routes (compatible with existing native PHP endpoints)
Route::post('/login', [AuthController::class, 'login']);
Route::post('/register', [AuthController::class, 'register']);
Route::post('/logout', [AuthController::class, 'logout']);
Route::get('/session-check', [AuthController::class, 'checkSession']);
Route::post('/update-balance', [AuthController::class, 'updateBalance']);

// Product routes
Route::get('/products', [ProductController::class, 'index']);
Route::get('/products/{id}', [ProductController::class, 'show']);
Route::post('/products', [ProductController::class, 'store']);
Route::put('/products/{id}', [ProductController::class, 'update']);
Route::patch('/products/{id}', [ProductController::class, 'update']);
Route::delete('/products/{id}', [ProductController::class, 'destroy']);

// Donation routes
Route::get('/donations', [DonationController::class, 'index']);
Route::get('/donations/{id}', [DonationController::class, 'show']);
Route::post('/donations', [DonationController::class, 'store']);
Route::put('/donations/{id}', [DonationController::class, 'update']);
Route::patch('/donations/{id}', [DonationController::class, 'update']);
Route::delete('/donations/{id}', [DonationController::class, 'destroy']);
Route::post('/process-donation', [DonationController::class, 'processDonation']);

// Backward compatibility routes (map old PHP endpoints to new Laravel controllers)
Route::post('/server_side/login.php', [AuthController::class, 'login']);
Route::post('/server_side/register.php', [AuthController::class, 'register']);
Route::post('/server_side/logout.php', [AuthController::class, 'logout']);
Route::get('/server_side/session_check.php', [AuthController::class, 'checkSession']);
Route::post('/server_side/update_balance.php', [AuthController::class, 'updateBalance']);

Route::get('/server_side/read_products.php', [ProductController::class, 'index']);
Route::post('/server_side/create_product.php', [ProductController::class, 'store']);
Route::post('/server_side/update_product.php', function (Request $request) {
    $id = $request->input('id');
    if (!$id) {
        return response()->json(['success' => false, 'message' => 'Product ID required'], 400);
    }
    return app(ProductController::class)->update($request, $id);
});
Route::post('/server_side/delete_product.php', function (Request $request) {
    $id = $request->input('id');
    if (!$id) {
        return response()->json(['success' => false, 'message' => 'Product ID required'], 400);
    }
    return app(ProductController::class)->destroy($id);
});

Route::get('/server_side/read_donations.php', [DonationController::class, 'index']);
Route::post('/server_side/create_donation.php', [DonationController::class, 'store']);
Route::post('/server_side/update_donation.php', function (Request $request) {
    $id = $request->input('id');
    if (!$id) {
        return response()->json(['success' => false, 'message' => 'Donation ID required'], 400);
    }
    return app(DonationController::class)->update($request, $id);
});
Route::post('/server_side/delete_donation.php', function (Request $request) {
    $id = $request->input('id');
    if (!$id) {
        return response()->json(['success' => false, 'message' => 'Donation ID required'], 400);
    }
    return app(DonationController::class)->destroy($id);
});
Route::post('/server_side/process_donation.php', [DonationController::class, 'processDonation']);
