import { Head, Link } from '@inertiajs/react';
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
    classic: Book[];
    modern: Book[];
    scienceFiction: Book[];
    history: Book[];
    selfHelp: Book[];
    spotlight: Book[];
    apiAvailable: boolean;
};

function BookSection({
    title,
    subtitle,
    books,
    color = '#a66b45',
}: {
    title: string;
    subtitle: string;
    books: Book[];
    color?: string;
}) {
    return (
        <section className="mb-16">
            <div className="mb-7 flex items-end justify-between gap-4">
                <div>
                    <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em]" style={{ color }}>
                        {subtitle}
                    </p>
                    <h2 className="font-serif text-3xl font-bold">{title}</h2>
                </div>

                <Link href={`/search?q=${encodeURIComponent(title)}`} className="text-sm font-medium hover:text-[#a66b45]">
                    Explore more →
                </Link>
            </div>

            {books.length > 0 ? (
                <div className="grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                    {books.map((book, index) => (
                        <BookCard key={`${book.key}-${index}`} book={book} />
                    ))}
                </div>
            ) : (
                <p className="rounded-xl bg-white p-6 text-sm text-[#817e73]">
                    No books are currently available in this collection.
                </p>
            )}
        </section>
    );
}

export default function Home(props: Props) {
    return (
        <BookTrailLayout>
            <Head title="Discover | BookTrail" />

            <section className="relative mb-20 overflow-hidden rounded-3xl bg-[#343d32] px-7 py-16 text-white md:px-16 md:py-24">
                <div className="relative z-10 max-w-2xl">
                    <p className="mb-5 text-xs font-bold uppercase tracking-[0.3em] text-[#d5b58b]">
                        Your personal reading journey
                    </p>

                    <h1 className="mb-6 font-serif text-5xl font-bold leading-tight md:text-7xl">
                        Every book has a story. <span className="text-[#d5b58b]">Find yours.</span>
                    </h1>

                    <p className="mb-8 max-w-lg text-base leading-7 text-[#e0e2d9]">
                        Travel through literary eras, discover new genres,
                        and create a personal collection of stories worth remembering.
                    </p>

                    <div className="flex flex-wrap gap-3">
                        <Link
                            href="/search"
                            className="rounded-full bg-[#d5b58b] px-7 py-3 font-semibold text-[#343d32] hover:bg-white"
                        >
                            Explore books
                        </Link>

                        <Link
                            href="/shelf"
                            className="rounded-full border border-white/50 px-7 py-3 font-semibold hover:bg-white/10"
                        >
                            My reading shelf
                        </Link>
                    </div>
                </div>

                <div className="pointer-events-none absolute -bottom-24 -right-10 hidden h-80 w-80 rotate-12 rounded-3xl border border-white/10 bg-white/5 md:block" />
            </section>

            <div className="mb-12 flex items-center justify-between">
                <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a66b45]">
                        The collection
                    </p>
                    <h2 className="mt-2 font-serif text-3xl font-bold">
                        A journey through literature
                    </h2>
                </div>

                <span className="hidden text-xs text-[#817e73] sm:block">
                    Powered by Open Library
                </span>
            </div>

            <BookSection
                title="The Classics"
                subtitle="Chapter 01 · The Past"
                books={props.classic}
            />

            <div className="mb-16 rounded-2xl bg-[#eee9df] px-7 py-10 md:px-12">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a66b45]">
                    Chapter 02 · The Present
                </p>
                <h2 className="mt-3 font-serif text-3xl font-bold">
                    Stories of our time.
                </h2>
                <p className="mt-3 max-w-xl leading-7 text-[#6e6a60]">
                    Discover modern voices, contemporary ideas, and stories
                    shaping the world of literature today.
                </p>
            </div>

            <BookSection
                title="Modern Literature"
                subtitle="New perspectives"
                books={props.modern}
                color="#617b70"
            />

            <div className="mb-10">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a66b45]">
                    Chapter 03 · Genre Landscapes
                </p>
                <h2 className="mt-2 font-serif text-3xl font-bold">
                    Find your next world.
                </h2>
            </div>

            <BookSection
                title="Science Fiction"
                subtitle="Beyond the ordinary"
                books={props.scienceFiction}
                color="#6d789a"
            />

            <BookSection
                title="History"
                subtitle="Stories of yesterday"
                books={props.history}
                color="#a66b45"
            />

            <BookSection
                title="Self-Help"
                subtitle="Ideas for tomorrow"
                books={props.selfHelp}
                color="#617b70"
            />

            <section className="mb-10 rounded-3xl bg-[#343d32] p-8 text-white md:p-12">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#d5b58b]">
                    Curated Spotlight
                </p>

                <h2 className="mt-3 font-serif text-4xl font-bold">
                    Ursula K. Le Guin
                </h2>

                <p className="mt-4 max-w-2xl leading-7 text-[#e0e2d9]">
                    Explore the imagination of one of science fiction and
                    fantasy literature's influential voices, whose stories
                    examine society, identity, and humanity.
                </p>

                <div className="mt-8 grid grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-6">
                    {props.spotlight.map((book, index) => (
                        <BookCard key={`${book.key}-${index}`} book={book} />
                    ))}
                </div>
            </section>

            <div className="py-8 text-center">
                <h2 className="font-serif text-3xl font-bold">
                    Your reading journey starts here.
                </h2>
                <Link
                    href="/register"
                    className="mt-6 inline-block rounded-full bg-[#343d32] px-8 py-3 font-semibold text-white hover:bg-[#4b5947]"
                >
                    Create your reading shelf
                </Link>
            </div>
        </BookTrailLayout>
    );
}
