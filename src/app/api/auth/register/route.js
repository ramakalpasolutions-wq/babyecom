// src/app/api/auth/register/route.js
import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import { hashPassword, generateTokenPair, setAuthCookies } from '@/lib/auth';
import { validateRegistration, createErrorResponse, createSuccessResponse } from '@/lib/validators';
import { cookies } from 'next/headers';

// ===== USER MODEL =====
// Inline to avoid separate model file dependency for this route
import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema(
  {
    name:         { type: String, required: true, trim: true, maxlength: 100 },
    email:        { type: String, required: true, unique: true, lowercase: true, trim: true },
    password:     { type: String, required: true, select: false },
    phone:        { type: String, default: null },
    role:         { type: String, enum: ['customer', 'admin'], default: 'customer' },
    avatar:       { type: String, default: null },
    isVerified:   { type: Boolean, default: false },
    isActive:     { type: Boolean, default: true },
    wishlist:     [{ type: mongoose.Schema.Types.ObjectId, ref: 'Product' }],
    addresses:    [{ type: mongoose.Schema.Types.Mixed }],
    refreshToken: { type: String, select: false },
  },
  { timestamps: true }
);

const User = mongoose.models.User || mongoose.model('User', UserSchema);

// ===== ROUTE HANDLER =====
export async function POST(request) {
  try {
    // 1. Parse request body
    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        createErrorResponse('Invalid JSON in request body'),
        { status: 400 }
      );
    }

    // 2. Validate input
    const { errors, isValid } = validateRegistration(body);
    if (!isValid) {
      return NextResponse.json(
        createErrorResponse('Validation failed', errors),
        { status: 422 }
      );
    }

    // 3. Connect to database
    await connectDB();

    // 4. Check if email already exists
    const existingUser = await User.findOne({
      email: body.email.toLowerCase().trim()
    }).lean();

    if (existingUser) {
      return NextResponse.json(
        createErrorResponse('An account with this email already exists', {
          email: 'Email address is already registered',
        }),
        { status: 409 }
      );
    }

    // 5. Hash password
    const hashedPassword = await hashPassword(body.password);

    // 6. Create user
    const user = await User.create({
      name: body.name.trim(),
      email: body.email.toLowerCase().trim(),
      password: hashedPassword,
      phone: body.phone?.trim() || null,
    });

    // 7. Generate tokens
    const { accessToken, refreshToken } = generateTokenPair(user);

    // 8. Store refresh token in DB
    await User.findByIdAndUpdate(user._id, { refreshToken });

    // 9. Set cookies
    const cookieStore = await cookies();
    setAuthCookies(cookieStore, accessToken, refreshToken);

    // 10. Return success (never expose password or tokens in body)
    return NextResponse.json(
      createSuccessResponse(
        {
          user: {
            id: user._id,
            name: user.name,
            email: user.email,
            role: user.role,
            isVerified: user.isVerified,
            createdAt: user.createdAt,
          },
        },
        'Account created successfully!'
      ),
      { status: 201 }
    );
  } catch (error) {
    console.error('[POST /api/auth/register]', error);

    // Handle MongoDB duplicate key error
    if (error.code === 11000) {
      return NextResponse.json(
        createErrorResponse('Email already exists', { email: 'This email is taken' }),
        { status: 409 }
      );
    }

    return NextResponse.json(
      createErrorResponse('Registration failed. Please try again.'),
      { status: 500 }
    );
  }
}