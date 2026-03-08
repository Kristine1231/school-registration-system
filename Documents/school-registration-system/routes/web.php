<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Auth\ApplicationController;



Route::post('login', [ApplicationController::class, 'login']);


Route::get('/{any}', fn () => view('welcome'))
    ->where('any', '.*');
require __DIR__.'/auth.php';



