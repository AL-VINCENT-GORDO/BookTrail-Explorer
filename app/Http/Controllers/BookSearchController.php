<?php

namespace App\Http\Controllers;

use App\Services\OpenLibraryService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class BookSearchController extends Controller
{
    public function index(
        Request $request,
        OpenLibraryService $library
    ) {
        $validated = $request->validate([
            'q' => ['nullable', 'string', 'max:150'],
            'page' => ['nullable', 'integer', 'min:1', 'max:1000'],
        ]);

        $query = trim($validated['q'] ?? '');
        $page = (int) ($validated['page'] ?? 1);

        $result = $query
            ? $library->search($query, $page, 12)
            : ['books' => [], 'total' => 0, 'available' => true];

        return Inertia::render('Search', [
            'books' => $result['books'],
            'query' => $query,
            'page' => $page,
            'total' => $result['total'],
            'apiAvailable' => $result['available'],
        ]);
    }
}
