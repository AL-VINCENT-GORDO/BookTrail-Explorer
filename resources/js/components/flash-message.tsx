import { usePage } from '@inertiajs/react';
import { useEffect, useState } from 'react';

export default function FlashMessage() {
    const { flash } = usePage().props as {
        flash?: { success?: string };
    };

    const [message, setMessage] = useState(flash?.success ?? '');

    useEffect(() => {
        setMessage(flash?.success ?? '');

        if (flash?.success) {
            const timeout = setTimeout(() => {
                setMessage('');
            }, 3500);

            return () => clearTimeout(timeout);
        }
    }, [flash?.success]);

    if (!message) return null;

    return (
        <div className="fixed right-5 top-20 z-[100] rounded-xl bg-[#343d32] px-6 py-4 text-sm font-medium text-white shadow-xl">
            {message}
        </div>
    );
}
