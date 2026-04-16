// src/app/api/coupons/validate/route.js
// Validate and apply coupon codes

import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { verifyToken } from '@/lib/auth';

// Helper to get user from request
async function getUserFromRequest(request) {
  const authHeader = request.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  const token = authHeader.split(' ')[1];
  try {
    return verifyToken(token);
  } catch {
    return null;
  }
}

/**
 * POST /api/coupons/validate
 * Validate a coupon code and calculate discount
 */
export async function POST(request) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) {
      return NextResponse.json(
        { success: false, message: 'Authentication required' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const { code, cartTotal, cartItems } = body;

    if (!code) {
      return NextResponse.json(
        { success: false, message: 'Coupon code is required' },
        { status: 400 }
      );
    }

    if (!cartTotal || cartTotal <= 0) {
      return NextResponse.json(
        { success: false, message: 'Cart total is required' },
        { status: 400 }
      );
    }

    const db = await connectDB();
    const couponsCollection = db.collection('coupons');
    const ordersCollection = db.collection('orders');

    // Find coupon
    const coupon = await couponsCollection.findOne({
      code: code.toUpperCase().trim()
    });

    if (!coupon) {
      return NextResponse.json(
        { success: false, message: 'Invalid coupon code' },
        { status: 404 }
      );
    }

    // Check if coupon is active
    if (!coupon.isActive) {
      return NextResponse.json(
        { success: false, message: 'This coupon is no longer active' },
        { status: 400 }
      );
    }

    // Check validity dates
    const now = new Date();
    if (coupon.validFrom && new Date(coupon.validFrom) > now) {
      return NextResponse.json(
        { success: false, message: 'This coupon is not yet valid' },
        { status: 400 }
      );
    }

    if (coupon.validUntil && new Date(coupon.validUntil) < now) {
      return NextResponse.json(
        { success: false, message: 'This coupon has expired' },
        { status: 400 }
      );
    }

    // Check overall usage limit
    if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
      return NextResponse.json(
        { success: false, message: 'This coupon has reached its usage limit' },
        { status: 400 }
      );
    }

    // Check per-user usage limit
    if (coupon.perUserLimit) {
      const userUsageCount = await ordersCollection.countDocuments({
        userId: user.userId,
        'appliedCoupon.code': coupon.code,
        status: { $nin: ['cancelled'] }
      });

      if (userUsageCount >= coupon.perUserLimit) {
        return NextResponse.json(
          { success: false, message: 'You have already used this coupon the maximum number of times' },
          { status: 400 }
        );
      }
    }

    // Check minimum order amount
    if (coupon.minOrderAmount && cartTotal < coupon.minOrderAmount) {
      return NextResponse.json(
        {
          success: false,
          message: `Minimum order amount of ₹${coupon.minOrderAmount} required for this coupon`,
          data: {
            minOrderAmount: coupon.minOrderAmount,
            currentTotal: cartTotal,
            shortBy: coupon.minOrderAmount - cartTotal
          }
        },
        { status: 400 }
      );
    }

    // Check category restrictions
    if (coupon.applicableCategories && coupon.applicableCategories.length > 0 && cartItems) {
      const hasApplicableItem = cartItems.some(
        (item) => coupon.applicableCategories.includes(item.category)
      );
      if (!hasApplicableItem) {
        return NextResponse.json(
          {
            success: false,
            message: `This coupon is only valid for: ${coupon.applicableCategories.join(', ')}`
          },
          { status: 400 }
        );
      }
    }

    // Check first-order-only restriction
    if (coupon.firstOrderOnly) {
      const orderCount = await ordersCollection.countDocuments({
        userId: user.userId,
        status: { $nin: ['cancelled'] }
      });
      if (orderCount > 0) {
        return NextResponse.json(
          { success: false, message: 'This coupon is only valid for first-time orders' },
          { status: 400 }
        );
      }
    }

    // Calculate discount
    let discountAmount = 0;

    if (coupon.discountType === 'percentage') {
      discountAmount = Math.round((cartTotal * coupon.discountValue) / 100);

      // Apply max discount cap
      if (coupon.maxDiscount) {
        discountAmount = Math.min(discountAmount, coupon.maxDiscount);
      }
    } else if (coupon.discountType === 'fixed') {
      discountAmount = coupon.discountValue;

      // Don't exceed cart total
      discountAmount = Math.min(discountAmount, cartTotal);
    } else if (coupon.discountType === 'free_shipping') {
      discountAmount = 0; // Shipping discount handled separately
    }

    // Calculate new total
    const newTotal = Math.max(0, cartTotal - discountAmount);

    return NextResponse.json({
      success: true,
      message: 'Coupon applied successfully!',
      data: {
        coupon: {
          code: coupon.code,
          description: coupon.description,
          discountType: coupon.discountType,
          discountValue: coupon.discountValue,
          maxDiscount: coupon.maxDiscount || null,
          minOrderAmount: coupon.minOrderAmount || 0,
          freeShipping: coupon.discountType === 'free_shipping' || coupon.freeShipping || false
        },
        discount: {
          amount: discountAmount,
          percentage: coupon.discountType === 'percentage' ? coupon.discountValue : null,
          description: coupon.discountType === 'percentage'
            ? `${coupon.discountValue}% off${coupon.maxDiscount ? ` (up to ₹${coupon.maxDiscount})` : ''}`
            : `₹${discountAmount} off`
        },
        cartTotal,
        newTotal,
        savings: discountAmount
      }
    });
  } catch (error) {
    console.error('Validate coupon error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to validate coupon' },
      { status: 500 }
    );
  }
}

/**
 * GET /api/coupons/validate
 * Get available coupons for user
 */
export async function GET(request) {
  try {
    const user = await getUserFromRequest(request);

    const db = await connectDB();
    const couponsCollection = db.collection('coupons');

    const now = new Date();

    // Get active, public coupons
    const coupons = await couponsCollection
      .find({
        isActive: true,
        isPublic: true,
        validFrom: { $lte: now },
        validUntil: { $gte: now },
        $or: [
          { usageLimit: null },
          { $expr: { $lt: ['$usedCount', '$usageLimit'] } }
        ]
      })
      .project({
        code: 1,
        description: 1,
        discountType: 1,
        discountValue: 1,
        maxDiscount: 1,
        minOrderAmount: 1,
        validUntil: 1,
        applicableCategories: 1,
        firstOrderOnly: 1,
        freeShipping: 1
      })
      .sort({ discountValue: -1 })
      .limit(10)
      .toArray();

    // Format coupons for display
    const formattedCoupons = coupons.map((coupon) => ({
      code: coupon.code,
      description: coupon.description,
      discount: coupon.discountType === 'percentage'
        ? `${coupon.discountValue}% OFF`
        : `₹${coupon.discountValue} OFF`,
      maxDiscount: coupon.maxDiscount
        ? `Up to ₹${coupon.maxDiscount}`
        : null,
      minOrder: coupon.minOrderAmount
        ? `Min. order ₹${coupon.minOrderAmount}`
        : 'No minimum',
      validUntil: coupon.validUntil,
      categories: coupon.applicableCategories || [],
      firstOrderOnly: coupon.firstOrderOnly || false,
      freeShipping: coupon.freeShipping || coupon.discountType === 'free_shipping'
    }));

    return NextResponse.json({
      success: true,
      data: {
        coupons: formattedCoupons
      }
    });
  } catch (error) {
    console.error('Get coupons error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch coupons' },
      { status: 500 }
    );
  }
}