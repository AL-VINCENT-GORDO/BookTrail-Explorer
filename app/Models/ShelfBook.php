<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ShelfBook extends Model
{
    protected $fillable = [
        'user_id',
        'open_library_key',
        'title',
        'author',
        'first_publish_year',
        'cover_id',
        'status',
        'rating',
        'takeaway',
    ];

    protected function casts(): array
    {
        return [
            'first_publish_year' => 'integer',
            'cover_id' => 'integer',
            'rating' => 'integer',
        ];
    }
}
