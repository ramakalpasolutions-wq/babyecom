// src/app/api/categories/route.js
import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import connectDB from '@/lib/db';
import { requireRole } from '@/lib/auth';
import { createSuccessResponse, createErrorResponse } from '@/lib/validators';

const CategorySchema = new mongoose.Schema(
  {
    name:        { type: String, required: true, trim: true },
    slug:        { type: String, required: true, unique: true, lowercase: true },
    description: { type: String },
    image:       { type: String },
    icon:        { type: String },
    parent:      { type: mongoose.Schema.Types.ObjectId, ref: 'Category', default: null },
    order:       { type: Number, default: 0 },
    isActive:    { type: Boolean, default: true },
    isFeatured:  { type: Boolean, default: false },
    seoTitle:    String,
    seoDesc:     String,
    productCount:{ type: Number, default: 0 },
  },
  { timestamps: true, toJSON: { virtuals: true } }
);

const Category = mongoose.models.Category || mongoose.model('Category', CategorySchema);

/**
 * GET /api/categories
 * Returns all active categories, optionally as tree
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const tree = searchParams.get('tree') === 'true';
    const featured = searchParams.get('featured') === 'true';

    await connectDB();

    const filter = { isActive: true };
    if (featured) filter.isFeatured = true;
    if (!tree) filter.parent = null; // Only top-level by default

    const categories = await Category.find(filter)
      .sort({ order: 1, name: 1 })
      .lean();

    if (tree) {
      // Build category tree
      const categoryMap = new Map(
        categories.map((c) => [c._id.toString(), { ...c, children: [] }])
      );

      const roots = [];
      categoryMap.forEach((cat) => {
        if (cat.parent) {
          const parent = categoryMap.get(cat.parent.toString());
          if (parent) parent.children.push(cat);
        } else {
          roots.push(cat);
        }
      });

      return NextResponse.json(
        createSuccessResponse(roots, 'Category tree retrieved'),
        { status: 200 }
      );
    }

    return NextResponse.json(
      createSuccessResponse(categories, 'Categories retrieved'),
      { status: 200 }
    );
  } catch (error) {
    console.error('[GET /api/categories]', error);
    return NextResponse.json(
      createErrorResponse('Failed to fetch categories'),
      { status: 500 }
    );
  }
}

/**
 * POST /api/categories (admin only)
 */
export async function POST(request) {
  try {
    try {
      requireRole(request, 'admin');
    } catch (e) {
      return NextResponse.json(createErrorResponse(e.message), { status: e.status || 401 });
    }

    const body = await request.json();

    if (!body.name) {
      return NextResponse.json(
        createErrorResponse('Category name is required'),
        { status: 422 }
      );
    }

    await connectDB();

    const { toSlug } = await import('@/lib/formatters');
    if (!body.slug) body.slug = toSlug(body.name);

    const category = await Category.create(body);

    return NextResponse.json(
      createSuccessResponse(category, 'Category created'),
      { status: 201 }
    );
  } catch (error) {
    if (error.code === 11000) {
      return NextResponse.json(
        createErrorResponse('Category slug already exists'),
        { status: 409 }
      );
    }
    return NextResponse.json(
      createErrorResponse('Failed to create category'),
      { status: 500 }
    );
  }
}