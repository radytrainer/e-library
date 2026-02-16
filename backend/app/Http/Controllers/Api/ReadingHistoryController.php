<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\ReadingHistory;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class ReadingHistoryController extends Controller
{
    public function index()
    {
        return ReadingHistory::query()->with(['user', 'book'])->latest()->paginate(15);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'user_id' => ['required', 'exists:users,id'],
            'book_id' => [
                'required',
                'exists:books,id',
                Rule::unique('reading_histories', 'book_id')->where(fn ($query) => $query
                    ->where('user_id', $request->input('user_id'))),
            ],
            'last_page' => ['required', 'integer', 'min:0'],
            'total_time_spent' => ['required', 'integer', 'min:0'],
        ], [
            'book_id.unique' => 'Reading history already exists for this user and book.',
        ]);

        $readingHistory = ReadingHistory::create($validated);

        return response()->json($readingHistory->load(['user', 'book']), 201);
    }

    public function show(ReadingHistory $readingHistory)
    {
        return $readingHistory->load(['user', 'book']);
    }

    public function update(Request $request, ReadingHistory $readingHistory)
    {
        $validated = $request->validate([
            'user_id' => ['sometimes', 'required', 'exists:users,id'],
            'book_id' => ['sometimes', 'required', 'exists:books,id'],
            'last_page' => ['sometimes', 'required', 'integer', 'min:0'],
            'total_time_spent' => ['sometimes', 'required', 'integer', 'min:0'],
        ]);

        $userId = $validated['user_id'] ?? $readingHistory->user_id;
        $bookId = $validated['book_id'] ?? $readingHistory->book_id;

        $request->validate([
            'book_id' => [Rule::unique('reading_histories', 'book_id')->ignore($readingHistory->id)->where(fn ($query) => $query
                ->where('user_id', $userId))],
        ], [
            'book_id.unique' => 'Reading history already exists for this user and book.',
        ]);

        $readingHistory->update(array_merge($validated, ['book_id' => $bookId]));

        return $readingHistory->fresh()->load(['user', 'book']);
    }

    public function destroy(ReadingHistory $readingHistory)
    {
        $readingHistory->delete();

        return response()->noContent();
    }
}
