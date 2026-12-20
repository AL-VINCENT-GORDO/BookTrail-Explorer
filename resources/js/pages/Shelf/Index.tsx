import { Head, router, useForm } from '@inertiajs/react';
import BookTrailLayout from '@/layouts/booktrail-layout';

type ShelfBook = {
    id: number;
    title: string;
    author: string | null;
    first_publish_year: number | null;
    cover_id: number | null;
    status: string;
    rating: number | null;
    takeaway: string | null;
};

type Props = {
    books: ShelfBook[];
};

function ShelfBookItem({ book }: { book: ShelfBook }) {
    const { data, setData, patch, processing, errors } = useForm({
        status: book.status,
        rating: book.rating?.toString() ?? '',
        takeaway: book.takeaway ?? '',
    });

    const save = (e: React.FormEvent) => {
        e.preventDefault();
        patch(`/shelf/${book.id}`);
    };

    const statusLabel: Record<string, string> = {
        want_to_read: 'Want to Read',
        reading: 'Reading',
        finished: 'Finished',
    };

    return (
        <article className="grid gap-6 rounded-2xl border border-[#e8e3d8] bg-white p-5 sm:grid-cols-[120px_1fr]">
            <div className="flex aspect-[3/4] items-center justify-center overflow-hidden rounded-xl bg-[#eee9df]">
                {book.cover_id ? (
                    <img
                        src={`https://covers.openlibrary.org/b/id/${book.cover_id}-M.jpg`}
                        alt={book.title}
                        className="h-full w-full object-cover"
                    />
                ) : (
                    <span className="px-3 text-center font-serif">
                        {book.title}
                    </span>
                )}
            </div>

            <div>
                <div className="mb-4">
                    <h2 className="font-serif text-2xl font-bold">
                        {book.title}
                    </h2>
                    <p className="mt-1 text-sm text-[#817e73]">
                        {book.author ?? 'Unknown Author'}
                    </p>
                    {book.first_publish_year && (
                        <p className="mt-1 text-xs text-[#a66b45]">
                            Published {book.first_publish_year}
                        </p>
                    )}
                </div>

                <form onSubmit={save} className="space-y-4">
                    <div>
                        <label className="mb-1 block text-xs font-semibold">
                            Reading Status
                        </label>

                        <select
                            value={data.status}
                            onChange={(e) => setData('status', e.target.value)}
                            className="w-full rounded-lg border border-[#e8e3d8] bg-[#f8f6f0] p-3 text-sm"
                        >
                            <option value="want_to_read">Want to Read</option>
                            <option value="reading">Reading</option>
                            <option value="finished">Finished</option>
                        </select>

                        {errors.status && (
                            <p className="mt-1 text-xs text-red-600">
                                {errors.status}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1 block text-xs font-semibold">
                            Your Rating
                        </label>

                        <select
                            value={data.rating}
                            onChange={(e) => setData('rating', e.target.value)}
                            className="w-full rounded-lg border border-[#e8e3d8] bg-[#f8f6f0] p-3 text-sm"
                        >
                            <option value="">No rating</option>
                            <option value="1">★ 1</option>
                            <option value="2">★ 2</option>
                            <option value="3">★ 3</option>
                            <option value="4">★ 4</option>
                            <option value="5">★ 5</option>
                        </select>

                        {errors.rating && (
                            <p className="mt-1 text-xs text-red-600">
                                {errors.rating}
                            </p>
                        )}
                    </div>

                    <div>
                        <label className="mb-1 block text-xs font-semibold">
                            Personal Takeaway
                        </label>

                        <textarea
                            value={data.takeaway}
                            onChange={(e) => setData('takeaway', e.target.value)}
                            placeholder="What did this book make you think about?"
                            rows={3}
                            className="w-full rounded-lg border border-[#e8e3d8] bg-[#f8f6f0] p-3 text-sm outline-none focus:border-[#a66b45]"
                        />

                        {errors.takeaway && (
                            <p className="mt-1 text-xs text-red-600">
                                {errors.takeaway}
                            </p>
                        )}
                    </div>

                    <div className="flex flex-wrap gap-3">
                        <button
                            disabled={processing}
                            className="rounded-full bg-[#343d32] px-6 py-2 text-sm font-semibold text-white disabled:opacity-50"
                        >
                            Save Changes
                        </button>

                        <button
                            type="button"
                            onClick={() => {
                                if (confirm('Remove this book from your shelf?')) {
                                    router.delete(`/shelf/${book.id}`);
                                }
                            }}
                            className="rounded-full border border-red-200 px-6 py-2 text-sm text-red-600 hover:bg-red-50"
                        >
                            Remove
                        </button>
                    </div>
                </form>
            </div>
        </article>
    );
}

export default function ShelfIndex({ books }: Props) {
    const wantToRead = books.filter((b) => b.status === 'want_to_read').length;
    const reading = books.filter((b) => b.status === 'reading').length;
    const finished = books.filter((b) => b.status === 'finished').length;

    return (
        <BookTrailLayout>
            <Head title="My Reading Shelf | BookTrail" />

            <section className="mb-10">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a66b45]">
                    Your personal collection
                </p>

                <h1 className="mt-3 font-serif text-4xl font-bold">
                    My Reading Shelf
                </h1>

                <p className="mt-3 text-[#817e73]">
                    Every book you collect becomes part of your reading journey.
                </p>
            </section>

            <div className="mb-10 grid grid-cols-3 gap-3">
                <div className="rounded-2xl bg-[#eee9df] p-4">
                    <p className="text-xs text-[#817e73]">Want to Read</p>
                    <p className="mt-2 text-3xl font-serif font-bold">
                        {wantToRead}
                    </p>
                </div>

                <div className="rounded-2xl bg-[#e2e9e2] p-4">
                    <p className="text-xs text-[#617b70]">Reading</p>
                    <p className="mt-2 text-3xl font-serif font-bold">
                        {reading}
                    </p>
                </div>

                <div className="rounded-2xl bg-[#e9e3d8] p-4">
                    <p className="text-xs text-[#a66b45]">Finished</p>
                    <p className="mt-2 text-3xl font-serif font-bold">
                        {finished}
                    </p>
                </div>
            </div>

            {books.length > 0 ? (
                <div className="space-y-6">
                    {books.map((book) => (
                        <ShelfBookItem key={book.id} book={book} />
                    ))}
                </div>
            ) : (
                <div className="rounded-2xl bg-white p-12 text-center">
                    <h2 className="font-serif text-2xl font-bold">
                        Your shelf is waiting.
                    </h2>
                    <p className="mt-3 text-sm text-[#817e73]">
                        Search for books and start building your collection.
                    </p>
                    <a
                        href="/search"
                        className="mt-6 inline-block rounded-full bg-[#343d32] px-7 py-3 text-sm font-semibold text-white"
                    >
                        Discover books
                    </a>
                </div>
            )}
        </BookTrailLayout>
    );
}
