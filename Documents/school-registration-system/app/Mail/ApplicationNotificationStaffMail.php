<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;
use Illuminate\Queue\SerializesModels;

class ApplicationNotificationStaffMail extends Mailable
{
    use Queueable, SerializesModels;
    public $student;
    /**
     * Create a new message instance.
     */
    public function __construct($student)
    {
        $this->student = $student;
    }

    /**
     * Get the message envelope.
     */
    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'New School Application',
        );
    }

    /**
     * Get the message content definition.
     */
    public function content(): Content
    {
        return new Content(
            view: 'emails.notification-admin',
            with: [
                'studentName' => $this->student->first_name . ' '. $this->student->middle_name . ' ' . $this->student->last_name,
                'parentName' => $this->student->parent->first_name . ' ' . $this->student->parent->middle_name . ' ' . $this->student->parent->last_name ?? 'Parents',
                'relationship' => $this->student->parent->relationship ?? 'Relationship',
                'course' => $this->student->course,
                'birthDate' => $this->student->birthday,
                'applicationDate' => $this->student->created_at->format('F d, Y'),
                'parentEmail' => $this->student->parent->email ?? 'No email provided',
                'contactNumber' => $this->student->parent->contact_number ?? 'No contact number provided',


                
            ],
        );
    }

    /**
     * Get the attachments for the message.
     *
     * @return array<int, \Illuminate\Mail\Mailables\Attachment>
     */
    public function attachments(): array
    {
        return [];
    }
}
