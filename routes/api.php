<?php

use App\Http\Controllers\AuthController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

use App\Http\Controllers\Admin\DestinasiController;
// use Illuminate\Support\Facades\Route;

use App\Http\Controllers\Settings\ProfileController;
use App\Http\Controllers\UlasanController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\DashboardController;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware(['auth:sanctum', 'verified'])->group(function () {
    
    
    Route::post('/ulasan', [UlasanController::class, 'store'])->name('ulasan.store');
    Route::post('/logout', [AuthController::class, 'logout']);

    
    Route::get('/destinasi', [DestinasiController::class, 'index']);
    Route::get('/destinasi/{id}', [DestinasiController::class, 'show']);

});




