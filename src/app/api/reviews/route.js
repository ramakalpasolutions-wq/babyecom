// src/app/api/reviews/route.js
// Product reviews - get reviews, submit review

import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { verifyToken } from '@/lib/auth';
import { validateReview } from '@/lib/validators';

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
 * GET /api/reviews
 * Get reviews for a product
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const productSlug = searchParams.get('product');
    const productId = searchParams.get('productId');
    const page = parseInt(searchParams.get('page')) || 1;
    const limit = parseInt(searchParams.get('limit')) || 10;
    const sortBy = searchParams.get('sort') || 'newest'; // newest, oldest, highest, lowest, helpful
    const rating = searchParams.get('rating'); // filter by specific rating

    if (!productSlug && !productId) {
      return NextResponse.json(
        { success: false, message: 'Product identifier is required' },
        { status: 400 }
      );
    }

    const skip = (page - 1) * limit;

    const db = await connectDB();
    const reviewsCollection = db.collection('reviews');

    // Build filter
    const filter = {
      isApproved: true
    };

    if (productSlug) filter.productSlug = productSlug;
    if (productId) filter.productId = productId;
    if (rating) filter.rating = parseInt(rating);

    // Build sort
    let sort;
    switch (sortBy) {
      case 'oldest':
        sort = { createdAt: 1 };
        break;
      case 'highest':
        sort = { rating: -1, createdAt: -1 };
        break;
      case 'lowest':
        sort = { rating: 1, createdAt: -1 };
        break;
      case 'helpful':
        sort = { helpfulCount: -1, createdAt: -1 };
        break;
      case 'newest':
      default:
        sort = { createdAt: -1 };
        break;
    }

    // Fetch reviews
    const [reviews, totalReviews] = await Promise.all([
      reviewsCollection
        .find(filter)
        .sort(sort)
        .skip(skip)
        .limit(limit)
        .toArray(),
      reviewsCollection.countDocuments(filter)
    ]);

    // Calculate rating distribution
    const productFilter = {};
    if (productSlug) productFilter.productSlug = productSlug;
    if (productId) productFilter.productId = productId;
    productFilter.isApproved = true;

    const allRatings = await reviewsCollection
      .find(productFilter)
      .project({ rating: 1 })
      .toArray();

    const ratingDistribution = {
      5: 0, 4: 0, 3: 0, 2: 0, 1: 0
    };

    let totalRatingSum = 0;
    allRatings.forEach((r) => {
      ratingDistribution[r.rating] = (ratingDistribution[r.rating] || 0) + 1;
      totalRatingSum += r.rating;
    });

    const averageRating = allRatings.length > 0
      ? Math.round((totalRatingSum / allRatings.length) * 10) / 10
      : 0;

    // Calculate rating percentages
    const ratingPercentages = {};
    for (const [star, count] of Object.entries(ratingDistribution)) {
      ratingPercentages[star] = allRatings.length > 0
        ? Math.round((count / allRatings.length) * 100)
        : 0;
    }

    return NextResponse.json({
      success: true,
      data: {
        reviews: reviews.map((review) => ({
          ...review,
          // Mask email for privacy
          userEmail: review.userEmail
            ? review.userEmail.replace(/(.{2})(.*)(@.*)/, '$1***$3')
            : null
        })),
        summary: {
          totalReviews: allRatings.length,
          averageRating,
          ratingDistribution,
          ratingPercentages
        },
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(totalReviews / limit),
          totalReviews,
          limit,
          hasNextPage: skip + limit < totalReviews,
          hasPrevPage: page > 1
        }
      }
    });
  } catch (error) {
    console.error('Get reviews error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to fetch reviews' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/reviews
 * Submit a new review
 */
export async function POST(request) {
  try {
    const user = await getUserFromRequest(request);
    if (!user) {
      return NextResponse.json(
        { success: false, message: 'Authentication required to submit a review' },
        { status: 401 }
      );
    }

    const body = await request.json();
    const {
      productId,
      productSlug,
      rating,
      title,
      comment,
      pros,
      cons,
      images
    } = body;

    // Validate review
    const validation = validateReview({ rating, title, comment });
    if (!validation.isValid) {
      return NextResponse.json(
        { success: false, message: 'Validation failed', errors: validation.errors },
        { status: 400 }
      );
    }

    if (!productSlug && !productId) {
      return NextResponse.json(
        { success: false, message: 'Product identifier is required' },
        { status: 400 }
      );
    }

    const db = await connectDB();
    const reviewsCollection = db.collection('reviews');
    const ordersCollection = db.collection('orders');
    const productsCollection = db.collection('products');
    const usersCollection = db.collection('users');

    // Check if user has already reviewed this product
    const existingReview = await reviewsCollection.findOne({
      userId: user.userId,
      $or: [
        { productSlug: productSlug },
        { productId: productId }
      ]
    });

    if (existingReview) {
      return NextResponse.json(
        { success: false, message: 'You have already reviewed this product' },
        { status: 409 }
      );
    }

    // Check if user has purchased this product (verified purchase)
    const purchaseOrder = await ordersCollection.findOne({
      userId: user.userId,
      status: 'delivered',
      'items.productSlug': productSlug
    });

    const isVerifiedPurchase = !!purchaseOrder;

    // Get user info for display name
    const userDoc = await usersCollection.findOne({ _id: user.userId });
    const displayName = userDoc
      ? `${userDoc.firstName || ''} ${userDoc.lastName || ''}`.trim() || userDoc.name || 'Anonymous'
      : 'Anonymous';

    // Create review document
    const review = {
      userId: user.userId,
      userEmail: user.email,
      userName: displayName,
      userAvatar: userDoc?.avatar || null,
      productId: productId || null,
      productSlug: productSlug || null,
      rating: parseInt(rating),
      title: title.trim(),
      comment: comment.trim(),
      pros: Array.isArray(pros) ? pros.filter(Boolean) : [],
      cons: Array.isArray(cons) ? cons.filter(Boolean) : [],
      images: Array.isArray(images) ? images.slice(0, 5) : [], // Max 5 images
      isVerifiedPurchase,
      isApproved: true, // Auto-approve for now; can be set to false for moderation
      helpfulCount: 0,
      reportCount: 0,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const result = await reviewsCollection.insertOne(review);

    // Update product average rating
    const allProductReviews = await reviewsCollection
      .find({
        $or: [
          { productSlug: productSlug },
          { productId: productId }
        ],
        isApproved: true
      })
      .project({ rating: 1 })
      .toArray();

    const newAvgRating = allProductReviews.length > 0
      ? Math.round(
          (allProductReviews.reduce((sum, r) => sum + r.rating, 0) / allProductReviews.length) * 10
        ) / 10
      : 0;

    // Update product with new rating
    await productsCollection.updateOne(
      {
        $or: [
          { slug: productSlug },
          { _id: productId }
        ]
      },
      {
        $set: {
          rating: newAvgRating,
          reviewCount: allProductReviews.length,
          updatedAt: new Date()
        }
      }
    );

    return NextResponse.json(
      {
        success: true,
        message: 'Review submitted successfully!',
        data: {
          review: {
            ...review,
            _id: result.insertedId
          }
        }
      },
      { status: 201 }
    );
  } catch (error) {
    console.error('Submit review error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to submit review' },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/reviews
 * Mark review as helpful
 */
export async function PUT(request) {
  try {
    const body = await request.json();
    const { reviewId, action } = body; // action: 'helpful' or 'report'

    if (!reviewId) {
      return NextResponse.json(
        { success: false, message: 'Review ID is required' },
        { status: 400 }
      );
    }

    const db = await connectDB();
    const reviewsCollection = db.collection('reviews');

    if (action === 'helpful') {
      await reviewsCollection.updateOne(
        { _id: reviewId },
        { $inc: { helpfulCount: 1 } }
      );

      return NextResponse.json({
        success: true,
        message: 'Marked as helpful'
      });
    }

    if (action === 'report') {
      await reviewsCollection.updateOne(
        { _id: reviewId },
        {
          $inc: { reportCount: 1 },
          $set: { updatedAt: new Date() }
        }
      );

      // Auto-hide if too many reports
      const review = await reviewsCollection.findOne({ _id: reviewId });
      if (review && review.reportCount >= 5) {
        await reviewsCollection.updateOne(
          { _id: reviewId },
          { $set: { isApproved: false } }
        );
      }

      return NextResponse.json({
        success: true,
        message: 'Review reported'
      });
    }

    return NextResponse.json(
      { success: false, message: 'Invalid action' },
      { status: 400 }
    );
  } catch (error) {
    console.error('Update review error:', error);
    return NextResponse.json(
      { success: false, message: 'Failed to update review' },
      { status: 500 }
    );
  }
}