<?php

namespace App\Http\Controllers\Api;

use App\Models\Message;
use App\Models\User;
use Illuminate\Http\Request;

class MessageController
{
    public function index(Request $request)
    {
        $messages = Message::where(function ($query) use ($request) {
            $query->where('sender_id', $request->user()->id)
                  ->orWhere('recipient_id', $request->user()->id);
        })
        ->with(['sender', 'recipient'])
        ->latest()
        ->paginate(20);

        return response()->json($messages);
    }

    public function store(Request $request, User $user)
    {
        $validated = $request->validate([
            'content' => 'required|string',
        ]);

        $message = Message::create([
            'sender_id' => $request->user()->id,
            'recipient_id' => $user->id,
            'content' => $validated['content'],
        ]);

        return response()->json($message->load(['sender', 'recipient']), 201);
    }

    public function conversation(User $user, Request $request)
    {
        $messages = Message::where(function ($query) use ($request, $user) {
            $query->where('sender_id', $request->user()->id)
                  ->where('recipient_id', $user->id)
                  ->orWhere('sender_id', $user->id)
                  ->where('recipient_id', $request->user()->id);
        })
        ->with(['sender', 'recipient'])
        ->latest()
        ->paginate(20);

        return response()->json($messages);
    }
}
