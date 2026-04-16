// src/lib/auth.js
/**
 * Auth utilities - JWT + password hashing
 * Uses jose (built-in to Next.js edge runtime) instead of jsonwebtoken,
 * and bcryptjs which must be installed.
 *
 * Run:  npm install jose bcryptjs
 */

import { SignJWT, jwtVerify } from 'jose';
import bcrypt from 'bcryptjs';

// ── Secret key (must be ≥ 32 chars for HS256) ─────────────────────────────
const JWT_SECRET = process.env.JWT_SECRET || 'babybliss-super-secret-key-change-in-production-32chars';
const secret     = new TextEncoder().encode(JWT_SECRET);

const JWT_EXPIRES_IN  = process.env.JWT_EXPIRES_IN  || '7d';
const JWT_REFRESH_IN  = process.env.JWT_REFRESH_IN  || '30d';
const BCRYPT_ROUNDS   = 12;

// ─────────────────────────────────────────────────────────────────────────────
// TOKEN GENERATION
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Generate access token (short-lived)
 * @param {Object} payload - { id, email, role }
 * @returns {Promise<string>} signed JWT
 */
export async function generateToken(payload) {
  const expiresIn = parseDuration(JWT_EXPIRES_IN);

  return new SignJWT({
    id:    payload.id    || payload._id?.toString(),
    email: payload.email,
    role:  payload.role  || 'user',
    name:  payload.name  || '',
  })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(Math.floor(Date.now() / 1000) + expiresIn)
    .setIssuer('babybliss')
    .setAudience('babybliss-client')
    .sign(secret);
}

/**
 * Generate refresh token (long-lived)
 * @param {Object} payload - { id }
 * @returns {Promise<string>} signed JWT
 */
export async function generateRefreshToken(payload) {
  const expiresIn = parseDuration(JWT_REFRESH_IN);

  return new SignJWT({
    id:   payload.id || payload._id?.toString(),
    type: 'refresh',
  })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(Math.floor(Date.now() / 1000) + expiresIn)
    .setIssuer('babybliss')
    .sign(secret);
}

// ─────────────────────────────────────────────────────────────────────────────
// TOKEN VERIFICATION
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Verify a JWT and return its payload
 * @param {string} token
 * @returns {Promise<Object|null>} decoded payload or null if invalid
 */
export async function verifyToken(token) {
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, secret, {
      issuer:   'babybliss',
      audience: 'babybliss-client',
    });
    return payload;
  } catch (err) {
    // Token expired, malformed, or signature mismatch
    return null;
  }
}

/**
 * Verify refresh token
 * @param {string} token
 * @returns {Promise<Object|null>}
 */
export async function verifyRefreshToken(token) {
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, secret, {
      issuer: 'babybliss',
    });

    if (payload.type !== 'refresh') return null;
    return payload;
  } catch {
    return null;
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// PASSWORD HASHING
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Hash a plain-text password
 * @param {string} password
 * @returns {Promise<string>} bcrypt hash
 */
export async function hashPassword(password) {
  if (!password || password.length < 6) {
    throw new Error('Password must be at least 6 characters');
  }
  return bcrypt.hash(password, BCRYPT_ROUNDS);
}

/**
 * Compare plain-text password against a hash
 * @param {string} password
 * @param {string} hash
 * @returns {Promise<boolean>}
 */
export async function comparePassword(password, hash) {
  if (!password || !hash) return false;
  return bcrypt.compare(password, hash);
}

// ─────────────────────────────────────────────────────────────────────────────
// COOKIE HELPERS
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Cookie options for auth token
 */
export const authCookieOptions = {
  httpOnly: true,
  secure:   process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  path:     '/',
  maxAge:   60 * 60 * 24 * 7,  // 7 days in seconds
};

/**
 * Cookie options for refresh token
 */
export const refreshCookieOptions = {
  httpOnly: true,
  secure:   process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  path:     '/api/auth',         // restrict to auth endpoints
  maxAge:   60 * 60 * 24 * 30,  // 30 days
};

/**
 * Extract bearer token from Authorization header
 * @param {Request} request
 * @returns {string|null}
 */
export function extractBearerToken(request) {
  const authHeader = request.headers.get('Authorization') || '';
  if (!authHeader.startsWith('Bearer ')) return null;
  return authHeader.slice(7).trim() || null;
}

/**
 * Extract token from cookies
 * @param {Request} request
 * @param {string}  cookieName
 * @returns {string|null}
 */
export function extractCookieToken(request, cookieName = 'auth-token') {
  const cookieHeader = request.headers.get('cookie') || '';
  const cookies      = Object.fromEntries(
    cookieHeader.split(';').map((c) => {
      const [k, ...v] = c.trim().split('=');
      return [k.trim(), v.join('=')];
    })
  );
  return cookies[cookieName] || null;
}

/**
 * Get token from request (checks Authorization header first, then cookie)
 * @param {Request} request
 * @returns {string|null}
 */
export function getTokenFromRequest(request) {
  return (
    extractBearerToken(request) ||
    extractCookieToken(request, 'auth-token') ||
    null
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// MIDDLEWARE AUTH CHECK
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Authenticate a request – verifies token and returns user payload
 * @param {Request} request
 * @returns {Promise<{user: Object}|{error: string, status: number}>}
 */
export async function authenticateRequest(request) {
  const token = getTokenFromRequest(request);

  if (!token) {
    return {
      error:  'Authentication required. Please log in.',
      status: 401,
    };
  }

  const payload = await verifyToken(token);

  if (!payload) {
    return {
      error:  'Invalid or expired token. Please log in again.',
      status: 401,
    };
  }

  return { user: payload };
}

/**
 * Check if authenticated user has required role
 * @param {Object} user    - decoded JWT payload
 * @param {string[]} roles - required roles e.g. ['admin', 'superadmin']
 * @returns {boolean}
 */
export function hasRole(user, roles = []) {
  if (!user?.role) return false;
  return roles.includes(user.role);
}

// ─────────────────────────────────────────────────────────────────────────────
// HELPERS
// ─────────────────────────────────────────────────────────────────────────────

/**
 * Parse duration string to seconds
 * Supports: '7d', '24h', '60m', '3600s', or plain number (seconds)
 */
function parseDuration(duration) {
  if (typeof duration === 'number') return duration;

  const units = { s: 1, m: 60, h: 3600, d: 86400, w: 604800 };
  const match  = String(duration).match(/^(\d+)([smhdw]?)$/i);

  if (!match) return 60 * 60 * 24 * 7; // default 7 days

  const value = parseInt(match[1], 10);
  const unit  = (match[2] || 's').toLowerCase();

  return value * (units[unit] || 1);
}

/**
 * Generate a random token (for email verification, password reset)
 * @param {number} length - byte length (default 32 → 64 hex chars)
 * @returns {string} hex string
 */
export function generateRandomToken(length = 32) {
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    const buffer = new Uint8Array(length);
    crypto.getRandomValues(buffer);
    return Array.from(buffer)
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }
  // Fallback (Node.js)
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  const { randomBytes } = require('crypto');
  return randomBytes(length).toString('hex');
}

/**
 * Generate password reset token with expiry
 * @returns {{ token: string, expires: Date }}
 */
export function generatePasswordResetToken() {
  return {
    token:   generateRandomToken(32),
    expires: new Date(Date.now() + 1000 * 60 * 60), // 1 hour
  };
}

/**
 * Generate email verification token with expiry
 * @returns {{ token: string, expires: Date }}
 */
export function generateEmailVerificationToken() {
  return {
    token:   generateRandomToken(32),
    expires: new Date(Date.now() + 1000 * 60 * 60 * 24), // 24 hours
  };
}