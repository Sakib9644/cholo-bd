<?php

namespace App\Http\Middleware;

class AdminMiddleware
{
    public function handle($request, $next)
    {
        if (!$request->user() || !$request->user()->is_admin) {
            return response()->json(['message' => 'Unauthorized'], 403);
        }

        return $next($request);
    }
}
