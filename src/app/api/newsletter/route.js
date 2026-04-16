// src/app/api/newsletter/route.js
// Newsletter subscription management

import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { validateEmail } from '@/lib/validators';

/**
 * POST /api/newsletter
 * Subscribe to newsletter
 */
export async function POST(request) {
  try {
    const body = await request.json();
    const { email, name, source } = body;

    // Validate email
    if (!email) {
      return NextResponse.json(
        { success: false, message: 'Email is required' },
        { status: 400 }
      );
    }

    const emailValidation = validateEmail(email);
    if (!emailValidation.isValid) {
      return NextResponse.json(
        { success: false, message: 'Please provide a valid email address' },
        { status: 400 }
      );
    }

    const normalizedEmail = email.toLowerCase().trim();

    const db = await connectDB();
    const newsletterCollection = db.collection('newsletter_subscribers');

    // Check if already subscribed
    const existingSubscriber = await newsletterCollection.findOne({
      email: normalizedEmail
    });

    if (existingSubscriber) {
      // If previously unsubscribed, resubscribe
      if (existingSubscriber.status === 'unsubscribed') {
        await newsletterCollection.updateOne(
          { email: normalizedEmail },
          {
            $set: {
              status: 'active',
              resubscribedAt: new Date(),
              updatedAt: new Date()
            }
          }
        );

        return NextResponse.json({
          success: true,
          message: 'Welcome back! You have been resubscribed to our newsletter. 🎉'
        });
      }

      return NextResponse.json(
        { success: false, message: 'This email is already subscribed to our newsletter' },
        { status: 409 }
      );
    }

    // Create new subscriber
    const subscriber = {
      email: normalizedEmail,
      name: name ? name.trim() : null,
      status: 'active',
      source: source || 'website_footer',
      subscribedAt: new Date(),
      createdAt: new Date(),
      updatedAt: new Date(),
      preferences: {
        deals: true,
        newArrivals: true,
        parentingTips: true,
        weeklyDigest: true
      },
      // Generate unsubscribe token
      unsubscribeToken: generateToken(),
      metadata: {
        ip: request.headers.get('x-forwarded-for') || 'unknown',
        userAgent: request.headers.get('user-agent') || 'unknown'
      }
    };

    await newsletterCollection.insertOne(subscriber);

    // In production, you'd send a welcome email here
    // await sendWelcomeEmail(normalizedEmail, name);

    return NextResponse.json(
      {
        success: true,
        message: 'Successfully subscribed! 🎉 Check your inbox for a welcome surprise!'
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Newsletter subscribe error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to subscribe. Please try again.' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/newsletter
 * Unsubscribe from newsletter
 */
export async function DELETE(request) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get('email');
    const token = searchParams.get('token');

    if (!email && !token) {
      return NextResponse.json(
        { success: false, message: 'Email or unsubscribe token is required' },
        { status: 400 }
      );
    }

    const db = await connectDB();
    const newsletterCollection = db.collection('newsletter_subscribers');

    const filter = {};
    if (token) {
      filter.unsubscribeToken = token;
    } else if (email) {
      filter.email = email.toLowerCase().trim();
    }

    const subscriber = await newsletterCollection.findOne(filter);

    if (!subscriber) {
      return NextResponse.json(
        { success: false, message: 'Subscriber not found' },
        { status: 404 }
      );
    }

    if (subscriber.status === 'unsubscribed') {
      return NextResponse.json(
        { success: true, message: 'Already unsubscribed' }
      );
    }

    await newsletterCollection.updateOne(
      { _id: subscriber._id },
      {
        $set: {
          status: 'unsubscribed',
          unsubscribedAt: new Date(),
          updatedAt: new Date()
        }
      }
    );

    return NextResponse.json({
      success: true,
      message: 'Successfully unsubscribed. We\'re sorry to see you go! 😢'
    });
  } catch (error) {
    console.error('Newsletter unsubscribe error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to unsubscribe' },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/newsletter
 * Update newsletter preferences
 */
export async function PUT(request) {
  try {
    const body = await request.json();
    const { email, preferences } = body;

    if (!email) {
      return NextResponse.json(
        { success: false, message: 'Email is required' },
        { status: 400 }
      );
    }

    const db = await connectDB();
    const newsletterCollection = db.collection('newsletter_subscribers');

    const subscriber = await newsletterCollection.findOne({
      email: email.toLowerCase().trim()
    });

    if (!subscriber) {
      return NextResponse.json(
        { success: false, message: 'Subscriber not found' },
        { status: 404 }
      );
    }

    const updatedPreferences = {
      deals: preferences?.deals ?? subscriber.preferences?.deals ?? true,
      newArrivals: preferences?.newArrivals ?? subscriber.preferences?.newArrivals ?? true,
      parentingTips: preferences?.parentingTips ?? subscriber.preferences?.parentingTips ?? true,
      weeklyDigest: preferences?.weeklyDigest ?? subscriber.preferences?.weeklyDigest ?? true
    };

    await newsletterCollection.updateOne(
      { _id: subscriber._id },
      {
        $set: {
          preferences: updatedPreferences,
          updatedAt: new Date()
        }
      }
    );

    return NextResponse.json({
      success: true,
      message: 'Preferences updated successfully',
      data: { preferences: updatedPreferences }
    });
  } catch (error) {
    console.error('Update preferences error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to update preferences' },
      { status: 500 }
    );
  }
}

/**
 * Generate a random token for unsubscribe links
 */
function generateToken() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let token = '';
  for (let i = 0; i < 32; i++) {
    token += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return token;
}