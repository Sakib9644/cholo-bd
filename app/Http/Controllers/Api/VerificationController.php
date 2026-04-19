<?php

namespace App\Http\Controllers\Api;

use App\Models\Verification;
use Illuminate\Http\Request;

class VerificationController
{
    public function store(Request $request)
    {
        $validated = $request->validate([
            'nid_photo' => 'required|image|max:2048',
            'selfie_with_nid' => 'required|image|max:2048',
        ]);

        $verification = Verification::updateOrCreate(
            ['user_id' => $request->user()->id],
            [
                'status' => 'pending',
                'nid_photo' => $validated['nid_photo']->store('verifications', 'public'),
                'selfie_with_nid' => $validated['selfie_with_nid']->store('verifications', 'public'),
            ]
        );

        return response()->json($verification, 201);
    }

    public function show(Request $request)
    {
        $verification = Verification::where('user_id', $request->user()->id)->first();
        return response()->json($verification);
    }
}
