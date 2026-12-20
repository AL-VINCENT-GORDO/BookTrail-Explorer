
import { useState } from 'react';
import { router } from '@inertiajs/react';

type Book = {
    key: string;
    title: string;
    author: string;
    first_publish_year: number | null;
    cover_id: number | null;
    subjects?: string[];
};

type ReadingStatus = 'want_to_read' | 'reading' | 'finished';

export default function BookCard({ book }: { book: Book }) {
    const [status, setStatus] = useState<ReadingStatus>('want_to_read');
    const [processing, setProcessing] = useState(false);
    const [added, setAdded] = useState(false);
    const [error, setError] = useState<string | null>(null);

    function addToShelf() {
        setError(null);

        router.post(
            '/shelf',
            {
                open_library_key: book.key,
                title: book.title,
                author: book.author,
                first_publish_year: book.first_publish_year,
                cover_id: book.cover_id,
                status: status,
            },
            {
                preserveScroll: true,
                onStart: () => setProcessing(true),
                onFinish: () => setProcessing(false),
                onSuccess: () => setAdded(true),
                onError: (errors) => {
                    setError(
                        errors.open_library_key ??
                        'Unable to add this book. Please try again.'
                    );
                },
            }
        );
    }

    return (
        <div className="group flex h-full min-w-0 flex-col">
            <div className="mb-3 flex aspect-[3/4] items-center justify-center overflow-hidden rounded-xl bg-[#e9e2d5] shadow-sm transition duration-300 group-hover:-translate-y-1 group-hover:shadow-lg">
                {book.cover_id ? (
                    <img
                        src={`https://covers.openlibrary.org/b/id/${book.cover_id}-M.jpg`}
                        alt={`Cover of ${book.title}`}
                        loading="lazy"
                        className="h-full w-full object-cover"
                    />
                ) : (
                    <div className="px-4 text-center font-serif text-xl text-[#766b5b]">
                        {book.title}
                    </div>
                )}
            </div>

            <h3 className="min-h-[3rem] line-clamp-2 font-serif text-base font-semibold">
                {book.title}
            </h3>

            <p className="mt-1 min-h-[1.25rem] text-sm text-[#817e73]">
                {book.author || 'Unknown author'}
            </p>

            <p className="mt-1 min-h-[1rem] text-xs text-[#a66b45]">
                {book.first_publish_year || ''}
            </p>

                <div className="mt-auto space-y-2 pt-3">                
                    <select
                    value={status}
                    onChange={(event) =>
                        setStatus(event.target.value as ReadingStatus)
                    }
                    disabled={processing || added}
                    className="w-full rounded-lg border border-[#d8cdbb] bg-white px-2 py-2 text-xs text-[#51483c]"
                >
                    <option value="want_to_read">Want to Read</option>
                    <option value="reading">Currently Reading</option>
                    <option value="finished">Finished</option>
                </select>

                <button
                    type="button"
                    onClick={addToShelf}
                    disabled={processing || added}
                    className="w-full rounded-lg bg-[#526b59] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#405746] disabled:cursor-not-allowed disabled:opacity-60"
                >
                    {processing
                        ? 'Adding...'
                        : added
                          ? 'Added to Shelf'
                          : '＋ Add to Shelf'}
                </button>

                {error && (
                    <p className="text-xs text-red-600">
                        {error}
                    </p>
                )}
            </div>
        </div>
    );
}
