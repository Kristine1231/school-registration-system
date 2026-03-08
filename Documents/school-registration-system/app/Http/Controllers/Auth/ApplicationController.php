<?php

namespace App\Http\Controllers\Auth;

use Illuminate\Http\Request;
use App\Models\ParentModel;
use App\Models\Students;
use Illuminate\Support\Facades\Mail;
use App\Mail\ApplicationReceivedMail;
use App\Http\Requests\Auth\LoginRequest;
use Illuminate\Support\Facades\Auth;
use Illuminate\Foundation\Auth\Staff as Authenticatable;
use App\Http\Controllers\Controller;
use App\Models\Staff;
use App\Mail\ApplicationNotificationStaffMail;

class ApplicationController extends Controller
{


   public function store(Request $request)
    {
            
            $parentData = $request->validate([
                'first_name' => 'required|string|max:255',
                'last_name' => 'required|string|max:255',
                'middle_name' => 'nullable|string|max:255',
                'email' => 'required|email|unique:parents,email',
                'relationship' => 'required|string|max:255',
                'contact_number' => 'required|string|max:12',
            ]);

            $parent = ParentModel::create($parentData);

            
            $studentData = $request->validate([
                'student_first_name' => 'required|string|max:255',
                'student_last_name' => 'required|string|max:255',
                'student_middle_name' => 'nullable|string|max:255',
                'date_of_birth' => 'required|date',
                'course' => 'required|string|max:255',
            ]);

            
            $student = Students::create([
                'first_name' => $studentData['student_first_name'],
                'last_name' => $studentData['student_last_name'],
                'middle_name' => $studentData['student_middle_name'] ?? null,
                'birthday' => $studentData['date_of_birth'],
                'course' => $studentData['course'],
                'parent_id' => $parent->id,
                'status' => 'pending',
            ]);

            Mail::to($parent->email)->send(new ApplicationReceivedMail($student));

            $admin = Staff::first();
            
            Mail::to($admin->email)->send(new ApplicationNotificationStaffMail($student));

            return response()->json([
                'message' => 'Registration successful!',
                'parent' => $parent,
                'student' => $student,
            ], 201);
        }


   public function login(Request $request)
    {
        $credentials = $request->only('email','password');

        if(Auth::attempt($request->only(['email','password']))) {
            
            $user = Staff::where('email', $request->get('email'))->first();
            $userToken = $user->createToken('access')->plainTextToken;

        return response()->json([
            'user' => $user,
            'token' => $userToken
        ]);
    }

        return response()->json([
            "message" => "Invalid credentials"
        ],401);
    }

    public function logout(Request $request)
    {
        Auth::logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->json([
            "message" => "Logged out"
        ]);
    }

    

}
