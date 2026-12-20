<?php

namespace App\Services;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Throwable;

class OpenLibraryService
{
    public function search(
        string $query,
        int $page = 1,
        int $limit = 12
    ): array {
        $cacheKey = 'openlibrary.v2.' . md5($query . $page . $limit);

        $cached = Cache::get($cacheKey);

        if ($cached !== null) {
            return $cached;
        }

        try {
            $response = Http::acceptJson()
                ->withUserAgent('BookTrail/1.0')
                ->retry(2, 500)
                ->timeout(20)
                ->get('https://openlibrary.org/search.json', [
                    'q' => $query,
                    'page' => $page,
                    'limit' => $limit,
                    'fields' => 'key,title,author_name,first_publish_year,cover_i,subject',
                ]);

            $response->throw();

            $data = $response->json();

            $books = collect($data['docs'] ?? [])
                ->map(fn ($book) => [
                    'key' => $book['key'] ?? null,
                    'title' => $book['title'] ?? 'Untitled',
                    'author' => $book['author_name'][0] ?? 'Unknown Author',
                    'first_publish_year' => $book['first_publish_year'] ?? null,
                    'cover_id' => $book['cover_i'] ?? null,
                    'subjects' => array_slice($book['subject'] ?? [], 0, 5),
                ])
                ->filter(fn ($book) => $book['key'])
                ->values()
                ->all();

            $result = [
                'books' => $books,
                'total' => (int) ($data['numFound'] ?? 0),
                'available' => true,
            ];

            // Only successful API responses are cached.
            Cache::put($cacheKey, $result, now()->addHours(6));

            return $result;

        } catch (Throwable $e) {
            Log::warning('Open Library API request failed', [
                'query' => $query,
                'error' => $e->getMessage(),
            ]);

            return $this->fallback($query, $page, $limit);
        }
    }

    private function fallback(
        string $query,
        int $page,
        int $limit
    ): array {
        $books = [
            // Classic literature
            ['key' => '/works/OL45883W', 'title' => 'Pride and Prejudice', 'author' => 'Jane Austen', 'first_publish_year' => 1813, 'subjects' => ['classic', 'romance']],
            ['key' => '/works/OL82563W', 'title' => 'The Time Machine', 'author' => 'H. G. Wells', 'first_publish_year' => 1895, 'subjects' => ['classic', 'science fiction']],
            ['key' => '/works/OL66554W', 'title' => 'Frankenstein', 'author' => 'Mary Shelley', 'first_publish_year' => 1818, 'subjects' => ['classic', 'science fiction']],
            ['key' => '/works/OL102749W', 'title' => 'Jane Eyre', 'author' => 'Charlotte Bronte', 'first_publish_year' => 1847, 'subjects' => ['classic', 'romance']],
            ['key' => '/works/OL27448W', 'title' => 'Dracula', 'author' => 'Bram Stoker', 'first_publish_year' => 1897, 'subjects' => ['classic', 'horror']],
            ['key' => '/works/OL26839W', 'title' => 'Moby-Dick', 'author' => 'Herman Melville', 'first_publish_year' => 1851, 'subjects' => ['classic', 'adventure']],

            // Modern literature
            ['key' => '/works/OL82537W', 'title' => 'The Kite Runner', 'author' => 'Khaled Hosseini', 'first_publish_year' => 2003, 'subjects' => ['modern', 'fiction']],
            ['key' => '/works/OL27448X', 'title' => 'Life of Pi', 'author' => 'Yann Martel', 'first_publish_year' => 2001, 'subjects' => ['modern', 'adventure']],
            ['key' => '/works/OL57338W', 'title' => 'Never Let Me Go', 'author' => 'Kazuo Ishiguro', 'first_publish_year' => 2005, 'subjects' => ['modern', 'science fiction']],
            ['key' => '/works/OL196850W', 'title' => 'The Book Thief', 'author' => 'Markus Zusak', 'first_publish_year' => 2005, 'subjects' => ['modern', 'historical fiction']],
            ['key' => '/works/OL82536W', 'title' => 'Atonement', 'author' => 'Ian McEwan', 'first_publish_year' => 2001, 'subjects' => ['modern', 'fiction']],
            ['key' => '/works/OL179442W', 'title' => 'The Road', 'author' => 'Cormac McCarthy', 'first_publish_year' => 2006, 'subjects' => ['modern', 'fiction']],

            // Science fiction
            ['key' => '/works/OL893415W', 'title' => 'Dune', 'author' => 'Frank Herbert', 'first_publish_year' => 1965, 'subjects' => ['science fiction']],
            ['key' => '/works/OL262758W', 'title' => 'Foundation', 'author' => 'Isaac Asimov', 'first_publish_year' => 1951, 'subjects' => ['science fiction']],
            ['key' => '/works/OL149550W', 'title' => 'The Left Hand of Darkness', 'author' => 'Ursula K. Le Guin', 'first_publish_year' => 1969, 'subjects' => ['science fiction']],
            ['key' => '/works/OL116800W', 'title' => 'Fahrenheit 451', 'author' => 'Ray Bradbury', 'first_publish_year' => 1953, 'subjects' => ['science fiction']],
            ['key' => '/works/OL66554Y', 'title' => '1984', 'author' => 'George Orwell', 'first_publish_year' => 1949, 'subjects' => ['science fiction', 'dystopian']],
            ['key' => '/works/OL179440W', 'title' => 'The Martian', 'author' => 'Andy Weir', 'first_publish_year' => 2011, 'subjects' => ['science fiction']],

            // History
            ['key' => '/works/OL197112W', 'title' => 'Guns, Germs, and Steel', 'author' => 'Jared Diamond', 'first_publish_year' => 1997, 'subjects' => ['history']],
            ['key' => '/works/OL154895W', 'title' => 'The Diary of a Young Girl', 'author' => 'Anne Frank', 'first_publish_year' => 1947, 'subjects' => ['history', 'biography']],
            ['key' => '/works/OL200125W', 'title' => 'The Silk Roads', 'author' => 'Peter Frankopan', 'first_publish_year' => 2015, 'subjects' => ['history']],
            ['key' => '/works/OL200126W', 'title' => 'SPQR', 'author' => 'Mary Beard', 'first_publish_year' => 2015, 'subjects' => ['history']],
            ['key' => '/works/OL200127W', 'title' => 'A People’s History of the United States', 'author' => 'Howard Zinn', 'first_publish_year' => 1980, 'subjects' => ['history']],
            ['key' => '/works/OL200128W', 'title' => 'The Rise and Fall of the Third Reich', 'author' => 'William L. Shirer', 'first_publish_year' => 1960, 'subjects' => ['history']],

            // Self-help
            ['key' => '/works/OL200201W', 'title' => 'Atomic Habits', 'author' => 'James Clear', 'first_publish_year' => 2018, 'subjects' => ['self-help']],
            ['key' => '/works/OL200202W', 'title' => 'Deep Work', 'author' => 'Cal Newport', 'first_publish_year' => 2016, 'subjects' => ['self-help']],
            ['key' => '/works/OL200203W', 'title' => 'The 7 Habits of Highly Effective People', 'author' => 'Stephen R. Covey', 'first_publish_year' => 1989, 'subjects' => ['self-help']],
            ['key' => '/works/OL200204W', 'title' => 'How to Win Friends and Influence People', 'author' => 'Dale Carnegie', 'first_publish_year' => 1936, 'subjects' => ['self-help']],
            ['key' => '/works/OL200205W', 'title' => 'The Power of Habit', 'author' => 'Charles Duhigg', 'first_publish_year' => 2012, 'subjects' => ['self-help']],
            ['key' => '/works/OL200206W', 'title' => 'Man’s Search for Meaning', 'author' => 'Viktor Frankl', 'first_publish_year' => 1946, 'subjects' => ['self-help', 'psychology']],

            // Ursula K. Le Guin spotlight
            ['key' => '/works/OL149550W', 'title' => 'The Left Hand of Darkness', 'author' => 'Ursula K. Le Guin', 'first_publish_year' => 1969, 'subjects' => ['science fiction']],
            ['key' => '/works/OL151733W', 'title' => 'A Wizard of Earthsea', 'author' => 'Ursula K. Le Guin', 'first_publish_year' => 1968, 'subjects' => ['fantasy']],
            ['key' => '/works/OL151734W', 'title' => 'The Dispossessed', 'author' => 'Ursula K. Le Guin', 'first_publish_year' => 1974, 'subjects' => ['science fiction']],
            ['key' => '/works/OL151735W', 'title' => 'The Lathe of Heaven', 'author' => 'Ursula K. Le Guin', 'first_publish_year' => 1971, 'subjects' => ['science fiction']],
        ];

        $normalizedQuery = strtolower($query);

        if (str_contains($normalizedQuery, 'author:ursula')) {
            $books = array_filter($books, fn ($book) =>
                str_contains(strtolower($book['author']), 'ursula')
            );
        } elseif (str_contains($normalizedQuery, 'subject:science_fiction')) {
            $books = array_filter($books, fn ($book) =>
                in_array('science fiction', $book['subjects'])
            );
        } elseif (str_contains($normalizedQuery, 'subject:history')) {
            $books = array_filter($books, fn ($book) =>
                in_array('history', $book['subjects'])
            );
        } elseif (str_contains($normalizedQuery, 'subject:self_help')) {
            $books = array_filter($books, fn ($book) =>
                in_array('self-help', $book['subjects'])
            );
        } elseif (preg_match('/first_publish_year:\[(\d+) TO (\d+)\]/', $query, $matches)) {
            $minYear = (int) $matches[1];
            $maxYear = (int) $matches[2];

            $books = array_filter($books, fn ($book) =>
                $book['first_publish_year'] >= $minYear &&
                $book['first_publish_year'] <= $maxYear
            );
        } else {
            $term = strtolower(trim($query));

            $books = array_filter($books, fn ($book) =>
                str_contains(strtolower($book['title']), $term) ||
                str_contains(strtolower($book['author']), $term)
            );
        }

        $books = array_values($books);

        return [
            'books' => array_slice($books, ($page - 1) * $limit, $limit),
            'total' => count($books),
            'available' => false,
        ];
    }
}
