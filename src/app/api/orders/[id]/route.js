// src/app/api/orders/[id]/route.js
// Single order operations - get details, update status, cancel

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
 * GET /api/orders/[id]
 * Get single order details
 */
export async function GET(request, { params }) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) {
      return NextResponse.json(
        { success: false, message: 'Authentication required' },
        { status: 401 }
      );
    }

    const { id } = params;

    const db = await connectDB();
    const ordersCollection = db.collection('orders');

    // Find order by orderId or MongoDB _id
    const order = await ordersCollection.findOne({
      $or: [
        { orderId: id },
        { _id: id }
      ],
      userId: user.userId
    });

    if (!order) {
      return NextResponse.json(
        { success: false, message: 'Order not found' },
        { status: 404 }
      );
    }

    // Calculate delivery progress
    const statusSteps = ['placed', 'confirmed', 'processing', 'shipped', 'out_for_delivery', 'delivered'];
    const currentStepIndex = statusSteps.indexOf(order.status);
    const deliveryProgress = order.status === 'cancelled'
      ? 0
      : Math.round(((currentStepIndex + 1) / statusSteps.length) * 100);

    // Calculate time since order
    const orderDate = new Date(order.createdAt);
    const now = new Date();
    const daysSinceOrder = Math.floor((now - orderDate) / (1000 * 60 * 60 * 24));

    // Check if order is cancellable (within 24 hours and not shipped)
    const isCancellable = daysSinceOrder < 1 &&
      !['shipped', 'out_for_delivery', 'delivered', 'cancelled'].includes(order.status);

    // Check if order is returnable (within 7 days of delivery)
    const isReturnable = order.status === 'delivered' &&
      order.deliveredAt &&
      (now - new Date(order.deliveredAt)) < 7 * 24 * 60 * 60 * 1000;

    return NextResponse.json({
      success: true,
      data: {
        order: {
          ...order,
          deliveryProgress,
          isCancellable,
          isReturnable,
          daysSinceOrder
        }
      }
    });
  } catch (error) {
    console.error('Get order error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch order details' },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/orders/[id]
 * Update order (cancel, return request)
 */
export async function PUT(request, { params }) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) {
      return NextResponse.json(
        { success: false, message: 'Authentication required' },
        { status: 401 }
      );
    }

    const { id } = params;
    const body = await request.json();
    const { action, reason } = body;

    const db = await connectDB();
    const ordersCollection = db.collection('orders');
    const productsCollection = db.collection('products');

    // Find the order
    const order = await ordersCollection.findOne({
      $or: [
        { orderId: id },
        { _id: id }
      ],
      userId: user.userId
    });

    if (!order) {
      return NextResponse.json(
        { success: false, message: 'Order not found' },
        { status: 404 }
      );
    }

    // Handle different actions
    switch (action) {
      case 'cancel': {
        // Check if order can be cancelled
        const nonCancellable = ['shipped', 'out_for_delivery', 'delivered', 'cancelled'];
        if (nonCancellable.includes(order.status)) {
          return NextResponse.json(
            { success: false, message: `Order cannot be cancelled. Current status: ${order.status}` },
            { status: 400 }
          );
        }

        // Update order status
        await ordersCollection.updateOne(
          { orderId: order.orderId },
          {
            $set: {
              status: 'cancelled',
              cancellationReason: reason || 'Cancelled by customer',
              cancelledAt: new Date(),
              updatedAt: new Date()
            },
            $push: {
              statusHistory: {
                status: 'cancelled',
                timestamp: new Date(),
                message: `Order cancelled by customer. Reason: ${reason || 'Not specified'}`
              }
            }
          }
        );

        // Restore product stock
        for (const item of order.items) {
          await productsCollection.updateOne(
            {
              $or: [
                { slug: item.productSlug },
                { _id: item.productId }
              ]
            },
            {
              $inc: { stock: item.quantity, soldCount: -item.quantity }
            }
          );
        }

        // If payment was made, initiate refund
        let refundStatus = null;
        if (order.paymentStatus === 'paid' && order.paymentMethod !== 'cod') {
          refundStatus = 'initiated';
          await ordersCollection.updateOne(
            { orderId: order.orderId },
            {
              $set: {
                refundStatus: 'initiated',
                refundAmount: order.total,
                refundInitiatedAt: new Date()
              }
            }
          );
        }

        return NextResponse.json({
          success: true,
          message: 'Order cancelled successfully',
          data: {
            orderId: order.orderId,
            status: 'cancelled',
            refundStatus
          }
        });
      }

      case 'return': {
        if (order.status !== 'delivered') {
          return NextResponse.json(
            { success: false, message: 'Only delivered orders can be returned' },
            { status: 400 }
          );
        }

        // Check return window (7 days)
        if (order.deliveredAt) {
          const daysSinceDelivery = Math.floor(
            (Date.now() - new Date(order.deliveredAt).getTime()) / (1000 * 60 * 60 * 24)
          );
          if (daysSinceDelivery > 7) {
            return NextResponse.json(
              { success: false, message: 'Return window has expired (7 days from delivery)' },
              { status: 400 }
            );
          }
        }

        await ordersCollection.updateOne(
          { orderId: order.orderId },
          {
            $set: {
              status: 'return_requested',
              returnReason: reason || 'Not satisfied with product',
              returnRequestedAt: new Date(),
              updatedAt: new Date()
            },
            $push: {
              statusHistory: {
                status: 'return_requested',
                timestamp: new Date(),
                message: `Return requested. Reason: ${reason || 'Not specified'}`
              }
            }
          }
        );

        return NextResponse.json({
          success: true,
          message: 'Return request submitted successfully',
          data: {
            orderId: order.orderId,
            status: 'return_requested'
          }
        });
      }

      default:
        return NextResponse.json(
          { success: false, message: 'Invalid action. Use "cancel" or "return"' },
          { status: 400 }
        );
    }
  } catch (error) {
    console.error('Update order error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to update order' },
      { status: 500 }
    );
  }
}