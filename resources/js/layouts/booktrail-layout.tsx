import { Link } from '@inertiajs/react';
import type { ReactNode } from 'react';
import FlashMessage from '@/components/flash-message';

export default function BookTrailLayout({
    children,
}: {
    children: ReactNode;
}) {
    return (
        <div className="min-h-screen bg-[#f8f6f0] text-[#292820]">
            <header className="sticky top-0 z-50 border-b border-[#e8e3d8] bg-[#f8f6f0]/95 backdrop-blur">
                <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
                    <Link href="/" className="text-2xl font-serif font-bold tracking-tight">
                        BookTrail<span className="text-[#a66b45]">.</span>
                    </Link>

                    <div className="flex items-center gap-5 text-sm font-medium">
                        <Link href="/" className="hover:text-[#a66b45]">
                            Discover
                        </Link>

                        <Link href="/search" className="hover:text-[#a66b45]">
                            Explore
                        </Link>

                        <Link href="/shelf" className="hover:text-[#a66b45]">
                            My Shelf
                        </Link>

                        <Link
                            href="/login"
                            className="rounded-full bg-[#343d32] px-5 py-2 text-white hover:bg-[#4b5947]"
                        >
                            Account
                        </Link>
                    </div>
                </nav>
            </header>
            <FlashMessage />
            <main className="mx-auto max-w-7xl px-5 py-10">
                {children}
            </main>

            <footer className="mt-16 border-t border-[#e8e3d8] px-5 py-8 text-center text-sm text-[#817e73]">
                BookTrail · Every book leaves a trail.
                <p className="mt-2">Powered by Open Library.</p>
            </footer>
        </div>
    );
}
