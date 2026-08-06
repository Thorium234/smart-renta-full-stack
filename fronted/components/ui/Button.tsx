'use client';

import React, { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'emerald' | 'amber';
    size?: 'sm' | 'md' | 'lg' | 'xl';
    isLoading?: boolean;
    leftIcon?: React.ReactNode;
}

export const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    isLoading = false,
    leftIcon,
    className = '',
    ...props
}: ButtonProps) => {
    const variants = {
        primary: 'bg-[#1E3A8A] text-white hover:bg-[#1E40AF] shadow-md shadow-[#1E3A8A]/20 active:scale-[0.98]',
        secondary: 'bg-transparent border-2 border-[#1E3A8A] text-[#1E3A8A] hover:bg-[#1E3A8A]/5 active:scale-[0.98]',
        outline: 'bg-transparent border-2 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 active:scale-[0.98]',
        ghost: 'bg-transparent text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 active:scale-[0.98]',
        danger: 'bg-red-500 text-white hover:bg-red-600 shadow-md shadow-red-500/20 active:scale-[0.98]',
        emerald: 'bg-[#10B981] text-white hover:bg-[#059669] shadow-md shadow-[#10B981]/20 active:scale-[0.98]',
        amber: 'bg-[#F59E0B] text-white hover:bg-[#D97706] shadow-md shadow-[#F59E0B]/20 active:scale-[0.98]',
    };

    const sizes = {
        sm: 'px-3 py-2 text-xs font-semibold',
        md: 'px-4 py-2.5 text-sm font-semibold',
        lg: 'px-6 py-3 text-sm font-semibold',
        xl: 'px-8 py-4 text-base font-bold',
    };

    return (
        <button
            className={`
                flex items-center justify-center gap-2 rounded-xl font-semibold transition-all disabled:opacity-50 disabled:pointer-events-none
                ${variants[variant]}
                ${sizes[size]}
                ${className}
            `}
            disabled={isLoading || props.disabled}
            {...props}
        >
            {isLoading ? (
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
                <>
                    {leftIcon}
                    {children}
                </>
            )}
        </button>
    );
};
