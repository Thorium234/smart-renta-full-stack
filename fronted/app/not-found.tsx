'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function NotFound() {
    const router = useRouter();

    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex items-center justify-center px-6 transition-colors duration-300">
            <div className="text-center max-w-md">
                {/* 404 Illustration */}
                <div className="mb-8">
                    <h1 className="text-9xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-[#264653] via-[#2A9D8F] to-[#F98866]">
                        404
                    </h1>
                </div>

                {/* Message */}
                <h2 className="text-3xl font-bold text-[#264653] dark:text-slate-100 mb-4">
                    Page Not Found
                </h2>
                <p className="text-slate-600 dark:text-slate-400 mb-8">
                    Oops! The page you're looking for doesn't exist. It might have been moved or deleted.
                </p>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                        onClick={() => router.back()}
                        className="px-6 py-3 rounded-lg bg-slate-100 dark:bg-slate-800 border-2 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-medium hover:border-[#264653] dark:hover:border-[#2A9D8F] transition-all"
                    >
                        ← Go Back
                    </button>
                    <Link
                        href="/"
                        className="px-6 py-3 rounded-lg bg-[#F98866] text-white font-medium hover:bg-[#e07a5f] transition-all shadow-lg hover:shadow-xl"
                    >
                        🏠 Home
                    </Link>
                </div>

                {/* Decorative Element */}
                <div className="mt-12 flex justify-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#264653] animate-bounce" style={{ animationDelay: '0s' }}></div>
                    <div className="w-3 h-3 rounded-full bg-[#2A9D8F] animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-3 h-3 rounded-full bg-[#F98866] animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                </div>
            </div>
        </div>
    );
}
