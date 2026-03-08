<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\StudentApplicantsController;
use App\Http\Controllers\StaffController;

Route::middleware('auth:sanctum')->get('/user', function(Request $request) {
    return $request->user(); 
});

Route::middleware(['auth:sanctum'])->group(function () {

    Route::get('/student-applications', [StudentApplicantsController::class, 'index']);

    Route::patch('/student-applications/{id}/status', [StudentApplicantsController::class, 'updateStatus']);

    Route::put('/student-applications/{id}', [StudentApplicantsController::class, 'edit']);

    Route::delete('/student-applications/{id}', [StudentApplicantsController::class, 'delete']);

    Route::post('/courses', [StaffController::class, 'storeCourse']);   

    Route::post('/registerStaff', [StaffController::class, 'store']);
    

});


    Route::get('/courses', [StaffController::class, 'displayCourses']);

    Route::put('/courses/{id}', [StaffController::class, 'updateCourse']); 
     
    Route::delete('/courses/{id}', [StaffController::class, 'deleteCourse']); 