<?php

namespace App\Http\Controllers\Api;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ConnectionController
{
    public function toggle(Request $request, User $user)
    {
        $actor = $request->user();

        if ($actor->id === $user->id) {
            return response()->json(['message' => 'You cannot connect with yourself.'], 422);
        }

        $exists = DB::table('connections')
            ->where('user_id', $actor->id)
            ->where('connected_user_id', $user->id)
            ->exists();

        if ($exists) {
            DB::table('connections')
                ->where('user_id', $actor->id)
                ->where('connected_user_id', $user->id)
                ->delete();
            DB::table('connections')
                ->where('user_id', $user->id)
                ->where('connected_user_id', $actor->id)
                ->delete();

            $connected = false;
        } else {
            DB::table('connections')->insertOrIgnore([
                [
                    'user_id' => $actor->id,
                    'connected_user_id' => $user->id,
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
                [
                    'user_id' => $user->id,
                    'connected_user_id' => $actor->id,
                    'created_at' => now(),
                    'updated_at' => now(),
                ],
            ]);

            $connected = true;
        }

        return response()->json([
            'is_connected' => $connected,
            'connections_count' => $user->connections()->count(),
        ]);
    }
}
