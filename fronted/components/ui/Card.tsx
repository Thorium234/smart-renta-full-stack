'use client';

import React from 'react';

interface CardProps {
    children: React.ReactNode;
    title?: string;
    subtitle?: string;
    icon?: string;
    className?: string;
    contentClassName?: string;
    badge?: string;
    badgeVariant?: 'blue' | 'emerald' | 'amber' | 'slate';
}

export const Card = ({
    children,
    title,
    subtitle,
    icon,
    className = '',
    contentClassName = '',
    badge,
    badgeVariant = 'slate'
}: CardProps) => {
    const badgeVariants = {
        blue: 'bg-brand-light text-brand',
        emerald: 'bg-success-light text-success',
        amber: 'bg-warning-light text-warning',
        slate: 'bg-surface-border text-text-secondary dark:bg-slate-700 dark:text-slate-300',
    };

    return (
        <div className={`bg-surface-card dark:bg-slate-800 p-4 md:p-6 rounded-2xl border border-surface-border dark:border-slate-700 shadow-sm transition-shadow ${className}`}>
            {(title || icon || badge) && (
                <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center gap-3">
                        {icon && (
                            <div className="w-10 h-10 rounded-xl bg-surface dark:bg-slate-700 flex items-center justify-center text-xl">
                                {icon}
                            </div>
                        )}
                        <div>
                            {title && <h2 className="text-lg font-bold text-text-primary dark:text-white leading-none">{title}</h2>}
                            {subtitle && <p className="text-sm text-text-muted dark:text-slate-400 mt-1 font-medium">{subtitle}</p>}
                        </div>
                    </div>
                    {badge && (
                        <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider ${badgeVariants[badgeVariant]}`}>
                            {badge}
                        </span>
                    )}
                </div>
            )}
            <div className={contentClassName}>
                {children}
            </div>
        </div>
    );
};
