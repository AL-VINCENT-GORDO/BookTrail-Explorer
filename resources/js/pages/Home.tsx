
import { Head, Link } from '@inertiajs/react';

type Book = {
    key?: string;
    title?: string;
    author?: string | null;
    author_name?: string[];
    first_publish_year?: number | null;
    cover_id?: number | null;
    cover_i?: number | null;
};

type Props = {
    classic: Book[];
    modern: Book[];
    scienceFiction: Book[];
    history: Book[];
    selfHelp: Book[];
    spotlight: Book[];
    apiAvailable: boolean;
};

function BookSection({ title, books }: { title: string; books: Book[] }) {
    return (
        <section className="mb-12">
            <h2 className="mb-5 text-2xl font-bold text-stone-900">
                {title}
            </h2>

            {books.length === 0 ? (
                <p className="text-stone-500">No books available.</p>
            ) : (
                <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                    {books.map((book, index) => {
                        const coverId = book.cover_id ?? book.cover_i;
                        const author = book.author || book.author_name?.join(', ');

                        return (
                            <div
                                key={book.key || `${book.title}-${index}`}
                                className="overflow-hidden rounded-xl border border-stone-200 bg-white"
                            >
                                {coverId ? (
                                    <img
                                        src={`https://covers.openlibrary.org/b/id/${coverId}-M.jpg`}
                                        alt={book.title || 'Book cover'}
                                        className="h-56 w-full object-cover"
                                    />
                                ) : (
                                    <div className="flex h-56 items-center justify-center bg-stone-100 text-sm text-stone-400">
                                        No cover available
                                    </div>
                                )}

                                <div className="p-3">
                                    <h3 className="line-clamp-2 font-semibold text-stone-900">
                                        {book.title || 'Untitled'}
                                    </h3>

                                    <p className="mt-1 line-clamp-1 text-sm text-stone-500">
                                        {author || 'Unknown author'}
                                    </p>

                                    <p className="mt-1 text-xs text-stone-400">
                                        {book.first_publish_year || 'Year unknown'}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            )}
        </section>
    );
}

export default function Home({
    classic,
    modern,
    scienceFiction,
    history,
    selfHelp,
    spotlight,
    apiAvailable,
}: Props) {
    return (
        <>
            <Head title="BookTrail - Your Reading Journey" />

            <div className="min-h-screen bg-stone-50">
                <header className="border-b border-stone-200 bg-white">
                    <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
                        <h1 className="text-2xl font-bold text-stone-900">
                            BookTrail
                        </h1>

                        <nav className="flex items-center gap-5 text-sm font-medium text-stone-700">
                            <Link href="/">Home</Link>
                            <Link href="/search">Discover</Link>
                            <Link href="/shelf">My Shelf</Link>
                        </nav>
                    </div>
                </header>

                <main className="mx-auto max-w-7xl px-6 py-12">
                    <section className="mb-14 rounded-2xl bg-stone-900 px-8 py-14 text-white md:px-14">
                        <p className="mb-3 text-sm uppercase tracking-widest text-amber-300">
                            Your personal reading journey
                        </p>

                        <h2 className="max-w-2xl text-4xl font-bold md:text-5xl">
                            Every book has a story. So does your journey.
                        </h2>

                        <p className="mt-5 max-w-xl text-stone-300">
                            Explore books across different eras, discover new
                            genres, and build your own personal library.
                        </p>

                        <Link
                            href="/search"
                            className="mt-7 inline-block rounded-lg bg-amber-400 px-6 py-3 font-semibold text-stone-900 hover:bg-amber-300"
                        >
                            Discover Books
                        </Link>
                    </section>

                    {!apiAvailable && (
                        <p className="mb-8 rounded-lg bg-amber-100 p-4 text-sm text-amber-900">
                            BookTrail is currently showing its available
                            backup book data.
                        </p>
                    )}

                    <BookSection title="The Era: Classic Literature" books={classic} />
                    <BookSection title="The Era: Modern Literature" books={modern} />

                    <div className="mb-8 mt-16">
                        <p className="text-sm uppercase tracking-widest text-amber-700">
                            Genre Landscapes
                        </p>
                        <h2 className="mt-2 text-3xl font-bold text-stone-900">
                            Explore by Interest
                        </h2>
                    </div>

                    <BookSection title="Science Fiction" books={scienceFiction} />
                    <BookSection title="History" books={history} />
                    <BookSection title="Self-Help" books={selfHelp} />

                    <section className="mt-16">
                        <p className="text-sm uppercase tracking-widest text-amber-700">
                            Curated Spotlight
                        </p>
                        <h2 className="mb-6 mt-2 text-3xl font-bold text-stone-900">
                            Discover Ursula K. Le Guin
                        </h2>

                        <BookSection title="Featured Works" books={spotlight} />
                    </section>
                </main>

                <footer className="border-t border-stone-200 bg-white py-6 text-center text-sm text-stone-500">
                    BookTrail · Your Reading Journey
                </footer>
            </div>
        </>
    );
}
