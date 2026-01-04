<?php

use App\Http\Controllers\Admin\DestinasiController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\Settings\ProfileController;
use App\Http\Controllers\UlasanController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\DashboardController;

Route::middleware(['auth', 'verified'])->group(function () {


    Route::get('/destinasi/detail_destinasi', function () {
        return Inertia::render('detail_destinasi');
    });

    Route::post('/ulasan', [UlasanController::class, 'store'])
        ->name('ulasan.store');



    Route::get('/settings/profile', function () {
        return Inertia::render('Profile');
    })->name('profile.edit');

    Route::patch('/settings/profile', [ProfileController::class, 'update'])
        ->name('profile.update');

    Route::delete('/settings/profile', [ProfileController::class, 'destroy'])
        ->name('profile.destroy');
});


Route::get('/homepage', function () {
    return Inertia::render('homepage');
})->name('homepage');


Route::get('/destinasi', [DestinasiController::class, 'index']);
Route::get('/destinasi/{id}', [DestinasiController::class, 'show']);



Route::get('/kebijakan-privasi', function () {
    return Inertia::render('kebijakanprivasi');
})->name('kebijakan.privasi');

Route::get('/', function () {
    return Inertia::render('homepage');
})->name('home');

Route::middleware(['auth', 'role:admin'])->group(function () {
    ;

    Route::get('dashboard', [DashboardController::class, 'dashboard'])->name('dashboard');

    Route::get('/admin/destinasipage', [DestinasiController::class, 'dashboard'])->name('destinasipage');
    Route::post('/destinasi', [DestinasiController::class, 'store'])->name('destinasi.store');
    Route::delete('/admin/destinasipage/{destinasi}', [DestinasiController::class, 'destroy'])->name('destinasi.destroy');
    Route::put('/admin/destinasipage/{destinasi}', [DestinasiController::class, 'update'])->name('destinasi.update');

    Route::get('/admin/ulasanpage', [UlasanController::class, 'dashboard'])->name('ulasanpage');
    Route::delete('/admin/ulasanpage/{ulasan}', [UlasanController::class, 'destroy'])->name('ulasan.destroy');

    Route::get('/admin/penggunapage', [UserController::class, 'dashboard'])->name('penggunapage');


});

Route::get('/berita', function () {
    return Inertia::render('berita');
})->name('berita');

require __DIR__ . '/settings.php';
