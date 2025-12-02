<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\PageController;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "web" middleware group. Make something great!
|
*/

// Main pages
Route::get('/', function () {
    return view('pages.index');
})->name('home');

Route::get('/admin', function () {
    return view('pages.admin');
})->name('admin');

Route::get('/profile', function () {
    return view('pages.profile');
})->name('profile');

Route::get('/donation-detail', function () {
    return view('pages.donation-detail');
})->name('donation.detail');

Route::get('/products-detail', function () {
    return view('pages.products-detail');
})->name('products.detail');

Route::get('/geo-info', function () {
    return view('pages.geo-info');
})->name('geo.info');

Route::get('/report', function () {
    return view('pages.report');
})->name('report');
