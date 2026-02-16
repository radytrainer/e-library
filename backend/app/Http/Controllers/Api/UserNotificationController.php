<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\UserNotification;
use Illuminate\Http\Request;

class UserNotificationController extends Controller
{
    public function index()
    {
        return UserNotification::query()->with('user')->latest()->paginate(15);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'user_id' => ['required', 'exists:users,id'],
            'message' => ['required', 'string'],
            'is_read' => ['nullable', 'boolean'],
        ]);

        $notification = UserNotification::create($validated);

        return response()->json($notification->load('user'), 201);
    }

    public function show(UserNotification $notification)
    {
        return $notification->load('user');
    }

    public function update(Request $request, UserNotification $notification)
    {
        $validated = $request->validate([
            'user_id' => ['sometimes', 'required', 'exists:users,id'],
            'message' => ['sometimes', 'required', 'string'],
            'is_read' => ['sometimes', 'required', 'boolean'],
        ]);

        $notification->update($validated);

        return $notification->fresh()->load('user');
    }

    public function destroy(UserNotification $notification)
    {
        $notification->delete();

        return response()->noContent();
    }
}
