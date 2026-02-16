<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Post;
use Illuminate\Http\Request;

class PostController extends Controller
{
    public function index()
    {
        return Post::query()->with(['user', 'book'])->latest()->paginate(15);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'user_id' => ['required', 'exists:users,id'],
            'content' => ['required', 'string'],
            'book_id' => ['nullable', 'exists:books,id'],
        ]);

        $post = Post::create($validated);

        return response()->json($post->load(['user', 'book']), 201);
    }

    public function show(Post $post)
    {
        return $post->load(['user', 'book']);
    }

    public function update(Request $request, Post $post)
    {
        $validated = $request->validate([
            'user_id' => ['sometimes', 'required', 'exists:users,id'],
            'content' => ['sometimes', 'required', 'string'],
            'book_id' => ['nullable', 'exists:books,id'],
        ]);

        $post->update($validated);

        return $post->fresh()->load(['user', 'book']);
    }

    public function destroy(Post $post)
    {
        $post->delete();

        return response()->noContent();
    }
}
