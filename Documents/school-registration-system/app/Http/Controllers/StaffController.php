<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use App\Models\Staff;
use App\Models\CourseModel;


class StaffController extends Controller
{
    public function store(Request $request){

        $staffData = $request->validate([
                'name' => 'required|string|max:255',
                'email' => 'required|email|unique:parents,email',
                'password' => 'required|min:6|confirmed',

            ]);

        $staffData['password'] = Hash::make($staffData['password']);
        $staff = Staff::create($staffData);

         return response()->json([
                'message' => 'Account Created.',
                'staff' => $staff
            ], 201);

    }

    public function storeCourse(Request $request){
        $createdCourses = [];
        foreach ($request->courses as $course){
            $createdCourses[] = CourseModel::create([
                'course' => $course
            ]);
        }

        return response()->json($createdCourses); // ✅
    }

    public function displayCourses(Request $request){
        $courses = CourseModel::all();

        return response()->json($courses);

    }

   
    public function updateCourse(Request $request, $id){
        $request->validate([
            'course' => 'required|string|max:255',
        ]);

        $course = CourseModel::findOrFail($id);
        $course->course = $request->course;
        $course->save();

        return response()->json([
            'message' => 'Course updated successfully',
            'course' => $course
        ]);
    }

    public function deleteCourse($id){
        $course = CourseModel::findOrFail($id);
        $course->delete();

        return response()->json([
            'message' => 'Course deleted successfully'
        ]);
    }
}
