<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\MitraController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Di sini tempat kamu daftarin route API. Semua route ini otomatis 
| dikasih prefix "/api".
|
*/

Route::apiResource('mitra', MitraController::class);
