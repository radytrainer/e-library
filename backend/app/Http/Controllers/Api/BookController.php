<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Book;
use Illuminate\Http\Request;

class BookController extends Controller
{
    public function index()
    {
        return Book::query()
            ->with(['category', 'author'])
            ->latest()
            ->paginate(15);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'description' => ['required', 'string'],
            'category_id' => ['required', 'exists:categories,id'],
            'author_id' => ['required', 'exists:users,id'],
            'pdf_path' => ['required', 'string', 'max:255'],
            'cover_image' => ['nullable', 'string', 'max:255'],
            'total_reads' => ['nullable', 'integer', 'min:0'],
            'average_rating' => ['nullable', 'numeric', 'between:0,5'],
        ]);

        $book = Book::create($validated);

        return response()->json($book->load(['category', 'author']), 201);
    }

    public function show(Book $book)
    {
        return $book->load(['category', 'author', 'ratings', 'comments']);
    }

    public function update(Request $request, Book $book)
    {
        $validated = $request->validate([
            'title' => ['sometimes', 'required', 'string', 'max:255'],
            'description' => ['sometimes', 'required', 'string'],
            'category_id' => ['sometimes', 'required', 'exists:categories,id'],
            'author_id' => ['sometimes', 'required', 'exists:users,id'],
            'pdf_path' => ['sometimes', 'required', 'string', 'max:255'],
            'cover_image' => ['nullable', 'string', 'max:255'],
            'total_reads' => ['sometimes', 'required', 'integer', 'min:0'],
            'average_rating' => ['sometimes', 'required', 'numeric', 'between:0,5'],
        ]);

        $book->update($validated);

        return $book->fresh()->load(['category', 'author']);
    }

    public function destroy(Book $book)
    {
        $book->delete();

        return response()->noContent();
    }
}
