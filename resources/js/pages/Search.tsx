import { Head, router, useForm } from '@inertiajs/react';
import BookTrailLayout from '@/layouts/booktrail-layout';
import BookCard from '@/components/book-card';

type Book = {
    key: string;
    title: string;
    author: string;
    first_publish_year: number | null;
    cover_id: number | null;
    subjects: string[];
};

type Props = {
    books: Book[];
    query: string;
    page: number;
    total: number;
    apiAvailable: boolean;
};

function AddToShelfButton({ book }: { book: Book }) {
    const { data, setData, post, processing, errors } = useForm({
        open_library_key: book.key,
        title: book.title,
        author: book.author,
        first_publish_year: book.first_publish_year,
        cover_id: book.cover_id,
        status: 'want_to_read',
    });

    return (
        <div className="mt-3">
            <form
                onSubmit={(e) => {
                    e.preventDefault();
                    post('/shelf');
                }}
            >
                <select
                    value={data.status}
                    onChange={(e) => setData('status', e.target.value)}
                    className="mb-2 w-full rounded-lg border border-[#e8e3d8] bg-white p-2 text-xs"
                >
                    <option value="want_to_read">Want to Read</option>
                    <option value="reading">Reading</option>
                    <option value="finished">Finished</option>
                </select>

                <button
                    disabled={processing}
                    className="w-full rounded-full bg-[#343d32] px-3 py-2 text-xs font-semibold text-white hover:bg-[#52604d] disabled:opacity-50"
                >
                    {processing ? 'Adding...' : '＋ Add to shelf'}
                </button>
            </form>

            {errors.open_library_key && (
                <p className="mt-2 text-xs text-red-600">
                    {errors.open_library_key}
                </p>
            )}
        </div>
    );
}

export default function Search({
    books,
    query,
    page,
    total,
    apiAvailable,
}: Props) {
    return (
        <BookTrailLayout>
            <Head title="Explore Books | BookTrail" />

            <section className="mb-12">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a66b45]">
                    Open Library Collection
                </p>

                <h1 className="mt-3 font-serif text-4xl font-bold">
                    Find your next read.
                </h1>

                <form
                    action="/search"
                    method="GET"
                    className="mt-8 flex max-w-2xl gap-2"
                >
                    <input
                        type="text"
                        name="q"
                        defaultValue={query}
                        placeholder="Search books, authors, or subjects..."
                        className="min-w-0 flex-1 rounded-full border border-[#e8e3d8] bg-white px-5 py-3 outline-none focus:border-[#a66b45]"
                    />

                    <button className="rounded-full bg-[#343d32] px-7 py-3 font-semibold text-white">
                        Search
                    </button>
                </form>

                {!apiAvailable && (
                    <p className="mt-4 text-sm text-amber-700">
                        The API is currently unavailable. Showing backup data where available.
                    </p>
                )}
            </section>

            {query && (
                <div className="mb-8">
                    <h2 className="font-serif text-2xl font-bold">
                        Results for "{query}"
                    </h2>
                    <p className="mt-2 text-sm text-[#817e73]">
                        {total.toLocaleString()} matching records
                    </p>
                </div>
            )}

            {books.length > 0 ? (
                <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                    {books.map((book, index) => (
                        <div key={`${book.key}-${index}`}>
                            <BookCard book={book} />
                            <AddToShelfButton book={book} />
                        </div>
                    ))}
                </div>
            ) : (
                <div className="rounded-2xl bg-white p-12 text-center">
                    <h2 className="font-serif text-2xl font-bold">
                        {query ? 'No books found.' : 'Start exploring.'}
                    </h2>
                    <p className="mt-3 text-sm text-[#817e73]">
                        {query
                            ? 'Try another title, author, or subject.'
                            : 'Search for your favorite books and authors.'}
                    </p>
                </div>
            )}

            {query && total > 12 && (
                <div className="mt-12 flex justify-center gap-4">
                    {page > 1 && (
                        <button
                            onClick={() => router.get('/search', {
                                q: query,
                                page: page - 1,
                            })}
                            className="rounded-full border border-[#e8e3d8] px-5 py-2"
                        >
                            Previous
                        </button>
                    )}

                    <span className="self-center text-sm text-[#817e73]">
                        Page {page}
                    </span>

                    {page * 12 < total && (
                        <button
                            onClick={() => router.get('/search', {
                                q: query,
                                page: page + 1,
                            })}
                            className="rounded-full border border-[#e8e3d8] px-5 py-2"
                        >
                            Next
                        </button>
                    )}
                </div>
            )}
        </BookTrailLayout>
    );
}
