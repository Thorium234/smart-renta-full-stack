
import React from 'react';

export type BannerVariant = 'success' | 'error' | 'warning' | 'info';

interface FormBannerProps {
    variant: BannerVariant;
    title: string;
    message?: string;
    onDismiss?: () => void;
    className?: string;
}

const variantStyles: Record<BannerVariant, string> = {
    success: 'bg-emerald-50 border-emerald-200 text-emerald-800',
    error: 'bg-red-50 border-red-200 text-red-800',
    warning: 'bg-amber-50 border-amber-200 text-amber-800',
    info: 'bg-blue-50 border-blue-200 text-blue-800',
};

const variantIcons: Record<BannerVariant, string> = {
    success: '✓',
    error: '✕',
    warning: '⚠',
    info: 'ℹ',
};

export default function FormBanner({
    variant,
    title,
    message,
    onDismiss,
    className = '',
}: FormBannerProps) {
    return (
        <div
            className={`
        rounded-xl border-2 p-4 flex items-start gap-3 animate-in fade-in slide-in-from-top-2 duration-300
        ${variantStyles[variant]}
        ${className}
      `}
            role="alert"
        >
            <div
                className={`
          w-6 h-6 rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0
          ${variant === 'success' ? 'bg-emerald-600 text-white' : ''}
          ${variant === 'error' ? 'bg-red-600 text-white' : ''}
          ${variant === 'warning' ? 'bg-amber-600 text-white' : ''}
          ${variant === 'info' ? 'bg-blue-600 text-white' : ''}
        `}
            >
                {variantIcons[variant]}
            </div>

            <div className="flex-1 min-w-0">
                <h4 className="font-bold text-sm mb-1">{title}</h4>
                {message && (
                    <p className="text-sm opacity-90 leading-relaxed">{message}</p>
                )}
            </div>

            {onDismiss && (
                <button
                    onClick={onDismiss}
                    className="flex-shrink-0 opacity-60 hover:opacity-100 transition-opacity p-1"
                    aria-label="Dismiss"
                >
                    ✕
                </button>
            )}
        </div>
    );
}
