// src/app/api/orders/route.js
// Order management - list user orders, create new order

import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { verifyToken } from '@/lib/auth';
import { validateAddress } from '@/lib/validators';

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

// Generate unique order ID
function generateOrderId() {
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `BB-${timestamp}-${random}`;
}

/**
 * GET /api/orders
 * Get all orders for authenticated user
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
    const page = parseInt(searchParams.get('page')) || 1;
    const limit = parseInt(searchParams.get('limit')) || 10;
    const status = searchParams.get('status'); // pending, confirmed, shipped, delivered, cancelled
    const sortBy = searchParams.get('sort') || 'createdAt';
    const sortOrder = searchParams.get('order') === 'asc' ? 1 : -1;

    const skip = (page - 1) * limit;

    const db = await connectDB();
    const ordersCollection = db.collection('orders');

    // Build filter
    const filter = { userId: user.userId };
    if (status) {
      filter.status = status;
    }

    // Build sort
    const sort = { [sortBy]: sortOrder };

    // Get orders with pagination
    const [orders, totalOrders] = await Promise.all([
      ordersCollection
        .find(filter)
        .sort(sort)
        .skip(skip)
        .limit(limit)
        .toArray(),
      ordersCollection.countDocuments(filter)
    ]);

    const totalPages = Math.ceil(totalOrders / limit);

    return NextResponse.json({
      success: true,
      data: {
        orders,
        pagination: {
          currentPage: page,
          totalPages,
          totalOrders,
          limit,
          hasNextPage: page < totalPages,
          hasPrevPage: page > 1
        }
      }
    });
  } catch (error) {
    console.error('Get orders error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch orders' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/orders
 * Create a new order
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
      shippingAddress,
      billingAddress,
      paymentMethod,
      paymentId,
      couponCode,
      notes
    } = body;

    // Validate shipping address
    if (!shippingAddress) {
      return NextResponse.json(
        { success: false, message: 'Shipping address is required' },
        { status: 400 }
      );
    }

    const addressValidation = validateAddress(shippingAddress);
    if (!addressValidation.isValid) {
      return NextResponse.json(
        { success: false, message: 'Invalid shipping address', errors: addressValidation.errors },
        { status: 400 }
      );
    }

    // Validate payment method
    const validPaymentMethods = ['cod', 'razorpay', 'upi', 'card', 'netbanking', 'wallet'];
    if (!paymentMethod || !validPaymentMethods.includes(paymentMethod)) {
      return NextResponse.json(
        { success: false, message: 'Invalid payment method' },
        { status: 400 }
      );
    }

    const db = await connectDB();
    const cartsCollection = db.collection('carts');
    const ordersCollection = db.collection('orders');
    const productsCollection = db.collection('products');
    const couponsCollection = db.collection('coupons');

    // Get user's cart
    const cart = await cartsCollection.findOne({ userId: user.userId });
    if (!cart || !cart.items || cart.items.length === 0) {
      return NextResponse.json(
        { success: false, message: 'Cart is empty' },
        { status: 400 }
      );
    }

    // Verify product availability and prices
    const orderItems = [];
    let subtotal = 0;
    const stockErrors = [];

    for (const item of cart.items) {
      const product = await productsCollection.findOne({
        $or: [
          { slug: item.productSlug },
          { _id: item.productId }
        ]
      });

      if (!product) {
        stockErrors.push(`Product "${item.name}" is no longer available`);
        continue;
      }

      const availableStock = product.stock || product.inventory || 0;
      if (item.quantity > availableStock && availableStock > 0) {
        stockErrors.push(`Only ${availableStock} units of "${item.name}" available`);
        continue;
      }

      const itemPrice = product.salePrice || product.price || item.price;
      const itemSubtotal = itemPrice * item.quantity;

      orderItems.push({
        productId: product._id?.toString() || item.productId,
        productSlug: product.slug || item.productSlug,
        name: product.name || item.name,
        image: item.image || product.images?.[0] || '',
        price: itemPrice,
        originalPrice: product.price || item.originalPrice,
        quantity: item.quantity,
        size: item.size || null,
        color: item.color || null,
        subtotal: itemSubtotal
      });

      subtotal += itemSubtotal;
    }

    if (stockErrors.length > 0) {
      return NextResponse.json(
        { success: false, message: 'Some items have stock issues', errors: stockErrors },
        { status: 400 }
      );
    }

    if (orderItems.length === 0) {
      return NextResponse.json(
        { success: false, message: 'No valid items in cart' },
        { status: 400 }
      );
    }

    // Calculate discounts
    let discount = 0;
    let couponDiscount = 0;
    let appliedCoupon = null;

    // Apply coupon if provided
    if (couponCode) {
      const coupon = await couponsCollection.findOne({
        code: couponCode.toUpperCase(),
        isActive: true,
        validFrom: { $lte: new Date() },
        validUntil: { $gte: new Date() }
      });

      if (coupon) {
        if (coupon.minOrderAmount && subtotal < coupon.minOrderAmount) {
          // Coupon minimum not met, skip but don't error
        } else if (coupon.usageLimit && coupon.usedCount >= coupon.usageLimit) {
          // Coupon usage limit reached
        } else {
          if (coupon.discountType === 'percentage') {
            couponDiscount = Math.round((subtotal * coupon.discountValue) / 100);
            if (coupon.maxDiscount) {
              couponDiscount = Math.min(couponDiscount, coupon.maxDiscount);
            }
          } else {
            couponDiscount = coupon.discountValue;
          }

          appliedCoupon = {
            code: coupon.code,
            discountType: coupon.discountType,
            discountValue: coupon.discountValue,
            discountAmount: couponDiscount
          };

          // Increment coupon usage
          await couponsCollection.updateOne(
            { _id: coupon._id },
            { $inc: { usedCount: 1 } }
          );
        }
      }
    }

    // Calculate product discounts (original price - sale price)
    const productDiscount = orderItems.reduce((sum, item) => {
      if (item.originalPrice && item.originalPrice > item.price) {
        return sum + ((item.originalPrice - item.price) * item.quantity);
      }
      return sum;
    }, 0);

    discount = productDiscount + couponDiscount;

    // Calculate shipping
    const shippingCharges = subtotal >= 499 ? 0 : 49;

    // Calculate tax (estimated 5% GST)
    const taxRate = 0.05;
    const taxAmount = Math.round(subtotal * taxRate);

    // Calculate total
    const total = subtotal - couponDiscount + shippingCharges + taxAmount;

    // Create order document
    const order = {
      orderId: generateOrderId(),
      userId: user.userId,
      userEmail: user.email,
      items: orderItems,
      itemCount: orderItems.reduce((sum, item) => sum + item.quantity, 0),

      // Pricing
      subtotal,
      productDiscount,
      couponDiscount,
      totalDiscount: discount,
      shippingCharges,
      taxAmount,
      taxRate,
      total,

      // Coupon
      appliedCoupon,

      // Addresses
      shippingAddress: {
        fullName: shippingAddress.fullName,
        phone: shippingAddress.phone,
        addressLine1: shippingAddress.addressLine1,
        addressLine2: shippingAddress.addressLine2 || '',
        city: shippingAddress.city,
        state: shippingAddress.state,
        pincode: shippingAddress.pincode,
        country: shippingAddress.country || 'India',
        type: shippingAddress.type || 'home'
      },
      billingAddress: billingAddress || shippingAddress,

      // Payment
      paymentMethod,
      paymentStatus: paymentMethod === 'cod' ? 'pending' : 'paid',
      paymentId: paymentId || null,
      paymentDetails: paymentMethod === 'cod'
        ? { method: 'Cash on Delivery' }
        : { method: paymentMethod, transactionId: paymentId },

      // Order status
      status: 'confirmed',
      statusHistory: [
        {
          status: 'placed',
          timestamp: new Date(),
          message: 'Order placed successfully'
        },
        {
          status: 'confirmed',
          timestamp: new Date(),
          message: paymentMethod === 'cod'
            ? 'Order confirmed (Cash on Delivery)'
            : 'Order confirmed and payment received'
        }
      ],

      // Delivery
      estimatedDelivery: new Date(Date.now() + 5 * 24 * 60 * 60 * 1000), // 5 days
      trackingNumber: null,
      deliveryPartner: null,

      // Notes
      notes: notes || '',

      // Timestamps
      createdAt: new Date(),
      updatedAt: new Date()
    };

    // Insert order
    const result = await ordersCollection.insertOne(order);

    // Update product stock
    for (const item of orderItems) {
      await productsCollection.updateOne(
        {
          $or: [
            { slug: item.productSlug },
            { _id: item.productId }
          ]
        },
        {
          $inc: { stock: -item.quantity, soldCount: item.quantity }
        }
      );
    }

    // Clear user's cart
    await cartsCollection.updateOne(
      { userId: user.userId },
      {
        $set: {
          items: [],
          subtotal: 0,
          totalDiscount: 0,
          totalItems: 0,
          estimatedTotal: 0,
          coupon: null,
          updatedAt: new Date()
        }
      }
    );

    return NextResponse.json(
      {
        success: true,
        message: 'Order placed successfully!',
        data: {
          order: {
            ...order,
            _id: result.insertedId
          }
        }
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Create order error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to create order' },
      { status: 500 }
    );
  }
}