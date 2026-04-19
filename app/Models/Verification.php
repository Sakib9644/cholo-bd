<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Verification extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'nid_photo',
        'selfie_with_nid',
        'status',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
