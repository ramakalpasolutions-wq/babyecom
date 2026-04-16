// src/app/api/cart/[itemId]/route.js
// Cart item specific operations - update quantity, remove item

import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { verifyToken } from '@/lib/auth';
import { validateQuantity } from '@/lib/validators';

// Helper to get user from request
async function getUserFromRequest(request) {
  const authHeader = request.headers.get('authorization');
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null;
  }
  const token = authHeader.split(' ')[1];
  try {
    const decoded = verifyToken(token);
    return decoded;
  } catch {
    return null;
  }
}

/**
 * PUT /api/cart/[itemId]
 * Update cart item quantity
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

    const { itemId } = params;
    const body = await request.json();
    const { quantity, size, color } = body;

    // Validate quantity
    const quantityValidation = validateQuantity(quantity);
    if (!quantityValidation.isValid) {
      return NextResponse.json(
        { success: false, message: quantityValidation.errors.join(', ') },
        { status: 400 }
      );
    }

    const db = await connectDB();
    const cartsCollection = db.collection('carts');
    const productsCollection = db.collection('products');

    // Find user's cart
    const cart = await cartsCollection.findOne({ userId: user.userId });
    if (!cart) {
      return NextResponse.json(
        { success: false, message: 'Cart not found' },
        { status: 404 }
      );
    }

    // Find the item in cart
    const itemIndex = cart.items.findIndex(
      (item) => item.itemId === itemId
    );

    if (itemIndex === -1) {
      return NextResponse.json(
        { success: false, message: 'Item not found in cart' },
        { status: 404 }
      );
    }

    const cartItem = cart.items[itemIndex];

    // Check product stock
    const product = await productsCollection.findOne({
      $or: [
        { _id: cartItem.productId },
        { slug: cartItem.productSlug }
      ]
    });

    if (product) {
      const availableStock = product.stock || product.inventory || 99;
      if (quantity > availableStock) {
        return NextResponse.json(
          {
            success: false,
            message: `Only ${availableStock} items available in stock`,
            availableStock
          },
          { status: 400 }
        );
      }
    }

    // Update item quantity and optionally size/color
    const updateFields = {
      [`items.${itemIndex}.quantity`]: quantity,
      [`items.${itemIndex}.subtotal`]: cartItem.price * quantity,
      updatedAt: new Date()
    };

    if (size) updateFields[`items.${itemIndex}.size`] = size;
    if (color) updateFields[`items.${itemIndex}.color`] = color;

    await cartsCollection.updateOne(
      { userId: user.userId },
      { $set: updateFields }
    );

    // Recalculate cart totals
    const updatedCart = await cartsCollection.findOne({ userId: user.userId });
    const totals = calculateCartTotals(updatedCart.items);

    await cartsCollection.updateOne(
      { userId: user.userId },
      {
        $set: {
          subtotal: totals.subtotal,
          totalDiscount: totals.totalDiscount,
          totalItems: totals.totalItems,
          estimatedTotal: totals.estimatedTotal
        }
      }
    );

    // Get final cart
    const finalCart = await cartsCollection.findOne({ userId: user.userId });

    return NextResponse.json({
      success: true,
      message: 'Cart item updated',
      data: {
        cart: finalCart
      }
    });
  } catch (error) {
    console.error('Update cart item error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to update cart item' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/cart/[itemId]
 * Remove item from cart
 */
export async function DELETE(request, { params }) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) {
      return NextResponse.json(
        { success: false, message: 'Authentication required' },
        { status: 401 }
      );
    }

    const { itemId } = params;

    const db = await connectDB();
    const cartsCollection = db.collection('carts');

    // Find user's cart
    const cart = await cartsCollection.findOne({ userId: user.userId });
    if (!cart) {
      return NextResponse.json(
        { success: false, message: 'Cart not found' },
        { status: 404 }
      );
    }

    // Check if item exists in cart
    const itemExists = cart.items.some((item) => item.itemId === itemId);
    if (!itemExists) {
      return NextResponse.json(
        { success: false, message: 'Item not found in cart' },
        { status: 404 }
      );
    }

    // Remove item from cart
    await cartsCollection.updateOne(
      { userId: user.userId },
      {
        $pull: { items: { itemId: itemId } },
        $set: { updatedAt: new Date() }
      }
    );

    // Recalculate totals
    const updatedCart = await cartsCollection.findOne({ userId: user.userId });
    const totals = calculateCartTotals(updatedCart.items);

    await cartsCollection.updateOne(
      { userId: user.userId },
      {
        $set: {
          subtotal: totals.subtotal,
          totalDiscount: totals.totalDiscount,
          totalItems: totals.totalItems,
          estimatedTotal: totals.estimatedTotal
        }
      }
    );

    const finalCart = await cartsCollection.findOne({ userId: user.userId });

    return NextResponse.json({
      success: true,
      message: 'Item removed from cart',
      data: {
        cart: finalCart
      }
    });
  } catch (error) {
    console.error('Delete cart item error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to remove cart item' },
      { status: 500 }
    );
  }
}

/**
 * Calculate cart totals
 */
function calculateCartTotals(items = []) {
  const subtotal = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const totalDiscount = items.reduce((sum, item) => {
    const originalTotal = (item.originalPrice || item.price) * item.quantity;
    const discountedTotal = item.price * item.quantity;
    return sum + (originalTotal - discountedTotal);
  }, 0);
  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);

  return {
    subtotal,
    totalDiscount,
    totalItems,
    estimatedTotal: subtotal
  };
}