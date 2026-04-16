// src/app/api/categories/[id]/route.js
import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import connectDB from '@/lib/db';
import { requireRole } from '@/lib/auth';
import { createSuccessResponse, createErrorResponse } from '@/lib/validators';

const Category =
  mongoose.models.Category ||
  mongoose.model('Category', new mongoose.Schema({}, { strict: false }));

const Product =
  mongoose.models.Product ||
  mongoose.model('Product', new mongoose.Schema({}, { strict: false }));

export async function GET(request, { params }) {
  try {
    const { id } = params;
    await connectDB();

    const filter = mongoose.Types.ObjectId.isValid(id)
      ? { _id: id, isActive: true }
      : { slug: id, isActive: true };

    const category = await Category.findOne(filter)
      .populate('parent', 'name slug')
      .lean();

    if (!category) {
      return NextResponse.json(
        createErrorResponse('Category not found', null, 404),
        { status: 404 }
      );
    }

    // Fetch subcategories
    const subcategories = await Category.find({
      parent: category._id,
      isActive: true,
    })
      .sort({ order: 1 })
      .lean();

    return NextResponse.json(
      createSuccessResponse({ ...category, subcategories }, 'Category retrieved'),
      { status: 200 }
    );
  } catch (error) {
    console.error('[GET /api/categories/[id]]', error);
    return NextResponse.json(createErrorResponse('Failed to fetch category'), { status: 500 });
  }
}

export async function PUT(request, { params }) {
  try {
    try { requireRole(request, 'admin'); }
    catch (e) { return NextResponse.json(createErrorResponse(e.message), { status: e.status || 401 }); }

    const body = await request.json();
    await connectDB();

    const category = await Category.findByIdAndUpdate(
      params.id,
      { ...body, updatedAt: new Date() },
      { new: true, runValidators: true }
    );

    if (!category) {
      return NextResponse.json(createErrorResponse('Category not found', null, 404), { status: 404 });
    }

    return NextResponse.json(createSuccessResponse(category, 'Category updated'), { status: 200 });
  } catch (error) {
    return NextResponse.json(createErrorResponse('Failed to update category'), { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    try { requireRole(request, 'admin'); }
    catch (e) { return NextResponse.json(createErrorResponse(e.message), { status: e.status || 401 }); }

    await connectDB();

    // Check if category has products
    const productCount = await Product.countDocuments({ category: params.id, isActive: true });
    if (productCount > 0) {
      return NextResponse.json(
        createErrorResponse(`Cannot delete category with ${productCount} active products`),
        { status: 409 }
      );
    }

    await Category.findByIdAndUpdate(params.id, { isActive: false });

    return NextResponse.json(createSuccessResponse(null, 'Category deleted'), { status: 200 });
  } catch (error) {
    return NextResponse.json(createErrorResponse('Failed to delete category'), { status: 500 });
  }
}