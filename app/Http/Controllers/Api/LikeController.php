<?php

namespace App\Http\Controllers\Api;

use App\Models\Like;
use App\Models\Post;
use App\Models\Comment;
use Illuminate\Http\Request;

class LikeController
{
    public function togglePost(Request $request, Post $post)
    {
        $like = Like::where('user_id', $request->user()->id)
            ->where('post_id', $post->id)
            ->first();

        if ($like) {
            $like->delete();
            return response()->json(['liked' => false]);
        }

        Like::create([
            'user_id' => $request->user()->id,
            'post_id' => $post->id,
        ]);

        return response()->json(['liked' => true], 201);
    }

    public function toggleComment(Request $request, Comment $comment)
    {
        $like = Like::where('user_id', $request->user()->id)
            ->where('comment_id', $comment->id)
            ->first();

        if ($like) {
            $like->delete();
            return response()->json(['liked' => false]);
        }

        Like::create([
            'user_id' => $request->user()->id,
            'comment_id' => $comment->id,
        ]);

        return response()->json(['liked' => true], 201);
    }
}
