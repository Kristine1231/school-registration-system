<h2>New Student Registration Submitted</h2>

<p>Dear Admin,</p>

<p>A new student registration has been submitted and is currently 
<strong>pending for review</strong>.</p>

<p><strong>Student Details:</strong></p>

<ul>
    <li><strong>Student Name:</strong> {{ $studentName }}</li>
    <li><strong>Course Applied:</strong> {{ $course }}</li>
    <li><strong>Birthday:</strong> {{ $birthDate }}</li>
    <li><strong>Date Applied:</strong> {{ $applicationDate }}</li>

</ul>

<p><strong>Parent / Guardian Details:</strong></p>

<ul>
    <li><strong>Name:</strong> {{ $parentName }}</li>
    <li><strong>Email:</strong> {{ $parentEmail }}</li>
    <li><strong>Contact Number:</strong> {{ $contactNumber }}</li>
    <li><strong>Relationship:</strong> {{ $relationship }}</li>
</ul>

<br>

<p>Please log in to the <strong><a href="{{ url('/admin-login') }}">Admin Dashboard</a></strong> to review and approve or reject this application.</p>

<br>

<p>Thank you.</p>
<p>School Registration System</p>