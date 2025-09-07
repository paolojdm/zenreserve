// Esportazioni centrali per le utility

// API utilities
export * from './api';

// Date utilities
export * from './dateUtils';

// Validation utilities
export * from './validation';

// Costanti dell'app
export const APP_CONSTANTS = {
    APP_NAME: 'ZenReserve',
    COLORS: {
        PRIMARY: '#4ecdc4',
        SECONDARY: '#e98d16ff',
        BACKGROUND: '#87c7ffff',
        TEXT_PRIMARY: '#2e4057',
        TEXT_SECONDARY: '#5a6c7d',
        WHITE: '#fff',
        TRANSPARENT_OVERLAY: 'rgba(0, 0, 0, 0.4)',
    },
    TIMINGS: {
        SPLASH_DURATION: 2000,
        TOAST_DURATION: 3000,
        API_TIMEOUT: 10000,
    },
};

// Helper per log di debug (solo in development)
export const debugLog = (message, data = null) => {
    if (__DEV__) {
        console.log(`[ZenReserve Debug] ${message}`, data || '');
    }
};

// Helper per gestire errori async/await
export const handleAsync = (asyncFn) => {
    return (...args) => {
        const result = asyncFn(...args);
        if (result && typeof result.catch === 'function') {
            result.catch((error) => {
                console.error('Async error:', error);
            });
        }
        return result;
    };
};

// Funzione per capitalizzare la prima lettera
export const capitalize = (str) => {
    if (!str) return str;
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

// Funzione per formattare numeri (es. 1234 -> 1.234)
export const formatNumber = (num) => {
    return new Intl.NumberFormat('it-IT').format(num);
};

// Debounce function per limitare chiamate API
export const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};
