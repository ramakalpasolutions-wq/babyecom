// src/app/api/wishlist/route.js
// Wishlist management - get wishlist, toggle item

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
 * GET /api/wishlist
 * Get user's wishlist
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
    const limit = parseInt(searchParams.get('limit')) || 20;
    const skip = (page - 1) * limit;

    const db = await connectDB();
    const wishlistCollection = db.collection('wishlists');

    // Get or create wishlist
    let wishlist = await wishlistCollection.findOne({ userId: user.userId });

    if (!wishlist) {
      // Create empty wishlist
      wishlist = {
        userId: user.userId,
        items: [],
        createdAt: new Date(),
        updatedAt: new Date()
      };
      await wishlistCollection.insertOne(wishlist);
    }

    // Paginate items
    const totalItems = wishlist.items.length;
    const paginatedItems = wishlist.items
      .sort((a, b) => new Date(b.addedAt) - new Date(a.addedAt))
      .slice(skip, skip + limit);

    // Enrich items with latest product data
    const productsCollection = db.collection('products');
    const enrichedItems = [];

    for (const item of paginatedItems) {
      const product = await productsCollection.findOne({
        $or: [
          { slug: item.productSlug },
          { _id: item.productId }
        ]
      });

      if (product) {
        enrichedItems.push({
          ...item,
          name: product.name,
          price: product.salePrice || product.price,
          originalPrice: product.price,
          image: product.images?.[0] || item.image,
          inStock: (product.stock || 0) > 0,
          discount: product.discount || 0,
          rating: product.rating || 0,
          slug: product.slug
        });
      } else {
        // Product might be deleted, still include basic info
        enrichedItems.push({
          ...item,
          inStock: false,
          isUnavailable: true
        });
      }
    }

    return NextResponse.json({
      success: true,
      data: {
        items: enrichedItems,
        totalItems,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(totalItems / limit),
          limit,
          hasNextPage: skip + limit < totalItems,
          hasPrevPage: page > 1
        }
      }
    });
  } catch (error) {
    console.error('Get wishlist error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch wishlist' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/wishlist
 * Toggle item in wishlist (add if not present, remove if present)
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
    const { productId, productSlug, name, image, price, originalPrice } = body;

    if (!productSlug && !productId) {
      return NextResponse.json(
        { success: false, message: 'Product identifier is required' },
        { status: 400 }
      );
    }

    const db = await connectDB();
    const wishlistCollection = db.collection('wishlists');

    // Get or create wishlist
    let wishlist = await wishlistCollection.findOne({ userId: user.userId });

    if (!wishlist) {
      wishlist = {
        userId: user.userId,
        items: [],
        createdAt: new Date(),
        updatedAt: new Date()
      };
      await wishlistCollection.insertOne(wishlist);
    }

    // Check if item already exists
    const identifier = productSlug || productId;
    const existingIndex = wishlist.items.findIndex(
      (item) => item.productSlug === identifier || item.productId === identifier
    );

    let action;
    let message;

    if (existingIndex !== -1) {
      // Remove from wishlist
      await wishlistCollection.updateOne(
        { userId: user.userId },
        {
          $pull: {
            items: {
              $or: [
                { productSlug: identifier },
                { productId: identifier }
              ]
            }
          },
          $set: { updatedAt: new Date() }
        }
      );
      action = 'removed';
      message = 'Item removed from wishlist';
    } else {
      // Add to wishlist
      const wishlistItem = {
        productId: productId || null,
        productSlug: productSlug || null,
        name: name || '',
        image: image || '',
        price: price || 0,
        originalPrice: originalPrice || price || 0,
        addedAt: new Date()
      };

      await wishlistCollection.updateOne(
        { userId: user.userId },
        {
          $push: { items: wishlistItem },
          $set: { updatedAt: new Date() }
        }
      );
      action = 'added';
      message = 'Item added to wishlist';
    }

    // Get updated wishlist
    const updatedWishlist = await wishlistCollection.findOne({ userId: user.userId });

    return NextResponse.json({
      success: true,
      message,
      data: {
        action,
        totalItems: updatedWishlist.items.length,
        isInWishlist: action === 'added'
      }
    });
  } catch (error) {
    console.error('Toggle wishlist error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to update wishlist' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/wishlist
 * Clear entire wishlist
 */
export async function DELETE(request) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) {
      return NextResponse.json(
        { success: false, message: 'Authentication required' },
        { status: 401 }
      );
    }

    const db = await connectDB();
    const wishlistCollection = db.collection('wishlists');

    await wishlistCollection.updateOne(
      { userId: user.userId },
      {
        $set: {
          items: [],
          updatedAt: new Date()
        }
      }
    );

    return NextResponse.json({
      success: true,
      message: 'Wishlist cleared successfully'
    });
  } catch (error) {
    console.error('Clear wishlist error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to clear wishlist' },
      { status: 500 }
    );
  }
}