// src/lib/auth.js
/* ============================================
   Authentication Utilities
   JWT token generation/verification,
   password hashing with bcrypt
   ============================================ */

import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { cookies } from 'next/headers';

// ===== CONSTANTS =====
const JWT_SECRET = process.env.JWT_SECRET;
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET;
const ACCESS_TOKEN_EXPIRY = '15m';       // Short-lived access token
const REFRESH_TOKEN_EXPIRY = '7d';       // Longer-lived refresh token
const BCRYPT_SALT_ROUNDS = 12;

if (!JWT_SECRET) {
  throw new Error('JWT_SECRET is not defined in environment variables');
}

// ===== PASSWORD UTILITIES =====

/**
 * Hash a plain text password
 * @param {string} password - Plain text password
 * @returns {Promise<string>} Hashed password
 */
export async function hashPassword(password) {
  if (!password || typeof password !== 'string') {
    throw new Error('Password must be a non-empty string');
  }
  return bcrypt.hash(password, BCRYPT_SALT_ROUNDS);
}

/**
 * Compare plain text password with hash
 * @param {string} password - Plain text password
 * @param {string} hashedPassword - Stored hash
 * @returns {Promise<boolean>}
 */
export async function comparePassword(password, hashedPassword) {
  if (!password || !hashedPassword) return false;
  return bcrypt.compare(password, hashedPassword);
}

// ===== TOKEN UTILITIES =====

/**
 * Generate JWT access token (short-lived)
 * @param {Object} payload - Data to encode in token
 * @returns {string} Signed JWT token
 */
export function generateAccessToken(payload) {
  if (!payload || typeof payload !== 'object') {
    throw new Error('Payload must be an object');
  }

  return jwt.sign(
    {
      ...payload,
      type: 'access',
      iat: Math.floor(Date.now() / 1000),
    },
    JWT_SECRET,
    {
      expiresIn: ACCESS_TOKEN_EXPIRY,
      issuer: 'babybliss',
      audience: 'babybliss-client',
    }
  );
}

/**
 * Generate JWT refresh token (long-lived)
 * @param {Object} payload - Data to encode
 * @returns {string} Signed refresh token
 */
export function generateRefreshToken(payload) {
  const secret = JWT_REFRESH_SECRET || JWT_SECRET;

  return jwt.sign(
    {
      userId: payload.userId || payload._id,
      type: 'refresh',
    },
    secret,
    {
      expiresIn: REFRESH_TOKEN_EXPIRY,
      issuer: 'babybliss',
    }
  );
}

/**
 * Generate both access and refresh tokens
 * @param {Object} user - User document
 * @returns {{ accessToken: string, refreshToken: string }}
 */
export function generateTokenPair(user) {
  const payload = {
    userId: user._id.toString(),
    email: user.email,
    role: user.role || 'customer',
    name: user.name,
  };

  return {
    accessToken: generateAccessToken(payload),
    refreshToken: generateRefreshToken(payload),
  };
}

/**
 * Verify and decode a JWT token
 * @param {string} token - JWT token to verify
 * @param {string} [type='access'] - Expected token type
 * @returns {{ valid: boolean, decoded: Object|null, error: string|null }}
 */
export function verifyToken(token, type = 'access') {
  if (!token || typeof token !== 'string') {
    return { valid: false, decoded: null, error: 'No token provided' };
  }

  try {
    const secret = type === 'refresh'
      ? (JWT_REFRESH_SECRET || JWT_SECRET)
      : JWT_SECRET;

    const decoded = jwt.verify(token, secret, {
      issuer: 'babybliss',
    });

    // Validate token type if encoded
    if (decoded.type && decoded.type !== type) {
      return {
        valid: false,
        decoded: null,
        error: `Invalid token type. Expected ${type}, got ${decoded.type}`,
      };
    }

    return { valid: true, decoded, error: null };
  } catch (error) {
    let errorMessage = 'Invalid token';

    if (error instanceof jwt.TokenExpiredError) {
      errorMessage = 'Token has expired';
    } else if (error instanceof jwt.JsonWebTokenError) {
      errorMessage = 'Malformed token';
    } else if (error instanceof jwt.NotBeforeError) {
      errorMessage = 'Token not yet active';
    }

    return { valid: false, decoded: null, error: errorMessage };
  }
}

// ===== COOKIE UTILITIES =====

/**
 * Cookie configuration for auth tokens
 */
const COOKIE_OPTIONS = {
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  path: '/',
};

/**
 * Set auth cookies on the response
 * @param {Object} cookieStore - Next.js cookies() store
 * @param {string} accessToken
 * @param {string} refreshToken
 */
export function setAuthCookies(cookieStore, accessToken, refreshToken) {
  // Access token - 15 minutes
  cookieStore.set('bb_access_token', accessToken, {
    ...COOKIE_OPTIONS,
    maxAge: 15 * 60, // 15 minutes in seconds
  });

  // Refresh token - 7 days
  cookieStore.set('bb_refresh_token', refreshToken, {
    ...COOKIE_OPTIONS,
    maxAge: 7 * 24 * 60 * 60, // 7 days in seconds
  });
}

/**
 * Clear auth cookies
 * @param {Object} cookieStore - Next.js cookies() store
 */
export function clearAuthCookies(cookieStore) {
  cookieStore.delete('bb_access_token');
  cookieStore.delete('bb_refresh_token');
}

/**
 * Get current user from request cookies
 * @param {Request} request - Next.js Request object
 * @returns {{ user: Object|null, error: string|null }}
 */
export function getUserFromRequest(request) {
  try {
    const cookieHeader = request.headers.get('cookie') || '';
    const cookieMap = Object.fromEntries(
      cookieHeader.split(';').map((c) => {
        const [k, ...v] = c.trim().split('=');
        return [k.trim(), decodeURIComponent(v.join('='))];
      })
    );

    const token = cookieMap['bb_access_token'];

    if (!token) {
      // Try Authorization header as fallback
      const authHeader = request.headers.get('authorization') || '';
      const bearerToken = authHeader.startsWith('Bearer ')
        ? authHeader.slice(7)
        : null;

      if (!bearerToken) {
        return { user: null, error: 'No authentication token' };
      }

      const { valid, decoded, error } = verifyToken(bearerToken);
      if (!valid) return { user: null, error };
      return { user: decoded, error: null };
    }

    const { valid, decoded, error } = verifyToken(token);
    if (!valid) return { user: null, error };

    return { user: decoded, error: null };
  } catch (error) {
    return { user: null, error: 'Failed to parse authentication' };
  }
}

/**
 * Require authentication - throws if not authenticated
 * @param {Request} request
 * @returns {Object} Decoded user payload
 * @throws {Error} If not authenticated
 */
export function requireAuth(request) {
  const { user, error } = getUserFromRequest(request);

  if (!user) {
    const authError = new Error(error || 'Authentication required');
    authError.status = 401;
    throw authError;
  }

  return user;
}

/**
 * Require specific role(s)
 * @param {Request} request
 * @param {string|string[]} roles - Required role(s)
 * @returns {Object} User payload
 */
export function requireRole(request, roles) {
  const user = requireAuth(request);
  const allowedRoles = Array.isArray(roles) ? roles : [roles];

  if (!allowedRoles.includes(user.role)) {
    const error = new Error('Insufficient permissions');
    error.status = 403;
    throw error;
  }

  return user;
}

/**
 * Generate a secure random token for email verification / password reset
 * @returns {string} Random hex token
 */
export function generateSecureToken() {
  const array = new Uint8Array(32);
  crypto.getRandomValues(array);
  return Array.from(array, (b) => b.toString(16).padStart(2, '0')).join('');
}