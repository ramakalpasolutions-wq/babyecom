// src/app/api/products/search/route.js
import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import connectDB from '@/lib/db';
import { sanitizeString, validatePagination, createSuccessResponse, createErrorResponse } from '@/lib/validators';
import { formatPaginationMeta } from '@/lib/formatters';

const Product =
  mongoose.models.Product ||
  mongoose.model('Product', new mongoose.Schema({}, { strict: false }));

/**
 * GET /api/products/search?q=baby+chair&limit=10
 * Fast product search with suggestions
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = sanitizeString(searchParams.get('q') || '');

    if (!query || query.length < 2) {
      return NextResponse.json(
        createSuccessResponse([], 'Search query too short'),
        { status: 200 }
      );
    }

    await connectDB();

    const { page, limit, skip } = validatePagination({
      page: searchParams.get('page'),
      limit: searchParams.get('limit') || 10,
    });

    // Use text search if available, fallback to regex
    let products;
    let total;

    try {
      // Try full-text search first
      [products, total] = await Promise.all([
        Product.find(
          { $text: { $search: query }, isActive: true },
          { score: { $meta: 'textScore' } }
        )
          .sort({ score: { $meta: 'textScore' } })
          .skip(skip)
          .limit(limit)
          .select('name slug price originalPrice images rating brand ageGroup stock')
          .populate('category', 'name slug')
          .lean(),
        Product.countDocuments({ $text: { $search: query }, isActive: true }),
      ]);
    } catch {
      // Fallback to regex if text index not available
      const regex = new RegExp(query.split(' ').join('|'), 'i');
      const filter = {
        isActive: true,
        $or: [
          { name: regex },
          { brand: regex },
          { tags: regex },
          { shortDesc: regex },
        ],
      };

      [products, total] = await Promise.all([
        Product.find(filter)
          .skip(skip)
          .limit(limit)
          .select('name slug price originalPrice images rating brand ageGroup stock')
          .populate('category', 'name slug')
          .lean(),
        Product.countDocuments(filter),
      ]);
    }

    // Build autocomplete suggestions (unique, deduplicated)
    const suggestions = [
      ...new Set(
        products.map((p) => p.name).filter(Boolean).slice(0, 5)
      ),
    ];

    return NextResponse.json(
      createSuccessResponse(
        { products, suggestions },
        `${total} result${total !== 1 ? 's' : ''} found`,
        formatPaginationMeta(total, page, limit)
      ),
      { status: 200 }
    );
  } catch (error) {
    console.error('[GET /api/products/search]', error);
    return NextResponse.json(
      createErrorResponse('Search failed'),
      { status: 500 }
    );
  }
}