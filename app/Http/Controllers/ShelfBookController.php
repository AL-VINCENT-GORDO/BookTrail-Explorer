<?php

namespace App\Http\Controllers;

use App\Models\ShelfBook;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;

class ShelfBookController extends Controller
{
    public function index()
    {
        $books = ShelfBook::where('user_id', auth()->id())
            ->latest()
            ->get();

        return Inertia::render('Shelf/Index', [
            'books' => $books,
        ]);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'open_library_key' => [
                'required',
                'string',
                'max:255',
                Rule::unique('shelf_books', 'open_library_key')
                    ->where('user_id', auth()->id()),
            ],
            'title' => ['required', 'string', 'max:255'],
            'author' => ['nullable', 'string', 'max:255'],
            'first_publish_year' => ['nullable', 'integer', 'min:0'],
            'cover_id' => ['nullable', 'integer', 'min:1'],
            'status' => [
                'required',
                Rule::in(['want_to_read', 'reading', 'finished']),
            ],
        ]);

        ShelfBook::create([
            ...$validated,
            'user_id' => auth()->id(),
        ]);

        return back()->with('success', 'Book added to your reading shelf!');
    }

    public function update(Request $request, ShelfBook $shelfBook)
    {
        $book = ShelfBook::where('user_id', auth()->id())
            ->findOrFail($shelfBook->id);

        $validated = $request->validate([
            'status' => [
                'required',
                Rule::in(['want_to_read', 'reading', 'finished']),
            ],
            'rating' => ['nullable', 'integer', 'min:1', 'max:5'],
            'takeaway' => ['nullable', 'string', 'max:5000'],
        ]);

        $book->update($validated);

        return back()->with('success', 'Your reading shelf has been updated!');
    }

    public function destroy(ShelfBook $shelfBook)
    {
        $book = ShelfBook::where('user_id', auth()->id())
            ->findOrFail($shelfBook->id);

        $book->delete();

        return back()->with('success', 'Book removed from your shelf!');
    }
}
