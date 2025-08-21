<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\ProductController;
use App\Http\Controllers\Api\OrderController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
| These routes are loaded by the RouteServiceProvider and assigned to the "api" middleware group.
| URL prefix is automatically "/api"
|--------------------------------------------------------------------------
*/

// ✅ Simple test route
Route::get('/ping', function () {
    return response()->json(['message' => 'API working!']);
});

// ✅ Products (GET only, no admin create/update here)
Route::get('/products', [ProductController::class, 'index']);     // list all products
Route::get('/products/{id}', [ProductController::class, 'show']); // single product by id

// ✅ Orders
Route::get('/orders', [OrderController::class, 'index']);         // list all orders
Route::get('/orders/{id}', [OrderController::class, 'show']);     // show single order
Route::post('/orders', [OrderController::class, 'store']);        // create new order
