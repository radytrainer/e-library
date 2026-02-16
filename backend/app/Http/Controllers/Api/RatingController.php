<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Rating;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class RatingController extends Controller
{
    public function index()
    {
        return Rating::query()->with(['user', 'book'])->latest()->paginate(15);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'user_id' => ['required', 'exists:users,id'],
            'book_id' => [
                'required',
                'exists:books,id',
                Rule::unique('ratings', 'book_id')->where(fn ($query) => $query
                    ->where('user_id', $request->input('user_id'))),
            ],
            'rating' => ['required', 'integer', 'between:1,5'],
        ], [
            'book_id.unique' => 'This user already rated this book.',
        ]);

        $rating = Rating::create($validated);

        return response()->json($rating->load(['user', 'book']), 201);
    }

    public function show(Rating $rating)
    {
        return $rating->load(['user', 'book']);
    }

    public function update(Request $request, Rating $rating)
    {
        $validated = $request->validate([
            'user_id' => ['sometimes', 'required', 'exists:users,id'],
            'book_id' => ['sometimes', 'required', 'exists:books,id'],
            'rating' => ['sometimes', 'required', 'integer', 'between:1,5'],
        ]);

        $userId = $validated['user_id'] ?? $rating->user_id;
        $bookId = $validated['book_id'] ?? $rating->book_id;

        $request->validate([
            'book_id' => [Rule::unique('ratings', 'book_id')->ignore($rating->id)->where(fn ($query) => $query
                ->where('user_id', $userId))],
        ], [
            'book_id.unique' => 'This user already rated this book.',
        ]);

        $rating->update($validated);

        return $rating->fresh()->load(['user', 'book']);
    }

    public function destroy(Rating $rating)
    {
        $rating->delete();

        return response()->noContent();
    }
}
