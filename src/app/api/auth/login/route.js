// src/app/api/auth/login/route.js
import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import connectDB from '@/lib/db';
import {
  comparePassword,
  generateTokenPair,
  setAuthCookies,
} from '@/lib/auth';
import {
  validateLogin,
  createErrorResponse,
  createSuccessResponse,
} from '@/lib/validators';
import { cookies } from 'next/headers';

const UserSchema = new mongoose.Schema(
  {
    name:         { type: String },
    email:        { type: String, lowercase: true },
    password:     { type: String, select: false },
    phone:        { type: String },
    role:         { type: String, default: 'customer' },
    avatar:       { type: String },
    isVerified:   { type: Boolean },
    isActive:     { type: Boolean, default: true },
    refreshToken: { type: String, select: false },
    lastLogin:    { type: Date },
  },
  { timestamps: true }
);

const User = mongoose.models.User || mongoose.model('User', UserSchema);

export async function POST(request) {
  try {
    // 1. Parse body
    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        createErrorResponse('Invalid request body'),
        { status: 400 }
      );
    }

    // 2. Validate
    const { errors, isValid } = validateLogin(body);
    if (!isValid) {
      return NextResponse.json(
        createErrorResponse('Validation failed', errors),
        { status: 422 }
      );
    }

    // 3. Connect DB
    await connectDB();

    // 4. Find user (include password for comparison)
    const user = await User.findOne({
      email: body.email.toLowerCase().trim(),
    }).select('+password +refreshToken');

    // Use generic error to prevent email enumeration attacks
    const authError = createErrorResponse(
      'Invalid email or password',
      null,
      401
    );

    if (!user) {
      return NextResponse.json(authError, { status: 401 });
    }

    // 5. Check if account is active
    if (!user.isActive) {
      return NextResponse.json(
        createErrorResponse('Your account has been suspended. Contact support.'),
        { status: 403 }
      );
    }

    // 6. Verify password
    const isPasswordValid = await comparePassword(body.password, user.password);
    if (!isPasswordValid) {
      return NextResponse.json(authError, { status: 401 });
    }

    // 7. Generate new tokens
    const { accessToken, refreshToken } = generateTokenPair(user);

    // 8. Update refresh token and last login
    await User.findByIdAndUpdate(user._id, {
      refreshToken,
      lastLogin: new Date(),
    });

    // 9. Set cookies
    const cookieStore = await cookies();
    setAuthCookies(cookieStore, accessToken, refreshToken);

    // 10. Respond
    return NextResponse.json(
      createSuccessResponse(
        {
          user: {
            id: user._id,
            name: user.name,
            email: user.email,
            phone: user.phone,
            role: user.role,
            avatar: user.avatar,
            isVerified: user.isVerified,
          },
        },
        'Login successful!'
      ),
      { status: 200 }
    );
  } catch (error) {
    console.error('[POST /api/auth/login]', error);
    return NextResponse.json(
      createErrorResponse('Login failed. Please try again.'),
      { status: 500 }
    );
  }
}