<?php

namespace App\Http\Controllers\Admin;

use App\Models\User;
use Illuminate\Http\Request;

class UserController
{
    public function index()
    {
        return response()->json(User::paginate(15));
    }

    public function show($id)
    {
        return response()->json(User::with(['posts', 'verification', 'skills'])->findOrFail($id));
    }

    public function destroy($id)
    {
        User::findOrFail($id)->delete();
        return response()->json(['message' => 'User deleted']);
    }

    public function toggleVerification($id)
    {
        $user = User::findOrFail($id);
        $user->update(['is_verified' => !$user->is_verified]);
        return response()->json($user);
    }
}
