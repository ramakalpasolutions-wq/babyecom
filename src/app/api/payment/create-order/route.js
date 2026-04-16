// src/app/api/payment/create-order/route.js
// Create Razorpay payment order

import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { verifyToken } from '@/lib/auth';
import { createRazorpayOrder, validatePaymentAmount } from '@/lib/payment';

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
 * POST /api/payment/create-order
 * Create a Razorpay order for payment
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
    const { amount, currency = 'INR', receipt, notes } = body;

    // Validate amount
    if (!amount || amount <= 0) {
      return NextResponse.json(
        { success: false, message: 'Valid amount is required' },
        { status: 400 }
      );
    }

    // Validate against minimum and maximum amounts
    const amountValidation = validatePaymentAmount(amount);
    if (!amountValidation.isValid) {
      return NextResponse.json(
        { success: false, message: amountValidation.message },
        { status: 400 }
      );
    }

    const db = await connectDB();
    const cartsCollection = db.collection('carts');

    // Verify amount matches cart total
    const cart = await cartsCollection.findOne({ userId: user.userId });

    if (!cart || !cart.items || cart.items.length === 0) {
      return NextResponse.json(
        { success: false, message: 'Cart is empty' },
        { status: 400 }
      );
    }

    // Calculate expected total
    const cartSubtotal = cart.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const shippingCharges = cartSubtotal >= 499 ? 0 : 49;
    const couponDiscount = cart.couponDiscount || 0;
    const taxAmount = Math.round(cartSubtotal * 0.05);
    const expectedTotal = cartSubtotal - couponDiscount + shippingCharges + taxAmount;

    // Allow small floating point differences (±1 rupee)
    if (Math.abs(amount - expectedTotal) > 1) {
      return NextResponse.json(
        {
          success: false,
          message: 'Amount mismatch. Please refresh your cart.',
          data: {
            providedAmount: amount,
            expectedAmount: expectedTotal
          }
        },
        { status: 400 }
      );
    }

    // Generate receipt ID
    const receiptId = receipt || `rcpt_${user.userId}_${Date.now()}`;

    // Create Razorpay order
    const orderNotes = {
      userId: user.userId,
      userEmail: user.email,
      itemCount: cart.items.length,
      ...notes
    };

    const razorpayOrder = await createRazorpayOrder(
      amount,
      currency,
      receiptId,
      orderNotes
    );

    if (!razorpayOrder.success) {
      return NextResponse.json(
        {
          success: false,
          message: razorpayOrder.error || 'Failed to create payment order'
        },
        { status: 500 }
      );
    }

    // Store payment order reference in database
    const paymentsCollection = db.collection('payments');
    await paymentsCollection.insertOne({
      userId: user.userId,
      razorpayOrderId: razorpayOrder.order.id,
      amount: razorpayOrder.order.amount,
      currency: razorpayOrder.order.currency,
      receipt: receiptId,
      status: 'created',
      cartSnapshot: {
        items: cart.items,
        subtotal: cartSubtotal,
        shippingCharges,
        couponDiscount,
        taxAmount,
        total: expectedTotal
      },
      createdAt: new Date(),
      updatedAt: new Date()
    });

    return NextResponse.json({
      success: true,
      message: 'Payment order created',
      data: {
        orderId: razorpayOrder.order.id,
        amount: razorpayOrder.order.amount, // Amount in paise
        amountInRupees: razorpayOrder.order.amount / 100,
        currency: razorpayOrder.order.currency,
        receipt: receiptId,
        keyId: process.env.RAZORPAY_KEY_ID, // Public key for frontend
        prefill: {
          name: user.name || '',
          email: user.email,
          contact: user.phone || ''
        },
        theme: {
          color: '#FF6B9D' // BabyBliss primary color
        },
        notes: {
          brand: 'BabyBliss',
          userId: user.userId
        }
      }
    });
  } catch (error) {
    console.error('Create payment order error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to create payment order' },
      { status: 500 }
    );
  }
}