// src/app/api/auth/logout/route.js
import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import connectDB from '@/lib/db';
import {
  getUserFromRequest,
  clearAuthCookies,
} from '@/lib/auth';
import { createSuccessResponse, createErrorResponse } from '@/lib/validators';
import { cookies } from 'next/headers';

const User = mongoose.models.User ||
  mongoose.model('User', new mongoose.Schema({
    refreshToken: { type: String, select: false },
  }, { strict: false }));

export async function POST(request) {
  try {
    // 1. Get user from token (optional — still clear cookies even if invalid)
    const { user } = getUserFromRequest(request);

    // 2. Clear refresh token from database
    if (user?.userId) {
      try {
        await connectDB();
        await User.findByIdAndUpdate(user.userId, {
          $unset: { refreshToken: 1 },
        });
      } catch (dbError) {
        // Don't fail logout if DB update fails
        console.warn('[logout] Could not clear refresh token:', dbError.message);
      }
    }

    // 3. Clear auth cookies
    const cookieStore = await cookies();
    clearAuthCookies(cookieStore);

    return NextResponse.json(
      createSuccessResponse(null, 'Logged out successfully'),
      { status: 200 }
    );
  } catch (error) {
    console.error('[POST /api/auth/logout]', error);

    // Still clear cookies on error
    try {
      const cookieStore = await cookies();
      clearAuthCookies(cookieStore);
    } catch {}

    return NextResponse.json(
      createErrorResponse('Logout failed'),
      { status: 500 }
    );
  }
}