
/**
 * Get the API base URL from environment variables
 * Falls back to production URL if not set
 */
export const getApiBaseUrl = (): string => {
    return process.env.NEXT_PUBLIC_API_URL || 'https://smart-rentals-production.up.railway.app/api/v1';
};

/**
 * Check if running in production environment
 */
export const isProduction = (): boolean => {
    return process.env.NEXT_PUBLIC_ENV === 'production' || process.env.NODE_ENV === 'production';
};

/**
 * Check if running in development environment
 */
export const isDevelopment = (): boolean => {
    return process.env.NODE_ENV === 'development';
};

/**
 * Application configuration object
 */
export const config = {
    api: {
        baseUrl: getApiBaseUrl(),
        timeout: 30000, // 30 seconds
    },
    app: {
        name: 'SmartRentals',
        version: '1.0.2',
    },
    environment: {
        isProduction: isProduction(),
        isDevelopment: isDevelopment(),
    },
} as const;
