import FlashMessage from '@/components/flash-message';
import { Link, router, usePage } from '@inertiajs/react';
import type { ReactNode } from 'react';
import NavigationProgress from '@/components/navigation-progress';

export default function BookTrailLayout({
    children,
}: {
    children: ReactNode;
}) {
    const { auth } = usePage().props as {
        auth?: {
            user?: {
                id: number;
                name: string;
            } | null;
        };
    };

    const user = auth?.user;

    return (
        <div className="min-h-screen bg-[#f8f6f0] text-[#292820]">
            <header className="sticky top-0 z-50 border-b border-[#e8e3d8] bg-[#f8f6f0]/95 backdrop-blur">
                <nav className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4">
                    <Link href="/" className="text-2xl font-serif font-bold">
                        BookTrail<span className="text-[#a66b45]">.</span>
                    </Link>

                    <div className="flex items-center gap-3 text-sm font-medium sm:gap-5">
                        <Link href="/">Discover</Link>
                        <Link href="/search">Explore</Link>
                        <Link href="/shelf">My Shelf</Link>

                        {user ? (
                            <>
                                <span className="hidden text-[#817e73] md:inline">
                                    Hi, {user.name}
                                </span>

                                <button
                                    onClick={() => router.post('/logout')}
                                    className="rounded-full bg-[#343d32] px-4 py-2 text-white"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <Link
                                href="/login"
                                className="rounded-full bg-[#343d32] px-4 py-2 text-white"
                            >
                                Login
                            </Link>
                        )}
                    </div>
                </nav>
            </header>

                <>
    <FlashMessage />
    <main className="mx-auto max-w-7xl px-5 py-10">
        {children}
    </main>
</>

            <footer className="mt-16 border-t border-[#e8e3d8] px-5 py-8 text-center text-sm text-[#817e73]">
                BookTrail · Every book leaves a trail.
                <p className="mt-2">Powered by Open Library.</p>
            </footer>
            <NavigationProgress />
        </div>
    );
}

