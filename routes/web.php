<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\RumahSakitController;
use App\Http\Controllers\TpkuController;
use App\Http\Controllers\KlinikUtamaController;
use App\Http\Controllers\ApotekController;
use App\Http\Controllers\LaboratoriumController;
use App\Http\Controllers\HomecareController;
use App\Http\Controllers\MonitoringController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
*/

// Welcome page
Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

// Dashboard
Route::get('/dashboard', [DashboardController::class, 'index'])
->middleware(['auth', 'verified'])->name('dashboard');

// Semua route Rumah Sakit harus login
Route::middleware(['auth', 'verified'])->group(function () {
    // Monitoring
    Route::get('/monitoring', [MonitoringController::class, 'index'])
        ->name('monitoring.index');

    // Rumah Sakit CRUD
    Route::resource('rumah-sakit', RumahSakitController::class);

    // TPKU CRUD
    Route::resource('tpku', TpkuController::class);

    // Klinik Utama CRUD
    Route::resource('klinik-utama', KlinikUtamaController::class);

    // Apotek CRUD
    Route::resource('apotek', ApotekController::class);

    // Laboratorium CRUD
    Route::resource('laboratorium', LaboratoriumController::class);

    // Homecare CRUD
    Route::resource('homecare', HomecareController::class);



    // Profile
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

// Auth routes (login/register)
require __DIR__.'/auth.php';
