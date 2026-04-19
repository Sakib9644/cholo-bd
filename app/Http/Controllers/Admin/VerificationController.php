<?php

namespace App\Http\Controllers\Admin;

use App\Models\Verification;
use Illuminate\Http\Request;

class VerificationController
{
    public function index()
    {
        return response()->json(
            Verification::with('user')
                ->where('status', 'pending')
                ->paginate(15)
        );
    }

    public function approve($id)
    {
        $verification = Verification::findOrFail($id);
        $verification->update(['status' => 'approved']);
        $verification->user->update(['is_verified' => true]);

        return response()->json($verification);
    }

    public function reject($id)
    {
        $verification = Verification::findOrFail($id);
        $verification->update(['status' => 'rejected']);

        return response()->json($verification);
    }
}
