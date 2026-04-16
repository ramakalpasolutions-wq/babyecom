// src/app/api/cart/route.js
import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import connectDB from '@/lib/db';
import { requireAuth } from '@/lib/auth';
import { createSuccessResponse, createErrorResponse, validateObjectId } from '@/lib/validators';

// Cart item schema embedded in cart
const CartItemSchema = new mongoose.Schema({
  product:  { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  quantity: { type: Number, required: true, min: 1, max: 10 },
  size:     { type: String, default: null },
  color:    { type: String, default: null },
  price:    { type: Number, required: true }, // Snapshot at add time
}, { timestamps: true });

const CartSchema = new mongoose.Schema({
  user:      { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, unique: true },
  items:     [CartItemSchema],
  coupon:    { type: String, default: null },
  discount:  { type: Number, default: 0 },
  updatedAt: { type: Date, default: Date.now },
}, { timestamps: true });

const Cart = mongoose.models.Cart || mongoose.model('Cart', CartSchema);

const Product =
  mongoose.models.Product ||
  mongoose.model('Product', new mongoose.Schema({}, { strict: false }));

/**
 * GET /api/cart
 * Get current user's cart with populated products
 */
export async function GET(request) {
  try {
    let user;
    try {
      user = requireAuth(request);
    } catch (e) {
      return NextResponse.json(createErrorResponse(e.message), { status: 401 });
    }

    await connectDB();

    const cart = await Cart.findOne({ user: user.userId })
      .populate({
        path: 'items.product',
        select: 'name slug price originalPrice images stock isActive brand',
        match: { isActive: true },
      })
      .lean();

    if (!cart) {
      return NextResponse.json(
        createSuccessResponse({ items: [], subtotal: 0, itemCount: 0 }, 'Cart is empty'),
        { status: 200 }
      );
    }

    // Filter out items where product was deleted/deactivated
    const validItems = cart.items.filter((item) => item.product !== null);

    // Calculate totals
    const subtotal = validItems.reduce(
      (sum, item) => sum + (item.price * item.quantity), 0
    );

    const itemCount = validItems.reduce((sum, item) => sum + item.quantity, 0);

    return NextResponse.json(
      createSuccessResponse(
        {
          _id: cart._id,
          items: validItems,
          subtotal: Math.round(subtotal * 100) / 100,
          itemCount,
          coupon: cart.coupon,
          discount: cart.discount,
        },
        'Cart retrieved'
      ),
      { status: 200 }
    );
  } catch (error) {
    console.error('[GET /api/cart]', error);
    return NextResponse.json(createErrorResponse('Failed to fetch cart'), { status: 500 });
  }
}

/**
 * POST /api/cart
 * Add item to cart (or update quantity if already exists)
 */
export async function POST(request) {
  try {
    let user;
    try {
      user = requireAuth(request);
    } catch (e) {
      return NextResponse.json(createErrorResponse(e.message), { status: 401 });
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(createErrorResponse('Invalid request body'), { status: 400 });
    }

    const { productId, quantity = 1, size, color } = body;

    // Validate
    const idError = validateObjectId(productId);
    if (idError) {
      return NextResponse.json(createErrorResponse(idError), { status: 400 });
    }

    if (quantity < 1 || quantity > 10) {
      return NextResponse.json(
        createErrorResponse('Quantity must be between 1 and 10'),
        { status: 400 }
      );
    }

    await connectDB();

    // Verify product exists and is in stock
    const product = await Product.findOne({
      _id: productId,
      isActive: true,
    }).lean();

    if (!product) {
      return NextResponse.json(
        createErrorResponse('Product not found or unavailable', null, 404),
        { status: 404 }
      );
    }

    if (product.stock < quantity) {
      return NextResponse.json(
        createErrorResponse(
          `Only ${product.stock} item${product.stock !== 1 ? 's' : ''} left in stock`
        ),
        { status: 422 }
      );
    }

    // Find or create cart
    let cart = await Cart.findOne({ user: user.userId });

    if (!cart) {
      cart = new Cart({ user: user.userId, items: [] });
    }

    // Check if same product+size+color already in cart
    const existingItemIdx = cart.items.findIndex(
      (item) =>
        item.product.toString() === productId &&
        item.size === (size || null) &&
        item.color === (color || null)
    );

    if (existingItemIdx >= 0) {
      // Update quantity
      const newQty = cart.items[existingItemIdx].quantity + quantity;
      if (newQty > 10) {
        return NextResponse.json(
          createErrorResponse('Maximum 10 items per product allowed'),
          { status: 422 }
        );
      }
      cart.items[existingItemIdx].quantity = Math.min(newQty, product.stock);
    } else {
      // Add new item
      cart.items.push({
        product: productId,
        quantity,
        size: size || null,
        color: color || null,
        price: product.price, // Snapshot current price
      });
    }

    cart.updatedAt = new Date();
    await cart.save();

    await cart.populate({
      path: 'items.product',
      select: 'name slug price originalPrice images stock brand',
    });

    const itemCount = cart.items.reduce((sum, item) => sum + item.quantity, 0);

    return NextResponse.json(
      createSuccessResponse(
        { items: cart.items, itemCount },
        'Item added to cart'
      ),
      { status: 200 }
    );
  } catch (error) {
    console.error('[POST /api/cart]', error);
    return NextResponse.json(createErrorResponse('Failed to update cart'), { status: 500 });
  }
}

/**
 * DELETE /api/cart
 * Clear entire cart
 */
export async function DELETE(request) {
  try {
    let user;
    try {
      user = requireAuth(request);
    } catch (e) {
      return NextResponse.json(createErrorResponse(e.message), { status: 401 });
    }

    await connectDB();
    await Cart.findOneAndDelete({ user: user.userId });

    return NextResponse.json(
      createSuccessResponse(null, 'Cart cleared'),
      { status: 200 }
    );
  } catch (error) {
    return NextResponse.json(createErrorResponse('Failed to clear cart'), { status: 500 });
  }
}