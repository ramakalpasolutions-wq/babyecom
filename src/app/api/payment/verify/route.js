// src/app/api/payment/verify/route.js
// Verify Razorpay payment signature

import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { verifyToken } from '@/lib/auth';
import { verifyPaymentSignature, getPaymentDetails } from '@/lib/payment';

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
 * POST /api/payment/verify
 * Verify Razorpay payment after successful checkout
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
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    } = body;

    // Validate required fields
    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return NextResponse.json(
        { success: false, message: 'Missing payment verification details' },
        { status: 400 }
      );
    }

    const db = await connectDB();
    const paymentsCollection = db.collection('payments');

    // Find the payment record
    const paymentRecord = await paymentsCollection.findOne({
      razorpayOrderId: razorpay_order_id,
      userId: user.userId
    });

    if (!paymentRecord) {
      return NextResponse.json(
        { success: false, message: 'Payment order not found' },
        { status: 404 }
      );
    }

    // Check if payment was already verified
    if (paymentRecord.status === 'verified' || paymentRecord.status === 'captured') {
      return NextResponse.json(
        {
          success: true,
          message: 'Payment already verified',
          data: {
            paymentId: razorpay_payment_id,
            orderId: razorpay_order_id,
            status: paymentRecord.status
          }
        }
      );
    }

    // Verify the payment signature
    const verification = verifyPaymentSignature(
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature
    );

    if (!verification.isValid) {
      // Mark payment as failed
      await paymentsCollection.updateOne(
        { razorpayOrderId: razorpay_order_id },
        {
          $set: {
            status: 'failed',
            failureReason: 'Signature verification failed',
            razorpayPaymentId: razorpay_payment_id,
            updatedAt: new Date()
          }
        }
      );

      return NextResponse.json(
        { success: false, message: 'Payment verification failed. Signature mismatch.' },
        { status: 400 }
      );
    }

    // Fetch payment details from Razorpay
    let paymentDetails = null;
    try {
      paymentDetails = await getPaymentDetails(razorpay_payment_id);
    } catch (err) {
      console.warn('Could not fetch payment details from Razorpay:', err.message);
    }

    // Update payment record
    await paymentsCollection.updateOne(
      { razorpayOrderId: razorpay_order_id },
      {
        $set: {
          status: 'verified',
          razorpayPaymentId: razorpay_payment_id,
          razorpaySignature: razorpay_signature,
          paymentDetails: paymentDetails || null,
          paymentMethod: paymentDetails?.method || 'online',
          verifiedAt: new Date(),
          updatedAt: new Date()
        }
      }
    );

    return NextResponse.json({
      success: true,
      message: 'Payment verified successfully!',
      data: {
        paymentId: razorpay_payment_id,
        orderId: razorpay_order_id,
        amount: paymentRecord.amount,
        amountInRupees: paymentRecord.amount / 100,
        currency: paymentRecord.currency || 'INR',
        status: 'verified',
        method: paymentDetails?.method || 'online'
      }
    });
  } catch (error) {
    console.error('Verify payment error:', error);
    return NextResponse.json(
      { success: false, message: 'Payment verification failed' },
      { status: 500 }
    );
  }
}

/**
 * GET /api/payment/verify
 * Check payment status
 */
export async function GET(request) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) {
      return NextResponse.json(
        { success: false, message: 'Authentication required' },
        { status: 401 }
      );
    }

    const { searchParams } = new URL(request.url);
    const orderId = searchParams.get('orderId');
    const paymentId = searchParams.get('paymentId');

    if (!orderId && !paymentId) {
      return NextResponse.json(
        { success: false, message: 'Order ID or Payment ID is required' },
        { status: 400 }
      );
    }

    const db = await connectDB();
    const paymentsCollection = db.collection('payments');

    const filter = { userId: user.userId };
    if (orderId) filter.razorpayOrderId = orderId;
    if (paymentId) filter.razorpayPaymentId = paymentId;

    const payment = await paymentsCollection.findOne(filter);

    if (!payment) {
      return NextResponse.json(
        { success: false, message: 'Payment record not found' },
        { status: 404 }
      );
    }

    return NextResponse.json({
      success: true,
      data: {
        orderId: payment.razorpayOrderId,
        paymentId: payment.razorpayPaymentId,
        amount: payment.amount,
        amountInRupees: payment.amount / 100,
        currency: payment.currency || 'INR',
        status: payment.status,
        method: payment.paymentMethod || null,
        verifiedAt: payment.verifiedAt || null,
        createdAt: payment.createdAt
      }
    });
  } catch (error) {
    console.error('Check payment status error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to check payment status' },
      { status: 500 }
    );
  }
}