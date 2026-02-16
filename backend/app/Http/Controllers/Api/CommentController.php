<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Comment;
use Illuminate\Http\Request;

class CommentController extends Controller
{
    public function index()
    {
        return Comment::query()->with(['user', 'book'])->latest()->paginate(15);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'user_id' => ['required', 'exists:users,id'],
            'book_id' => ['required', 'exists:books,id'],
            'comment' => ['required', 'string'],
        ]);

        $comment = Comment::create($validated);

        return response()->json($comment->load(['user', 'book']), 201);
    }

    public function show(Comment $comment)
    {
        return $comment->load(['user', 'book']);
    }

    public function update(Request $request, Comment $comment)
    {
        $validated = $request->validate([
            'user_id' => ['sometimes', 'required', 'exists:users,id'],
            'book_id' => ['sometimes', 'required', 'exists:books,id'],
            'comment' => ['sometimes', 'required', 'string'],
        ]);

        $comment->update($validated);

        return $comment->fresh()->load(['user', 'book']);
    }

    public function destroy(Comment $comment)
    {
        $comment->delete();

        return response()->noContent();
    }
}
