<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\Students;

class ParentModel extends Model
{
    protected $table = 'parents';

     protected $fillable = [
        'first_name',
        'last_name',
        'middle_name',
        'email',
        'relationship',
        'contact_number',
    ];


     public function students()
    {
        return $this->hasMany(Student::class, 'parent_id');
    }

    
}
