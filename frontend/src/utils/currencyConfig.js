/**
 * Currency Configuration for Indian Rupees (INR)
 * Centralized utility for currency formatting and conversion
 */

export const CURRENCY_CONFIG = {
    symbol: '₹',
    locale: 'en-IN',
    code: 'INR',
    // Reference conversion rate: 1 USD = ₹83 (as of implementation)
    usdToInrRate: 83,
};

/**
 * Format a number as Indian Rupees with proper locale formatting
 * @param {number} amount - The amount to format
 * @param {boolean} showSymbol - Whether to include the ₹ symbol (default: true)
 * @returns {string} Formatted currency string
 */
export const formatCurrency = (amount, showSymbol = true) => {
    const formatted = amount.toLocaleString(CURRENCY_CONFIG.locale);
    return showSymbol ? `${CURRENCY_CONFIG.symbol}${formatted}` : formatted;
};

/**
 * Convert USD to INR
 * @param {number} usdAmount - Amount in USD
 * @returns {number} Amount in INR
 */
export const convertUsdToInr = (usdAmount) => {
    return Math.round(usdAmount * CURRENCY_CONFIG.usdToInrRate);
};

/**
 * Format large numbers in Indian notation (Lakhs/Crores)
 * @param {number} amount - The amount to format
 * @returns {string} Formatted string with L/Cr suffix
 */
export const formatIndianNotation = (amount) => {
    if (amount >= 10000000) {
        // Crores
        return `${CURRENCY_CONFIG.symbol}${(amount / 10000000).toFixed(2)}Cr`;
    } else if (amount >= 100000) {
        // Lakhs
        return `${CURRENCY_CONFIG.symbol}${(amount / 100000).toFixed(2)}L`;
    } else {
        return formatCurrency(amount);
    }
};

export default {
    CURRENCY_CONFIG,
    formatCurrency,
    convertUsdToInr,
    formatIndianNotation,
};
