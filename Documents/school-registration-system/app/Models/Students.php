<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Models\ParentModel;

class Students extends Model
{
    protected $table = 'students';

    protected $fillable = [
        'parent_id',
        'first_name',
        'last_name',
        'middle_name',
        'birthday',
        'course',
        'status',
    ];

    public function parent()
    {
        return $this->belongsTo(ParentModel::class, 'parent_id');
    }
}
