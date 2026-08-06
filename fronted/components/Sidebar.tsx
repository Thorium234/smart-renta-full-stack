'use client';

import React, { useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';

interface SidebarProps {
    onMenuSelect?: (view: string) => void;
    currentView?: string;
}

const Sidebar: React.FC<SidebarProps> = ({ onMenuSelect, currentView }) => {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname();

    const menuItems = [
        { id: 'overview', label: 'Overview', icon: '📊', href: '/dashboard/landlord' },
        { id: 'properties', label: 'Properties', icon: '🏠', href: '/dashboard/landlord/properties' },
        { id: 'tenants', label: 'Tenants', icon: '👥', href: '/dashboard/landlord/tenants' },
        { id: 'payments', label: 'Confirm Payments', icon: '💰', href: '/dashboard/landlord/payments' },
        { id: 'mpesa', label: 'M-Pesa Config', icon: '💳', href: '/dashboard/settings/mpesa' },
    ];


    return (
        <>
            {/* Mobile Toggle - Visible only on small screens */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden fixed top-4 right-4 z-[100] p-2.5 rounded-lg bg-slate-900/90 text-white backdrop-blur shadow-lg border border-white/10 active:scale-95 transition-all"
                aria-label="Toggle Menu"
            >
                {isOpen ? '✕' : '☰'}
            </button>

            {/* Sidebar Overlay - Touch to close */}
            <div
                className={`
                    lg:hidden fixed inset-0 bg-slate-900/60 z-[80] backdrop-blur-sm transition-opacity duration-300
                    ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}
                `}
                onClick={() => setIsOpen(false)}
            />

            {/* Main Sidebar */}
            <aside className={`
                fixed top-0 left-0 h-full w-72 bg-primary text-white z-90 transition-transform duration-300 ease-in-out shadow-2xl
                ${isOpen ? 'translate-x-0' : '-translate-x-full'} 
                lg:translate-x-0 lg:shadow-none lg:z-40
                border-r border-primary-light
            `}>
                <div className="p-8">
                    <div className="flex items-center gap-3 mb-10 overflow-hidden whitespace-nowrap">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-brand to-primary-light flex items-center justify-center text-xl font-bold border border-white/10 shadow-inner">
                            S
                        </div>
                        <h1 className="text-xl font-bold tracking-tight text-white">SmartRentals</h1>
                    </div>

                    <nav className="space-y-1.5">
                        {menuItems.map((item) => (
                            <Link
                                key={item.id}
                                href={item.href}
                                onClick={() => setIsOpen(false)}
                                className={`
                                    w-full flex items-center gap-4 px-4 py-3.5 rounded-xl transition-all duration-200 group
                                    ${pathname === item.href
                                        ? 'bg-brand text-white shadow-lg shadow-brand/20'
                                        : 'text-slate-400 hover:bg-white/5 hover:text-white'
                                    }
                                `}
                            >
                                <span className={`text-xl transition-transform ${pathname === item.href ? 'scale-110' : 'group-hover:scale-110'}`}>{item.icon}</span>
                                <span className="font-medium">{item.label}</span>
                            </Link>
                        ))}
                    </nav>
                </div>

                <div className="absolute bottom-0 left-0 w-full p-6 bg-black/20 border-t border-white/5">
                    <div className="flex items-center gap-3 px-2">
                        <div className="w-8 h-8 rounded-full bg-primary-light flex items-center justify-center text-xs ring-2 ring-white/10">
                            👤
                        </div>
                        <div className="overflow-hidden">
                            <p className="text-sm font-medium truncate text-slate-200">Landlord Panel</p>
                            <p className="text-[10px] text-slate-500 font-semibold">v1.0.2 Stable</p>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
