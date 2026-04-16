// src/components/product/ProductTabs/ReviewsTab.js
'use client';

/**
 * ReviewsTab Component
 * Customer reviews with rating breakdown and review list
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import StarRating from '@/components/ui/StarRating/StarRating';
import ReviewCard from '@/components/product/ReviewCard/ReviewCard';
import ReviewForm from '@/components/product/ReviewCard/ReviewForm';
import { getFiveStarTestimonials } from '@/data/testimonials';

const sampleReviews = getFiveStarTestimonials(6);

// Rating breakdown bar
function RatingBar({ stars, count, total }) {
  const percent = total > 0 ? (count / total) * 100 : 0;
  return (
    <div className="flex items-center gap-2 text-xs">
      <span className="text-gray-500 w-8 flex-shrink-0">{stars}★</span>
      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-[#FECA57]"
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
      <span className="text-gray-400 w-8 text-right flex-shrink-0">{count}</span>
    </div>
  );
}

export default function ReviewsTab({ product }) {
  const [showForm, setShowForm] = useState(false);
  const [sortBy, setSortBy] = useState('recent');

  const totalReviews = product?.reviewCount || sampleReviews.length;
  const avgRating = product?.rating || 4.5;

  // Mock rating distribution
  const distribution = {
    5: Math.round(totalReviews * 0.55),
    4: Math.round(totalReviews * 0.25),
    3: Math.round(totalReviews * 0.12),
    2: Math.round(totalReviews * 0.05),
    1: Math.round(totalReviews * 0.03),
  };

  return (
    <div id="reviews" className="space-y-8">
      {/* Rating summary */}
      <div className="flex flex-col sm:flex-row gap-6 p-5 bg-[#FFF8FA] rounded-2xl">
        {/* Overall score */}
        <div className="text-center sm:w-36 flex-shrink-0">
          <p className="text-5xl font-bold text-gray-900" style={{ fontFamily: "'Fredoka', sans-serif" }}>
            {avgRating}
          </p>
          <StarRating rating={avgRating} size="md" className="justify-center my-2" />
          <p className="text-xs text-gray-500">{totalReviews.toLocaleString('en-IN')} reviews</p>
        </div>

        {/* Breakdown bars */}
        <div className="flex-1 space-y-2">
          {[5, 4, 3, 2, 1].map((stars) => (
            <RatingBar
              key={stars}
              stars={stars}
              count={distribution[stars]}
              total={totalReviews}
            />
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        {/* Sort */}
        <div className="flex gap-2">
          {['recent', 'helpful', 'rating-high', 'rating-low'].map((sort) => (
            <button
              key={sort}
              onClick={() => setSortBy(sort)}
              className={`text-xs font-semibold px-3 py-1.5 rounded-full border transition-all ${
                sortBy === sort
                  ? 'bg-[#FF6B9D] text-white border-[#FF6B9D]'
                  : 'border-gray-200 text-gray-600 hover:border-gray-400'
              }`}
            >
              {sort === 'recent' ? 'Most Recent'
                : sort === 'helpful' ? 'Most Helpful'
                : sort === 'rating-high' ? '⭐ High to Low'
                : '⭐ Low to High'}
            </button>
          ))}
        </div>

        {/* Write review button */}
        <button
          onClick={() => setShowForm((p) => !p)}
          className="px-5 py-2 bg-gradient-to-r from-[#FF6B9D] to-[#6C5CE7] text-white text-sm font-bold rounded-xl hover:opacity-90 transition-opacity flex items-center gap-2"
        >
          <span>✏️</span> Write a Review
        </button>
      </div>

      {/* Review form */}
      <AnimatePresence>
        {showForm && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <ReviewForm
              productId={product?.id}
              onSubmit={() => setShowForm(false)}
              onCancel={() => setShowForm(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Reviews list */}
      <div className="space-y-4">
        {sampleReviews.map((review, i) => (
          <ReviewCard key={review.id} review={review} index={i} />
        ))}
      </div>

      {/* Load more */}
      <div className="text-center">
        <button className="px-8 py-3 border-2 border-gray-200 text-gray-600 rounded-2xl font-semibold text-sm hover:border-[#FF6B9D] hover:text-[#FF6B9D] transition-all">
          Load More Reviews
        </button>
      </div>
    </div>
  );
}