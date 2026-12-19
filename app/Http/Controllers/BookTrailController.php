<?php

namespace App\Http\Controllers;

use App\Services\OpenLibraryService;
use Inertia\Inertia;

class BookTrailController extends Controller
{
    public function index(OpenLibraryService $library)
    {
        $classic = $library->search(
            'first_publish_year:[1800 TO 1950]',
            1,
            6
        );

        $modern = $library->search(
            'first_publish_year:[2000 TO 2026]',
            1,
            6
        );

        $scienceFiction = $library->search(
            'subject:science_fiction',
            1,
            6
        );

        $history = $library->search(
            'subject:history',
            1,
            6
        );

        $selfHelp = $library->search(
            'subject:self_help',
            1,
            6
        );

        $spotlight = $library->search(
            'author:Ursula_Le_Guin',
            1,
            6
        );

        return Inertia::render('Home', [
            'classic' => $classic['books'],
            'modern' => $modern['books'],
            'scienceFiction' => $scienceFiction['books'],
            'history' => $history['books'],
            'selfHelp' => $selfHelp['books'],
            'spotlight' => $spotlight['books'],
            'apiAvailable' => collect([
                $classic,
                $modern,
                $scienceFiction,
                $history,
                $selfHelp,
                $spotlight,
            ])->contains(fn ($result) => $result['available']),
        ]);
    }
}
