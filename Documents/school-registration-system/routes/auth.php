<?php


use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Auth\ApplicationController;
use App\Http\Controllers\StaffController;


Route::post('register', [ApplicationController::class, 'store']);
Route::post('login', [ApplicationController::class, 'login']);
Route::delete('logout', [ApplicationController::class, 'logout']);
Route::post('registerStaff', [StaffController::class, 'store']);




