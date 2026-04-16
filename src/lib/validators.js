// src/lib/validators.js
/* ============================================
   Input Validation Utilities
   Pure validation functions with detailed
   error messages for all form inputs
   ============================================ */

// ===== CONSTANTS =====
const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;
const PHONE_REGEX = /^[6-9]\d{9}$/; // Indian phone numbers
const PINCODE_REGEX = /^[1-9][0-9]{5}$/;
const SLUG_REGEX = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const URL_REGEX = /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_+.~#?&//=]*)$/;
const OBJECTID_REGEX = /^[0-9a-fA-F]{24}$/;

// ===== PRIMITIVE VALIDATORS =====

/**
 * Check if value is a non-empty string
 */
export function isNonEmptyString(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

/**
 * Validate string length
 */
export function validateLength(value, min = 0, max = Infinity) {
  const len = (value || '').trim().length;
  if (len < min) return `Must be at least ${min} characters`;
  if (len > max) return `Must be no more than ${max} characters`;
  return null;
}

/**
 * Validate email address
 */
export function validateEmail(email) {
  if (!isNonEmptyString(email)) return 'Email is required';
  if (!EMAIL_REGEX.test(email.trim())) return 'Please enter a valid email address';
  if (email.length > 254) return 'Email address is too long';
  return null;
}

/**
 * Validate password strength
 */
export function validatePassword(password, options = {}) {
  const {
    minLength = 8,
    requireUppercase = true,
    requireLowercase = true,
    requireNumber = true,
    requireSpecial = false,
  } = options;

  if (!isNonEmptyString(password)) return 'Password is required';
  if (password.length < minLength) {
    return `Password must be at least ${minLength} characters long`;
  }
  if (password.length > 128) return 'Password is too long (max 128 characters)';
  if (requireUppercase && !/[A-Z]/.test(password)) {
    return 'Password must contain at least one uppercase letter';
  }
  if (requireLowercase && !/[a-z]/.test(password)) {
    return 'Password must contain at least one lowercase letter';
  }
  if (requireNumber && !/\d/.test(password)) {
    return 'Password must contain at least one number';
  }
  if (requireSpecial && !/[!@#$%^&*(),.?":{}|<>]/.test(password)) {
    return 'Password must contain at least one special character';
  }

  return null;
}

/**
 * Validate phone number (Indian format)
 */
export function validatePhone(phone) {
  if (!isNonEmptyString(phone)) return 'Phone number is required';
  const cleaned = phone.replace(/[\s\-+()]/g, '');
  const number = cleaned.startsWith('91') ? cleaned.slice(2) : cleaned;
  if (!PHONE_REGEX.test(number)) {
    return 'Please enter a valid 10-digit Indian mobile number';
  }
  return null;
}

/**
 * Validate Indian PIN code
 */
export function validatePinCode(pin) {
  if (!isNonEmptyString(pin)) return 'PIN code is required';
  if (!PINCODE_REGEX.test(pin.trim())) {
    return 'Please enter a valid 6-digit PIN code';
  }
  return null;
}

/**
 * Validate URL
 */
export function validateUrl(url) {
  if (!isNonEmptyString(url)) return 'URL is required';
  if (!URL_REGEX.test(url.trim())) return 'Please enter a valid URL';
  return null;
}

/**
 * Validate MongoDB ObjectId
 */
export function validateObjectId(id) {
  if (!isNonEmptyString(id)) return 'ID is required';
  if (!OBJECTID_REGEX.test(id)) return 'Invalid ID format';
  return null;
}

/**
 * Validate URL slug
 */
export function validateSlug(slug) {
  if (!isNonEmptyString(slug)) return 'Slug is required';
  if (!SLUG_REGEX.test(slug)) {
    return 'Slug must contain only lowercase letters, numbers, and hyphens';
  }
  if (slug.length > 100) return 'Slug must be 100 characters or less';
  return null;
}

/**
 * Validate a positive number
 */
export function validatePositiveNumber(value, fieldName = 'Value') {
  const num = Number(value);
  if (isNaN(num)) return `${fieldName} must be a number`;
  if (num < 0) return `${fieldName} must be positive`;
  return null;
}

/**
 * Validate price (positive, max 2 decimal places)
 */
export function validatePrice(price, fieldName = 'Price') {
  const num = Number(price);
  if (isNaN(num)) return `${fieldName} must be a valid number`;
  if (num < 0) return `${fieldName} cannot be negative`;
  if (num > 1000000) return `${fieldName} cannot exceed ₹10,00,000`;
  if (!/^\d+(\.\d{1,2})?$/.test(String(price))) {
    return `${fieldName} can have maximum 2 decimal places`;
  }
  return null;
}

// ===== COMPOSITE VALIDATORS =====

/**
 * Validate user registration data
 * @param {Object} data
 * @returns {{ errors: Object, isValid: boolean }}
 */
export function validateRegistration(data) {
  const errors = {};

  // Name
  if (!isNonEmptyString(data.name)) {
    errors.name = 'Full name is required';
  } else {
    const nameError = validateLength(data.name, 2, 100);
    if (nameError) errors.name = nameError;
  }

  // Email
  const emailError = validateEmail(data.email);
  if (emailError) errors.email = emailError;

  // Password
  const passwordError = validatePassword(data.password);
  if (passwordError) errors.password = passwordError;

  // Phone (optional)
  if (data.phone) {
    const phoneError = validatePhone(data.phone);
    if (phoneError) errors.phone = phoneError;
  }

  return {
    errors,
    isValid: Object.keys(errors).length === 0,
  };
}

/**
 * Validate login data
 */
export function validateLogin(data) {
  const errors = {};

  const emailError = validateEmail(data.email);
  if (emailError) errors.email = emailError;

  if (!isNonEmptyString(data.password)) {
    errors.password = 'Password is required';
  }

  return {
    errors,
    isValid: Object.keys(errors).length === 0,
  };
}

/**
 * Validate product data
 */
export function validateProduct(data) {
  const errors = {};

  // Name
  if (!isNonEmptyString(data.name)) {
    errors.name = 'Product name is required';
  } else {
    const nameError = validateLength(data.name, 3, 200);
    if (nameError) errors.name = nameError;
  }

  // Description
  if (!isNonEmptyString(data.description)) {
    errors.description = 'Description is required';
  } else {
    const descError = validateLength(data.description, 20, 5000);
    if (descError) errors.description = descError;
  }

  // Price
  const priceError = validatePrice(data.price, 'Price');
  if (priceError) errors.price = priceError;

  // Original Price (if provided)
  if (data.originalPrice !== undefined && data.originalPrice !== null) {
    const opError = validatePrice(data.originalPrice, 'Original price');
    if (opError) errors.originalPrice = opError;
    else if (Number(data.originalPrice) < Number(data.price)) {
      errors.originalPrice = 'Original price must be greater than or equal to sale price';
    }
  }

  // Category
  if (!isNonEmptyString(data.category)) {
    errors.category = 'Category is required';
  }

  // Stock
  if (data.stock !== undefined) {
    const stockNum = Number(data.stock);
    if (isNaN(stockNum) || stockNum < 0) {
      errors.stock = 'Stock must be a non-negative number';
    }
  }

  // Slug
  if (data.slug) {
    const slugError = validateSlug(data.slug);
    if (slugError) errors.slug = slugError;
  }

  // Images
  if (data.images) {
    if (!Array.isArray(data.images)) {
      errors.images = 'Images must be an array';
    } else if (data.images.length === 0) {
      errors.images = 'At least one image is required';
    } else if (data.images.length > 10) {
      errors.images = 'Maximum 10 images allowed';
    }
  }

  return {
    errors,
    isValid: Object.keys(errors).length === 0,
  };
}

/**
 * Validate shipping address
 */
export function validateAddress(data) {
  const errors = {};

  if (!isNonEmptyString(data.name)) errors.name = 'Full name is required';
  
  const phoneError = validatePhone(data.phone);
  if (phoneError) errors.phone = phoneError;

  if (!isNonEmptyString(data.street)) {
    errors.street = 'Street address is required';
  } else {
    const streetError = validateLength(data.street, 5, 200);
    if (streetError) errors.street = streetError;
  }

  if (!isNonEmptyString(data.city)) errors.city = 'City is required';
  if (!isNonEmptyString(data.state)) errors.state = 'State is required';

  const pinError = validatePinCode(data.zip || data.pinCode);
  if (pinError) errors.zip = pinError;

  return {
    errors,
    isValid: Object.keys(errors).length === 0,
  };
}

/**
 * Validate review data
 */
export function validateReview(data) {
  const errors = {};

  const rating = Number(data.rating);
  if (isNaN(rating) || rating < 1 || rating > 5) {
    errors.rating = 'Rating must be between 1 and 5';
  }

  if (!isNonEmptyString(data.comment)) {
    errors.comment = 'Review comment is required';
  } else {
    const commentError = validateLength(data.comment, 10, 1000);
    if (commentError) errors.comment = commentError;
  }

  if (!isNonEmptyString(data.title)) {
    errors.title = 'Review title is required';
  } else {
    const titleError = validateLength(data.title, 3, 100);
    if (titleError) errors.title = titleError;
  }

  return {
    errors,
    isValid: Object.keys(errors).length === 0,
  };
}

/**
 * Validate pagination query params
 */
export function validatePagination(query) {
  const page = Math.max(1, parseInt(query.page) || 1);
  const limit = Math.min(100, Math.max(1, parseInt(query.limit) || 12));
  const skip = (page - 1) * limit;

  return { page, limit, skip };
}

/**
 * Sanitize a string for safe DB queries
 * Removes potential injection patterns
 */
export function sanitizeString(str) {
  if (!str || typeof str !== 'string') return '';
  return str
    .trim()
    .replace(/[<>{}$]/g, '') // Remove dangerous characters
    .slice(0, 500);           // Limit length
}

/**
 * Parse and validate sort parameters
 */
export function validateSort(sortQuery, allowedFields = []) {
  const defaultSort = { createdAt: -1 };

  if (!sortQuery) return defaultSort;

  const [field, order] = sortQuery.split(':');

  if (allowedFields.length > 0 && !allowedFields.includes(field)) {
    return defaultSort;
  }

  return { [field]: order === 'asc' ? 1 : -1 };
}

/**
 * Create a standardized API error response body
 */
export function createErrorResponse(message, errors = null, statusCode = 400) {
  return {
    success: false,
    message,
    errors,
    statusCode,
    timestamp: new Date().toISOString(),
  };
}

/**
 * Create a standardized API success response body
 */
export function createSuccessResponse(data, message = 'Success', meta = null) {
  return {
    success: true,
    message,
    data,
    ...(meta && { meta }),
    timestamp: new Date().toISOString(),
  };
}