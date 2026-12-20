
import { useEffect, useState } from 'react';
import { router } from '@inertiajs/react';

export default function NavigationProgress() {
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const removeStart = router.on('start', () => {
            setLoading(true);
        });

        const removeFinish = router.on('finish', () => {
            setLoading(false);
        });

        return () => {
            removeStart();
            removeFinish();
        };
    }, []);

    if (!loading) return null;

    return (
        <div className="fixed left-0 top-0 z-[200] h-1 w-full bg-[#d5b58b]">
            <div className="h-full w-2/3 animate-pulse bg-[#a66b45]" />
        </div>
    );
}
