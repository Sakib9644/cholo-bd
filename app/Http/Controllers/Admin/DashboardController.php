<?php

namespace App\Http\Controllers\Admin;

use App\Models\User;
use App\Models\Post;
use App\Models\Verification;
use Illuminate\Http\Request;

class DashboardController
{
    public function index()
    {
        return response()->json([
            'total_users' => User::count(),
            'total_posts' => Post::count(),
            'pending_verifications' => Verification::where('status', 'pending')->count(),
            'recent_users' => User::latest()->take(10)->get(),
            'recent_posts' => Post::with('user')->latest()->take(10)->get(),
        ]);
    }
}
