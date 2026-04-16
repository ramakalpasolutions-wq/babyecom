// src/middleware.js
// Next.js middleware for authentication, route protection, and request handling

import { NextResponse } from 'next/server';

/**
 * JWT verification without external library
 * Uses the same logic as lib/auth.js but for Edge Runtime
 */
async function verifyJWTEdge(token, secret) {
  try {
    if (!token || !secret) return null;

    const parts = token.split('.');
    if (parts.length !== 3) return null;

    // Decode header and payload
    const header = JSON.parse(atob(parts[0]));
    const payload = JSON.parse(atob(parts[1]));

    // Check expiration
    if (payload.exp && payload.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }

    // Verify signature using Web Crypto API (Edge compatible)
    const encoder = new TextEncoder();
    const key = await crypto.subtle.importKey(
      'raw',
      encoder.encode(secret),
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['verify']
    );

    const signatureInput = `${parts[0]}.${parts[1]}`;
    const signatureBytes = Uint8Array.from(
      atob(parts[2].replace(/-/g, '+').replace(/_/g, '/')),
      (c) => c.charCodeAt(0)
    );

    const isValid = await crypto.subtle.verify(
      'HMAC',
      key,
      signatureBytes,
      encoder.encode(signatureInput)
    );

    return isValid ? payload : null;
  } catch (error) {
    console.error('JWT verification error in middleware:', error);
    return null;
  }
}

/**
 * Get token from request
 */
function getTokenFromRequest(request) {
  // Check Authorization header
  const authHeader = request.headers.get('authorization');
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.split(' ')[1];
  }

  // Check cookies
  const tokenCookie = request.cookies.get('auth_token');
  if (tokenCookie) {
    return tokenCookie.value;
  }

  return null;
}

/**
 * Protected API routes that require authentication
 */
const protectedApiRoutes = [
  '/api/cart',
  '/api/orders',
  '/api/wishlist',
  '/api/payment',
  '/api/upload',
  '/api/auth/verify',
  '/api/auth/logout',
];

/**
 * Protected page routes that require authentication
 */
const protectedPageRoutes = [
  '/profile',
  '/orders',
  '/wishlist',
  '/addresses',
  '/checkout',
];

/**
 * Auth page routes (redirect to home if already authenticated)
 */
const authPageRoutes = [
  '/login',
  '/register',
  '/forgot-password',
];

/**
 * Rate limiting configuration
 * Simple in-memory rate limiter (for production, use Redis)
 */
const rateLimitMap = new Map();
const RATE_LIMIT_WINDOW = 60 * 1000; // 1 minute
const RATE_LIMIT_MAX = 100; // max requests per window

function checkRateLimit(ip) {
  const now = Date.now();
  const windowStart = now - RATE_LIMIT_WINDOW;

  // Clean old entries
  if (rateLimitMap.size > 10000) {
    rateLimitMap.clear();
  }

  const record = rateLimitMap.get(ip);

  if (!record) {
    rateLimitMap.set(ip, { count: 1, windowStart: now });
    return { allowed: true, remaining: RATE_LIMIT_MAX - 1 };
  }

  if (record.windowStart < windowStart) {
    // Reset window
    rateLimitMap.set(ip, { count: 1, windowStart: now });
    return { allowed: true, remaining: RATE_LIMIT_MAX - 1 };
  }

  record.count++;
  const remaining = Math.max(0, RATE_LIMIT_MAX - record.count);

  return {
    allowed: record.count <= RATE_LIMIT_MAX,
    remaining
  };
}

/**
 * Add security headers
 */
function addSecurityHeaders(response) {
  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('X-XSS-Protection', '1; mode=block');
  response.headers.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  response.headers.set(
    'Permissions-Policy',
    'camera=(), microphone=(), geolocation=(self)'
  );
  return response;
}

/**
 * Add CORS headers for API routes
 */
function addCorsHeaders(response, request) {
  const origin = request.headers.get('origin');
  const allowedOrigins = [
    process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
    'http://localhost:3000',
    'http://localhost:3001',
  ];

  if (origin && allowedOrigins.includes(origin)) {
    response.headers.set('Access-Control-Allow-Origin', origin);
  }

  response.headers.set(
    'Access-Control-Allow-Methods',
    'GET, POST, PUT, DELETE, PATCH, OPTIONS'
  );
  response.headers.set(
    'Access-Control-Allow-Headers',
    'Content-Type, Authorization, X-Requested-With'
  );
  response.headers.set('Access-Control-Max-Age', '86400');
  response.headers.set('Access-Control-Allow-Credentials', 'true');

  return response;
}

/**
 * Main middleware function
 */
export async function middleware(request) {
  const { pathname } = request.nextUrl;
  const method = request.method;

  // ===== Handle CORS preflight requests =====
  if (method === 'OPTIONS' && pathname.startsWith('/api/')) {
    const response = new NextResponse(null, { status: 204 });
    return addCorsHeaders(addSecurityHeaders(response), request);
  }

  // ===== Rate limiting for API routes =====
  if (pathname.startsWith('/api/')) {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
      || request.headers.get('x-real-ip')
      || 'unknown';

    const rateLimit = checkRateLimit(ip);

    if (!rateLimit.allowed) {
      const response = NextResponse.json(
        {
          success: false,
          message: 'Too many requests. Please try again later.'
        },
        { status: 429 }
      );
      response.headers.set('Retry-After', '60');
      response.headers.set('X-RateLimit-Remaining', '0');
      return addSecurityHeaders(response);
    }
  }

  // ===== Stricter rate limiting for auth routes =====
  if (pathname.startsWith('/api/auth/login') || pathname.startsWith('/api/auth/register')) {
    const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim()
      || 'unknown';
    const authKey = `auth_${ip}`;
    const authRecord = rateLimitMap.get(authKey);
    const now = Date.now();

    if (authRecord && authRecord.windowStart > now - 60000 && authRecord.count > 10) {
      return NextResponse.json(
        {
          success: false,
          message: 'Too many authentication attempts. Please wait a moment.'
        },
        { status: 429 }
      );
    }

    if (!authRecord || authRecord.windowStart < now - 60000) {
      rateLimitMap.set(authKey, { count: 1, windowStart: now });
    } else {
      authRecord.count++;
    }
  }

  // ===== Protected API routes =====
  const isProtectedApi = protectedApiRoutes.some((route) =>
    pathname.startsWith(route)
  );

  if (isProtectedApi) {
    const token = getTokenFromRequest(request);

    if (!token) {
      const response = NextResponse.json(
        {
          success: false,
          message: 'Authentication required',
          code: 'AUTH_REQUIRED'
        },
        { status: 401 }
      );
      return addCorsHeaders(addSecurityHeaders(response), request);
    }

    // Verify token
    const jwtSecret = process.env.JWT_SECRET;
    if (jwtSecret) {
      const payload = await verifyJWTEdge(token, jwtSecret);

      if (!payload) {
        const response = NextResponse.json(
          {
            success: false,
            message: 'Invalid or expired token',
            code: 'TOKEN_INVALID'
          },
          { status: 401 }
        );
        return addCorsHeaders(addSecurityHeaders(response), request);
      }

      // Add user info to request headers for downstream use
      const requestHeaders = new Headers(request.headers);
      requestHeaders.set('x-user-id', payload.userId || payload.sub || '');
      requestHeaders.set('x-user-email', payload.email || '');
      requestHeaders.set('x-user-role', payload.role || 'user');

      const response = NextResponse.next({
        request: {
          headers: requestHeaders,
        },
      });

      return addCorsHeaders(addSecurityHeaders(response), request);
    }
  }

  // ===== Protected page routes =====
  const isProtectedPage = protectedPageRoutes.some((route) =>
    pathname.startsWith(route)
  );

  if (isProtectedPage) {
    const token = getTokenFromRequest(request);

    if (!token) {
      const loginUrl = new URL('/login', request.url);
      loginUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(loginUrl);
    }

    // Verify token for page routes
    const jwtSecret = process.env.JWT_SECRET;
    if (jwtSecret) {
      const payload = await verifyJWTEdge(token, jwtSecret);

      if (!payload) {
        // Clear invalid token cookie
        const loginUrl = new URL('/login', request.url);
        loginUrl.searchParams.set('redirect', pathname);
        const response = NextResponse.redirect(loginUrl);
        response.cookies.delete('auth_token');
        return response;
      }
    }
  }

  // ===== Auth pages (redirect if already authenticated) =====
  const isAuthPage = authPageRoutes.some((route) =>
    pathname.startsWith(route)
  );

  if (isAuthPage) {
    const token = getTokenFromRequest(request);

    if (token) {
      const jwtSecret = process.env.JWT_SECRET;
      if (jwtSecret) {
        const payload = await verifyJWTEdge(token, jwtSecret);

        if (payload) {
          // User is already authenticated, redirect to home or intended page
          const redirectUrl = request.nextUrl.searchParams.get('redirect') || '/';
          return NextResponse.redirect(new URL(redirectUrl, request.url));
        }
      }
    }
  }

  // ===== Add security headers to all responses =====
  const response = NextResponse.next();

  // Add CORS for API routes
  if (pathname.startsWith('/api/')) {
    addCorsHeaders(response, request);
  }

  return addSecurityHeaders(response);
}

/**
 * Middleware matcher configuration
 * Define which routes the middleware should run on
 */
export const config = {
  matcher: [
    // Match all API routes
    '/api/:path*',
    // Match protected pages
    '/profile/:path*',
    '/orders/:path*',
    '/wishlist/:path*',
    '/addresses/:path*',
    '/checkout/:path*',
    // Match auth pages
    '/login',
    '/register',
    '/forgot-password',
    // Exclude static files and images
    '/((?!_next/static|_next/image|favicon.ico|images|icons|fonts).*)',
  ],
};