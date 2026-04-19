<?php

namespace App\Http\Controllers\Api;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class UserController
{
    public function index(Request $request)
    {
        $query = User::query()->with(['skills']);

        $query->where('id', '!=', $request->user()->id);

        if ($search = $request->query('search')) {
            $query->where(function ($builder) use ($search) {
                $builder
                    ->where('first_name', 'like', "%{$search}%")
                    ->orWhere('last_name', 'like', "%{$search}%")
                    ->orWhere('username', 'like', "%{$search}%")
                    ->orWhere('professional_icon', 'like', "%{$search}%");
            });
        }

        if ($city = $request->query('city')) {
            $query->where('city', 'like', "%{$city}%");
        }

        $users = $query->latest()->paginate(12);

        return response()->json($users);
    }
    public function show(Request $request, $id)
    {
        $user = User::with(['posts', 'skills', 'verification'])
            ->withCount(['posts', 'followers', 'following', 'connections'])
            ->findOrFail($id);

        $viewer = $request->user();
        $isFollowing = $viewer->following()->where('followed_id', $user->id)->exists();
        $isConnected = $viewer->connections()->where('connected_user_id', $user->id)->exists();

        return response()->json(array_merge($user->toArray(), [
            'is_following' => $viewer->id !== $user->id && $isFollowing,
            'is_connected' => $viewer->id !== $user->id && $isConnected,
        ]));
    }

    public function update(Request $request)
    {
        $validated = $request->validate([
            'first_name' => 'string',
            'last_name' => 'string',
            'username' => 'nullable|string',
            'bio' => 'nullable|string|max:500',
            'city' => 'nullable|string',
            'phone' => 'nullable|string',
            'professional_icon' => 'nullable|string',
            'profile_image' => 'nullable|image|max:2048',
            'password' => 'nullable|string|min:8|confirmed',
        ]);

        if ($request->hasFile('profile_image')) {
            $path = $request->file('profile_image')->store('profiles', 'public');
            $validated['profile_image'] = Storage::url($path);
        }

        $request->user()->update($validated);

        return response()->json(
            $request->user()->load(['skills', 'verification', 'posts'])
                ->loadCount(['posts', 'followers', 'following', 'connections'])
        );
    }

    public function profile(Request $request)
    {
        $user = $request->user()->load(['skills', 'verification', 'posts'])
            ->loadCount(['posts', 'followers', 'following', 'connections']);

        return response()->json(array_merge($user->toArray(), [
            'is_following' => false,
            'is_connected' => false,
        ]));
    }
}
