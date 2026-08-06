'use client';

import React, { TextareaHTMLAttributes } from 'react';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    icon?: string;
    error?: string;
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
    ({ label, icon, error, className = '', ...props }, ref) => {
        return (
            <div className="space-y-1.5 w-full">
                {label && (
                    <label className="text-sm font-medium text-slate-700 dark:text-slate-300 flex items-center gap-2">
                        {icon && <span className="text-[#1E3A8A]">{icon}</span>}
                        {label}
                    </label>
                )}
                <textarea
                    ref={ref}
                    className={`
                        w-full px-4 py-2.5 rounded-xl border-2 transition-all outline-none text-slate-700 dark:text-slate-200 bg-white dark:bg-slate-900 min-h-[120px]
                        ${error
                            ? 'border-red-300 focus:border-red-500 focus:ring-4 focus:ring-red-500/10'
                            : 'border-slate-200 dark:border-slate-800 focus:border-[#1E3A8A] focus:ring-4 focus:ring-[#1E3A8A]/10'
                        }
                        ${className}
                    `}
                    {...props}
                />
                {error && <p className="text-xs font-medium text-red-500">{error}</p>}
            </div>
        );
    }
);

Textarea.displayName = 'Textarea';
