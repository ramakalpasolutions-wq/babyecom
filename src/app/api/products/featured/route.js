// src/app/api/products/featured/route.js
import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import connectDB from '@/lib/db';
import { createSuccessResponse, createErrorResponse } from '@/lib/validators';

const Product =
  mongoose.models.Product ||
  mongoose.model('Product', new mongoose.Schema({}, { strict: false }));

/**
 * GET /api/products/featured
 * Returns featured, best sellers, and new arrivals
 * Supports: type=featured|bestSeller|newArrival|deals
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const type = searchParams.get('type') || 'featured';
    const limit = Math.min(20, parseInt(searchParams.get('limit')) || 8);

    await connectDB();

    const baseFilter = { isActive: true, stock: { $gt: 0 } };

    const filterMap = {
      featured:   { ...baseFilter, isFeatured: true },
      bestSeller: { ...baseFilter, isBestSeller: true },
      newArrival: { ...baseFilter, isNewArrival: true },
      deals:      { ...baseFilter, discount: { $gt: 10 } },
      trending:   { ...baseFilter, soldCount: { $gt: 0 } },
    };

    const sortMap = {
      featured:   { rating: -1, soldCount: -1 },
      bestSeller: { soldCount: -1 },
      newArrival: { createdAt: -1 },
      deals:      { discount: -1 },
      trending:   { soldCount: -1, rating: -1 },
    };

    const filter = filterMap[type] || filterMap.featured;
    const sort = sortMap[type] || sortMap.featured;

    const products = await Product.find(filter)
      .sort(sort)
      .limit(limit)
      .select('name slug price originalPrice discount images rating reviewCount brand ageGroup stock isFeatured isBestSeller isNewArrival')
      .populate('category', 'name slug')
      .lean();

    return NextResponse.json(
      createSuccessResponse(
        products,
        `${type} products retrieved`
      ),
      { status: 200 }
    );
  } catch (error) {
    console.error('[GET /api/products/featured]', error);
    return NextResponse.json(
      createErrorResponse('Failed to fetch featured products'),
      { status: 500 }
    );
  }
}