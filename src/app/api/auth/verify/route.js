// src/app/api/auth/verify/route.js
import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import connectDB from '@/lib/db';
import {
  getUserFromRequest,
  generateTokenPair,
  setAuthCookies,
  verifyToken,
} from '@/lib/auth';
import { createSuccessResponse, createErrorResponse } from '@/lib/validators';
import { cookies } from 'next/headers';

const User =
  mongoose.models.User ||
  mongoose.model(
    'User',
    new mongoose.Schema(
      {
        name:         String,
        email:        String,
        role:         String,
        avatar:       String,
        isVerified:   Boolean,
        isActive:     { type: Boolean, default: true },
        refreshToken: { type: String, select: false },
      },
      { strict: false, timestamps: true }
    )
  );

/**
 * GET /api/auth/verify
 * Verify current session and return user data
 */
export async function GET(request) {
  try {
    const { user, error } = getUserFromRequest(request);

    if (!user) {
      return NextResponse.json(
        createErrorResponse(error || 'Not authenticated', null, 401),
        { status: 401 }
      );
    }

    // Fetch fresh user data from DB
    await connectDB();
    const dbUser = await User.findById(user.userId).lean();

    if (!dbUser || !dbUser.isActive) {
      const cookieStore = await cookies();
      cookieStore.delete('bb_access_token');
      cookieStore.delete('bb_refresh_token');

      return NextResponse.json(
        createErrorResponse('Account not found or suspended', null, 401),
        { status: 401 }
      );
    }

    return NextResponse.json(
      createSuccessResponse({
        user: {
          id: dbUser._id,
          name: dbUser.name,
          email: dbUser.email,
          role: dbUser.role,
          avatar: dbUser.avatar,
          isVerified: dbUser.isVerified,
        },
      }),
      { status: 200 }
    );
  } catch (error) {
    console.error('[GET /api/auth/verify]', error);
    return NextResponse.json(
      createErrorResponse('Verification failed'),
      { status: 500 }
    );
  }
}

/**
 * POST /api/auth/verify
 * Refresh access token using refresh token
 */
export async function POST(request) {
  try {
    const cookieStore = await cookies();
    const refreshToken = cookieStore.get('bb_refresh_token')?.value;

    if (!refreshToken) {
      return NextResponse.json(
        createErrorResponse('No refresh token found', null, 401),
        { status: 401 }
      );
    }

    // Verify refresh token
    const { valid, decoded, error } = verifyToken(refreshToken, 'refresh');

    if (!valid || !decoded?.userId) {
      cookieStore.delete('bb_refresh_token');
      return NextResponse.json(
        createErrorResponse(error || 'Invalid refresh token', null, 401),
        { status: 401 }
      );
    }

    // Get user and verify stored refresh token matches
    await connectDB();
    const user = await User.findById(decoded.userId)
      .select('+refreshToken')
      .lean();

    if (!user || user.refreshToken !== refreshToken || !user.isActive) {
      cookieStore.delete('bb_refresh_token');
      return NextResponse.json(
        createErrorResponse('Session expired. Please login again.', null, 401),
        { status: 401 }
      );
    }

    // Generate new token pair (token rotation)
    const tokens = generateTokenPair(user);
    await User.findByIdAndUpdate(user._id, {
      refreshToken: tokens.refreshToken,
    });

    // Set new cookies
    setAuthCookies(cookieStore, tokens.accessToken, tokens.refreshToken);

    return NextResponse.json(
      createSuccessResponse(
        {
          user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
          },
        },
        'Token refreshed'
      ),
      { status: 200 }
    );
  } catch (error) {
    console.error('[POST /api/auth/verify]', error);
    return NextResponse.json(
      createErrorResponse('Token refresh failed'),
      { status: 500 }
    );
  }
}