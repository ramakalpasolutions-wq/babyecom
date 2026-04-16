// src/lib/formatters.js
/* ============================================
   Data Formatting Utilities
   Price, date, number, string formatters
   ============================================ */

// ===== PRICE FORMATTERS =====

/**
 * Format a number as Indian Rupee price
 * @param {number} amount
 * @param {Object} options
 * @returns {string} e.g. "₹1,299"
 */
export function formatPrice(amount, options = {}) {
  const {
    currency = 'INR',
    locale = 'en-IN',
    minimumFractionDigits = 0,
    maximumFractionDigits = 0,
    showSymbol = true,
  } = options;

  if (amount === null || amount === undefined || isNaN(Number(amount))) {
    return showSymbol ? '₹0' : '0';
  }

  try {
    const formatter = new Intl.NumberFormat(locale, {
      style: showSymbol ? 'currency' : 'decimal',
      currency,
      minimumFractionDigits,
      maximumFractionDigits,
    });

    return formatter.format(Number(amount));
  } catch {
    // Fallback
    return `₹${Number(amount).toLocaleString('en-IN')}`;
  }
}

/**
 * Format discount percentage
 * @param {number} original
 * @param {number} sale
 * @returns {string} e.g. "25% off"
 */
export function formatDiscount(original, sale) {
  if (!original || !sale || original <= sale) return null;
  const pct = Math.round(((original - sale) / original) * 100);
  return `${pct}% off`;
}

/**
 * Calculate and return discount percentage as number
 */
export function getDiscountPercentage(originalPrice, salePrice) {
  if (!originalPrice || originalPrice <= salePrice) return 0;
  return Math.round(((originalPrice - salePrice) / originalPrice) * 100);
}

// ===== DATE FORMATTERS =====

/**
 * Format a date for display
 * @param {Date|string|number} date
 * @param {Object} options
 * @returns {string}
 */
export function formatDate(date, options = {}) {
  const {
    locale = 'en-IN',
    style = 'medium', // short, medium, long, full
    includeTime = false,
  } = options;

  if (!date) return 'N/A';

  const dateObj = new Date(date);
  if (isNaN(dateObj.getTime())) return 'Invalid date';

  const dateStyles = {
    short: { day: 'numeric', month: 'short', year: 'numeric' },
    medium: { day: 'numeric', month: 'long', year: 'numeric' },
    long: { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' },
    full: { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' },
  };

  const formatOptions = { ...dateStyles[style] };

  if (includeTime) {
    formatOptions.hour = '2-digit';
    formatOptions.minute = '2-digit';
    formatOptions.hour12 = true;
  }

  try {
    return new Intl.DateTimeFormat(locale, formatOptions).format(dateObj);
  } catch {
    return dateObj.toLocaleDateString();
  }
}

/**
 * Format a date as relative time (e.g., "2 hours ago")
 * @param {Date|string} date
 * @returns {string}
 */
export function formatRelativeTime(date) {
  if (!date) return 'N/A';

  const now = new Date();
  const then = new Date(date);
  const diffMs = now - then;
  const diffSecs = Math.floor(diffMs / 1000);
  const diffMins = Math.floor(diffSecs / 60);
  const diffHours = Math.floor(diffMins / 60);
  const diffDays = Math.floor(diffHours / 24);
  const diffWeeks = Math.floor(diffDays / 7);
  const diffMonths = Math.floor(diffDays / 30);
  const diffYears = Math.floor(diffDays / 365);

  if (diffSecs < 60) return 'just now';
  if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
  if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
  if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
  if (diffWeeks < 4) return `${diffWeeks} week${diffWeeks > 1 ? 's' : ''} ago`;
  if (diffMonths < 12) return `${diffMonths} month${diffMonths > 1 ? 's' : ''} ago`;
  return `${diffYears} year${diffYears > 1 ? 's' : ''} ago`;
}

/**
 * Format estimated delivery date
 * @param {number} businessDays - Number of business days from now
 * @returns {string} Date range string
 */
export function formatDeliveryDate(businessDays = 5) {
  const addBusinessDays = (date, days) => {
    const result = new Date(date);
    let added = 0;
    while (added < days) {
      result.setDate(result.getDate() + 1);
      const day = result.getDay();
      if (day !== 0 && day !== 6) added++; // Skip weekends
    }
    return result;
  };

  const minDate = addBusinessDays(new Date(), Math.max(1, businessDays - 2));
  const maxDate = addBusinessDays(new Date(), businessDays);

  const options = { day: 'numeric', month: 'short' };
  const locale = 'en-IN';

  if (minDate.toDateString() === maxDate.toDateString()) {
    return new Intl.DateTimeFormat(locale, options).format(maxDate);
  }

  return `${new Intl.DateTimeFormat(locale, options).format(minDate)} - ${
    new Intl.DateTimeFormat(locale, { ...options, year: 'numeric' }).format(maxDate)
  }`;
}

// ===== NUMBER FORMATTERS =====

/**
 * Format large numbers with abbreviations
 * @param {number} num
 * @returns {string} e.g. "1.2K", "3.4M"
 */
export function formatCount(num) {
  if (!num || isNaN(num)) return '0';
  const n = Number(num);
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return n.toString();
}

/**
 * Format a rating number
 * @param {number} rating
 * @param {number} [decimals=1]
 * @returns {string}
 */
export function formatRating(rating, decimals = 1) {
  if (!rating || isNaN(rating)) return '0.0';
  return Number(rating).toFixed(decimals);
}

/**
 * Format file size
 * @param {number} bytes
 * @returns {string} e.g. "2.3 MB"
 */
export function formatFileSize(bytes) {
  if (!bytes) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(2))} ${sizes[i]}`;
}

// ===== STRING FORMATTERS =====

/**
 * Truncate text to a specified length
 * @param {string} text
 * @param {number} maxLength
 * @param {string} suffix
 * @returns {string}
 */
export function truncateText(text, maxLength = 100, suffix = '...') {
  if (!text || typeof text !== 'string') return '';
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - suffix.length).trimEnd() + suffix;
}

/**
 * Capitalize the first letter of each word
 */
export function titleCase(str) {
  if (!str) return '';
  return str
    .toLowerCase()
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

/**
 * Convert a string to URL slug format
 */
export function toSlug(str) {
  if (!str) return '';
  return str
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

/**
 * Generate an order ID with prefix
 * @param {string} [prefix='BB']
 */
export function generateOrderId(prefix = 'BB') {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${prefix}-${timestamp}-${random}`;
}

/**
 * Mask sensitive data (e.g., card number, email)
 * @param {string} value
 * @param {string} type - 'email' | 'phone' | 'card'
 */
export function maskSensitiveData(value, type = 'email') {
  if (!value) return '';

  switch (type) {
    case 'email': {
      const [user, domain] = value.split('@');
      if (!domain) return value;
      const visibleChars = Math.min(3, user.length);
      return `${user.slice(0, visibleChars)}${'*'.repeat(user.length - visibleChars)}@${domain}`;
    }
    case 'phone': {
      return value.replace(/(\d{3})\d{4}(\d{3})/, '$1****$2');
    }
    case 'card': {
      return `**** **** **** ${value.slice(-4)}`;
    }
    default:
      return value;
  }
}

/**
 * Format address as a single string
 */
export function formatAddress(address) {
  if (!address) return '';
  const parts = [
    address.street,
    address.city,
    address.state,
    address.zip || address.pinCode,
    address.country,
  ].filter(Boolean);
  return parts.join(', ');
}

/**
 * Format pagination metadata for API responses
 */
export function formatPaginationMeta(total, page, limit) {
  const totalPages = Math.ceil(total / limit);
  return {
    total,
    page,
    limit,
    totalPages,
    hasNextPage: page < totalPages,
    hasPrevPage: page > 1,
    nextPage: page < totalPages ? page + 1 : null,
    prevPage: page > 1 ? page - 1 : null,
  };
}