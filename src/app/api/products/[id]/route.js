// src/app/api/products/[id]/route.js
import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import connectDB from '@/lib/db';
import { requireRole } from '@/lib/auth';
import {
  validateObjectId,
  createSuccessResponse,
  createErrorResponse,
} from '@/lib/validators';

const Product =
  mongoose.models.Product ||
  mongoose.model('Product', new mongoose.Schema({}, { strict: false }));

/**
 * GET /api/products/[id]
 * Get single product by ID or slug
 */
export async function GET(request, { params }) {
  try {
    const { id } = params;
    await connectDB();

    let product;

    // Check if it's a MongoDB ObjectId or a slug
    if (/^[0-9a-fA-F]{24}$/.test(id)) {
      product = await Product.findOne({ _id: id, isActive: true })
        .populate('category', 'name slug')
        .lean();
    } else {
      product = await Product.findOne({ slug: id, isActive: true })
        .populate('category', 'name slug')
        .lean();
    }

    if (!product) {
      return NextResponse.json(
        createErrorResponse('Product not found', null, 404),
        { status: 404 }
      );
    }

    // Increment view count asynchronously (fire and forget)
    Product.findByIdAndUpdate(product._id, {
      $inc: { viewCount: 1 },
    }).catch(() => {});

    return NextResponse.json(
      createSuccessResponse(product, 'Product retrieved'),
      { status: 200 }
    );
  } catch (error) {
    console.error('[GET /api/products/[id]]', error);
    return NextResponse.json(
      createErrorResponse('Failed to fetch product'),
      { status: 500 }
    );
  }
}

/**
 * PUT /api/products/[id]
 * Update product (admin only)
 */
export async function PUT(request, { params }) {
  try {
    try {
      requireRole(request, 'admin');
    } catch (e) {
      return NextResponse.json(createErrorResponse(e.message), { status: e.status || 401 });
    }

    const { id } = params;
    const idError = validateObjectId(id);
    if (idError) {
      return NextResponse.json(createErrorResponse(idError), { status: 400 });
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(createErrorResponse('Invalid JSON'), { status: 400 });
    }

    // Recalculate discount if prices changed
    if (body.originalPrice && body.price) {
      if (body.price < body.originalPrice) {
        body.discount = Math.round(
          ((body.originalPrice - body.price) / body.originalPrice) * 100
        );
      } else {
        body.discount = 0;
      }
    }

    await connectDB();

    const product = await Product.findByIdAndUpdate(
      id,
      { ...body, updatedAt: new Date() },
      { new: true, runValidators: true }
    ).populate('category', 'name slug');

    if (!product) {
      return NextResponse.json(
        createErrorResponse('Product not found', null, 404),
        { status: 404 }
      );
    }

    return NextResponse.json(
      createSuccessResponse(product, 'Product updated successfully'),
      { status: 200 }
    );
  } catch (error) {
    console.error('[PUT /api/products/[id]]', error);
    return NextResponse.json(
      createErrorResponse('Failed to update product'),
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/products/[id]
 * Soft delete product (admin only)
 */
export async function DELETE(request, { params }) {
  try {
    try {
      requireRole(request, 'admin');
    } catch (e) {
      return NextResponse.json(createErrorResponse(e.message), { status: e.status || 401 });
    }

    const { id } = params;
    const idError = validateObjectId(id);
    if (idError) {
      return NextResponse.json(createErrorResponse(idError), { status: 400 });
    }

    await connectDB();

    // Soft delete — set isActive to false
    const product = await Product.findByIdAndUpdate(
      id,
      { isActive: false },
      { new: true }
    );

    if (!product) {
      return NextResponse.json(
        createErrorResponse('Product not found', null, 404),
        { status: 404 }
      );
    }

    return NextResponse.json(
      createSuccessResponse(null, 'Product deleted successfully'),
      { status: 200 }
    );
  } catch (error) {
    console.error('[DELETE /api/products/[id]]', error);
    return NextResponse.json(
      createErrorResponse('Failed to delete product'),
      { status: 500 }
    );
  }
}