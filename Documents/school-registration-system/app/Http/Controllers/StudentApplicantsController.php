<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Students;
use App\Mail\ApplicationApprovedMail;
use App\Mail\ApplicationRejectedMail;
use Illuminate\Support\Facades\Mail;
use App\Models\ParentModel;

class StudentApplicantsController extends Controller
{
    public function index(Request $request)
    {
       $query  = Students::with('parent');

        if ($request->status && $request->status !== 'all') {
            $query->where('status', $request->status);
        }

        $studentApplicants = $query->get();

        return response()->json($studentApplicants, 200);
    }

    public function updateStatus(Request $request, $id)
    {
        $request->validate([
            'status' => 'required|in:approved,rejected'
        ]);

        $student = Students::findOrFail($id);
        $student->status = $request->status;

        if ($request->status === 'approved') {
           
            $lastStudent = Students::whereNotNull('student_id')
                ->orderBy('student_id', 'desc')
                ->first();

            $student->student_id = $lastStudent ? $lastStudent->student_id + 1 : 250001;

            Mail::to($student->parent->email)->send(new ApplicationApprovedMail($student));

        } elseif ($request->status === 'rejected') {
            
            $student->student_id = null;

            Mail::to($student->parent->email)->send(new ApplicationRejectedMail($student));
        }

        $student->save();

        return response()->json([
            'message' => 'Status updated successfully',
            'student' => $student
        ]);
    }

   public function edit(Request $request, $id){
    $student = Students::with('parent')->findOrFail($id);

    // Update student fields
    $student->update([
        'first_name' => $request->student_first_name,
        'middle_name' => $request->student_middle_name,
        'last_name' => $request->student_last_name,
        'birthday' => $request->date_of_birth,
        'course' => $request->course,
    ]);

    // Update parent fields
    if ($student->parent) {
        $student->parent->update([
            'first_name' => $request->parent_first_name,
            'middle_name' => $request->parent_middle_name,
            'last_name' => $request->parent_last_name,
            'email' => $request->parent_email,
            'relationship' => $request->parent_relationship,
            'contact_number' => $request->parent_contact_number,
        ]);
    }

    return response()->json($student->load('parent'));
}

    public function delete($id) {
        $parent = ParentModel::find($id);
        $parent->delete(); // Students are deleted automatically

        return response()->json([
            'message' => 'Parent and all related students deleted successfully'
        ]);
    }

   
}
