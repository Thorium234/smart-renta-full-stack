'use client';

import Sidebar from '@/components/Sidebar';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import API from '@/lib/api';

export default function LandlordLayout({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const [userEmail, setUserEmail] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        try {
            const { data } = await API.get('/profile');
            setUserEmail(data.email || '');
        } catch (err) {
            console.warn('Profile fetch failed (expected if backend not redeployed):', err);
            // Don't block rendering if profile fails, user is already authenticated
        } finally {
            setLoading(false);
        }
    };

    if (loading) return null;

    return (
        <div className="min-h-screen bg-[#F8FAFC]">
            {/* Fixed Sidebar - Always visible on desktop */}
            <Sidebar />

            {/* Main Content Area - Offset by sidebar width on Desktop only */}
            <div className="ml-0 lg:ml-72 transition-all duration-300">
                {/* Sticky Header */}
                <header className="sticky top-0 z-30 bg-[#1E3A8A] text-white border-b border-white/10 shadow-lg">
                    <div className="px-8 py-5 flex justify-between items-center">
                        <div>
                            <h1 className="text-2xl font-black tracking-tight flex items-center gap-3">
                                Landlord Panel
                                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                            </h1>
                            <p className="text-xs font-bold text-blue-200/60 uppercase tracking-wider mt-1">
                                {userEmail ? `Landlord: ${userEmail}` : 'Intelligent Rental Mgmt'}
                            </p>
                        </div>
                        <button
                            onClick={() => {
                                // Logout logic - Backend should handle cookie clearance
                                // For now, we just redirect to login
                                router.push('/login');
                            }}
                            className="px-5 py-2 rounded-lg bg-red-500/10 border border-red-500/20 text-red-100 text-xs font-bold tracking-wide uppercase hover:bg-red-500/20 transition-all"
                        >
                            Exit
                        </button>
                    </div>
                </header>

                {/* Content Container - Constrained width for readability */}
                <main className="max-w-7xl mx-auto px-6 py-8">
                    {children}
                </main>
            </div>
        </div>
    );
}
