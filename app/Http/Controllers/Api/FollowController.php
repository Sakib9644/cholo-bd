<?php

namespace App\Http\Controllers\Api;

use App\Models\User;
use Illuminate\Http\Request;

class FollowController
{
    public function toggle(Request $request, User $user)
    {
        $actor = $request->user();

        if ($actor->id === $user->id) {
            return response()->json(['message' => 'You cannot follow yourself.'], 422);
        }

        $isFollowing = $actor->following()->where('followed_id', $user->id)->exists();

        if ($isFollowing) {
            $actor->following()->detach($user->id);
        } else {
            $actor->following()->attach($user->id);
        }

        return response()->json([
            'is_following' => !$isFollowing,
            'followers_count' => $user->followers()->count(),
            'following_count' => $actor->following()->count(),
        ]);
    }
}
