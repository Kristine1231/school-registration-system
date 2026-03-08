<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Applicants extends Model
{
     protected $fillable = [
        'parent_id',
        'first_name',
        'last_name',
        'middle_name',
        'birthday',
        'course',
        'status',
    ];

    
}
