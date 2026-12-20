type Book = {
    key: string;
    title: string;
    author: string;
    first_publish_year: number | null;
    cover_id: number | null;
    subjects?: string[];
};

export default function BookCard({ book }: { book: Book }) {
    return (
        <div className="group min-w-0">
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

            <h3 className="line-clamp-2 font-serif text-base font-semibold">
                {book.title}
            </h3>

            <p className="mt-1 text-sm text-[#817e73]">
                {book.author}
            </p>

            {book.first_publish_year && (
                <p className="mt-1 text-xs text-[#a66b45]">
                    {book.first_publish_year}
                </p>
            )}
        </div>
    );
}
