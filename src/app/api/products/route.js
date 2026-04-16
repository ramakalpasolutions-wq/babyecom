// src/app/api/products/route.js
import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import connectDB from '@/lib/db';
import {
  validatePagination,
  validateSort,
  sanitizeString,
  createSuccessResponse,
  createErrorResponse,
} from '@/lib/validators';
import { requireRole } from '@/lib/auth';
import { validateProduct } from '@/lib/validators';
import { formatPaginationMeta } from '@/lib/formatters';

// ===== PRODUCT MODEL =====
const ProductSchema = new mongoose.Schema(
  {
    name:         { type: String, required: true, trim: true, maxlength: 200 },
    slug:         { type: String, required: true, unique: true, lowercase: true },
    description:  { type: String, required: true },
    shortDesc:    { type: String, maxlength: 500 },
    price:        { type: Number, required: true, min: 0 },
    originalPrice:{ type: Number, min: 0 },
    discount:     { type: Number, default: 0, min: 0, max: 100 },
    images:       [{ url: String, alt: String, isPrimary: Boolean }],
    category:     { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
    brand:        { type: String, trim: true },
    tags:         [String],
    ageGroup:     { type: String, enum: ['0-6m', '6-12m', '1-2y', '2-3y', '3-5y', '5-8y', '8-12y', 'all'] },
    sizes:        [{ name: String, stock: Number }],
    colors:       [{ name: String, hex: String, stock: Number }],
    stock:        { type: Number, default: 0, min: 0 },
    sku:          { type: String, unique: true, sparse: true },
    weight:       { type: Number }, // in grams
    dimensions:   { length: Number, width: Number, height: Number },
    rating:       { type: Number, default: 0, min: 0, max: 5 },
    reviewCount:  { type: Number, default: 0 },
    isFeatured:   { type: Boolean, default: false },
    isActive:     { type: Boolean, default: true },
    isBestSeller: { type: Boolean, default: false },
    isNewArrival: { type: Boolean, default: false },
    specifications: mongoose.Schema.Types.Mixed,
    seoTitle:     String,
    seoDesc:      String,
    soldCount:    { type: Number, default: 0 },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
  }
);

// Indexes for frequent queries
ProductSchema.index({ name: 'text', description: 'text', brand: 'text', tags: 'text' });
ProductSchema.index({ category: 1, isActive: 1 });
ProductSchema.index({ price: 1 });
ProductSchema.index({ rating: -1 });
ProductSchema.index({ createdAt: -1 });
ProductSchema.index({ isFeatured: 1, isActive: 1 });
ProductSchema.index({ slug: 1 });

const Product = mongoose.models.Product || mongoose.model('Product', ProductSchema);

// ===== ALLOWED SORT FIELDS =====
const ALLOWED_SORT_FIELDS = [
  'price', 'rating', 'createdAt', 'soldCount', 'name', 'discount'
];

/**
 * GET /api/products
 * List products with filtering, sorting, pagination, and search
 */
export async function GET(request) {
  try {
    await connectDB();

    const { searchParams } = new URL(request.url);

    // ── Pagination ──────────────────────────────────
    const { page, limit, skip } = validatePagination({
      page: searchParams.get('page'),
      limit: searchParams.get('limit'),
    });

    // ── Build Query Filter ──────────────────────────
    const filter = { isActive: true };

    // Full-text search
    const search = sanitizeString(searchParams.get('q') || '');
    if (search) {
      filter.$text = { $search: search };
    }

    // Category filter
    const category = searchParams.get('category');
    if (category && mongoose.Types.ObjectId.isValid(category)) {
      filter.category = new mongoose.Types.ObjectId(category);
    }

    // Brand filter (multiple brands: brand=A,B,C)
    const brand = searchParams.get('brand');
    if (brand) {
      const brands = brand.split(',').map((b) => sanitizeString(b)).filter(Boolean);
      filter.brand = { $in: brands };
    }

    // Price range
    const minPrice = parseFloat(searchParams.get('minPrice'));
    const maxPrice = parseFloat(searchParams.get('maxPrice'));
    if (!isNaN(minPrice) || !isNaN(maxPrice)) {
      filter.price = {};
      if (!isNaN(minPrice)) filter.price.$gte = minPrice;
      if (!isNaN(maxPrice)) filter.price.$lte = maxPrice;
    }

    // Age group
    const ageGroup = searchParams.get('ageGroup');
    if (ageGroup) {
      filter.ageGroup = { $in: [ageGroup, 'all'] };
    }

    // Rating filter
    const minRating = parseFloat(searchParams.get('minRating'));
    if (!isNaN(minRating)) {
      filter.rating = { $gte: minRating };
    }

    // Boolean flags
    if (searchParams.get('featured') === 'true') filter.isFeatured = true;
    if (searchParams.get('bestSeller') === 'true') filter.isBestSeller = true;
    if (searchParams.get('newArrival') === 'true') filter.isNewArrival = true;

    // Tags
    const tags = searchParams.get('tags');
    if (tags) {
      filter.tags = { $in: tags.split(',').map(sanitizeString).filter(Boolean) };
    }

    // In stock only
    if (searchParams.get('inStock') === 'true') {
      filter.stock = { $gt: 0 };
    }

    // ── Sorting ──────────────────────────────────────
    let sort = validateSort(searchParams.get('sort'), ALLOWED_SORT_FIELDS);

    // Add text score to sort if searching
    if (search) {
      sort = { score: { $meta: 'textScore' }, ...sort };
    }

    // ── Select Fields ─────────────────────────────────
    const fieldsParam = searchParams.get('fields');
    const projection = fieldsParam
      ? Object.fromEntries(fieldsParam.split(',').map((f) => [f.trim(), 1]))
      : {
          name: 1, slug: 1, price: 1, originalPrice: 1, discount: 1,
          images: { $slice: 1 }, rating: 1, reviewCount: 1,
          brand: 1, ageGroup: 1, stock: 1, isFeatured: 1,
          isBestSeller: 1, isNewArrival: 1, category: 1,
        };

    // ── Execute Query with count ──────────────────────
    const [products, total] = await Promise.all([
      Product.find(filter, search ? { score: { $meta: 'textScore' }, ...projection } : projection)
        .sort(sort)
        .skip(skip)
        .limit(limit)
        .populate('category', 'name slug')
        .lean(),
      Product.countDocuments(filter),
    ]);

    return NextResponse.json(
      createSuccessResponse(
        products,
        'Products retrieved successfully',
        formatPaginationMeta(total, page, limit)
      ),
      { status: 200 }
    );
  } catch (error) {
    console.error('[GET /api/products]', error);
    return NextResponse.json(
      createErrorResponse('Failed to fetch products'),
      { status: 500 }
    );
  }
}

/**
 * POST /api/products
 * Create a new product (admin only)
 */
export async function POST(request) {
  try {
    // Auth check
    let admin;
    try {
      admin = requireRole(request, 'admin');
    } catch (authError) {
      return NextResponse.json(
        createErrorResponse(authError.message),
        { status: authError.status || 401 }
      );
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(createErrorResponse('Invalid JSON'), { status: 400 });
    }

    // Validate
    const { errors, isValid } = validateProduct(body);
    if (!isValid) {
      return NextResponse.json(
        createErrorResponse('Validation failed', errors),
        { status: 422 }
      );
    }

    await connectDB();

    // Auto-generate slug if not provided
    if (!body.slug) {
      const { toSlug } = await import('@/lib/formatters');
      body.slug = toSlug(body.name);
    }

    // Calculate discount percentage
    if (body.originalPrice && body.price < body.originalPrice) {
      body.discount = Math.round(((body.originalPrice - body.price) / body.originalPrice) * 100);
    }

    const product = await Product.create(body);

    return NextResponse.json(
      createSuccessResponse(product, 'Product created successfully'),
      { status: 201 }
    );
  } catch (error) {
    console.error('[POST /api/products]', error);

    if (error.code === 11000) {
      const field = Object.keys(error.keyPattern)[0];
      return NextResponse.json(
        createErrorResponse(`${field} must be unique`),
        { status: 409 }
      );
    }

    return NextResponse.json(
      createErrorResponse('Failed to create product'),
      { status: 500 }
    );
  }
}