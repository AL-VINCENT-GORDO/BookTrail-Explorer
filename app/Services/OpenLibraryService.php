<?php

namespace App\Services;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Throwable;

class OpenLibraryService
{
    public function search(
        string $query,
        int $page = 1,
        int $limit = 12
    ): array {
        $cacheKey = 'openlibrary.' . md5(
            $query . $page . $limit
        );

        return Cache::remember(
            $cacheKey,
            now()->addHours(6),
            function () use ($query, $page, $limit) {
                try {
                    $response = Http::acceptJson()
                        ->timeout(10)
                        ->get('https://openlibrary.org/search.json', [
                            'q' => $query,
                            'page' => $page,
                            'limit' => $limit,
                            'fields' => 'key,title,author_name,first_publish_year,cover_i,subject',
                        ]);

                    if (!$response->successful()) {
                        return $this->fallback();
                    }

                    $data = $response->json();

                    $books = collect($data['docs'] ?? [])
                        ->map(fn ($book) => [
                            'key' => $book['key'] ?? null,
                            'title' => $book['title'] ?? 'Untitled',
                            'author' => $book['author_name'][0] ?? 'Unknown Author',
                            'first_publish_year' => $book['first_publish_year'] ?? null,
                            'cover_id' => $book['cover_i'] ?? null,
                            'subjects' => array_slice(
                                $book['subject'] ?? [],
                                0,
                                5
                            ),
                        ])
                        ->filter(fn ($book) => $book['key'])
                        ->values()
                        ->all();

                    return [
                        'books' => $books,
                        'total' => (int) ($data['numFound'] ?? 0),
                        'available' => true,
                    ];
                } catch (Throwable $e) {
                    return $this->fallback();
                }
            }
        );
    }

    private function fallback(): array
    {
        return [
            'books' => [
                [
                    'key' => '/works/OL45883W',
                    'title' => 'Pride and Prejudice',
                    'author' => 'Jane Austen',
                    'first_publish_year' => 1813,
                    'cover_id' => null,
                    'subjects' => ['Classic Literature', 'Romance'],
                ],
                [
                    'key' => '/works/OL82563W',
                    'title' => 'The Time Machine',
                    'author' => 'H. G. Wells',
                    'first_publish_year' => 1895,
                    'cover_id' => null,
                    'subjects' => ['Science Fiction'],
                ],
            ],
            'total' => 2,
            'available' => false,
        ];
    }
}
