// src/components/product/ReviewCard/ReviewCard.js
'use client';

/**
 * ReviewCard Component
 * Individual customer review display
 */

import { useState } from 'react';
import { motion } from 'framer-motion';
import StarRating from '@/components/ui/StarRating/StarRating';
import { formatDate, getInitials, truncateText } from '@/lib/utils';

export default function ReviewCard({ review, index = 0 }) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [helpfulCount, setHelpfulCount] = useState(review.helpful || 0);
  const [hasVoted, setHasVoted] = useState(false);

  const isLong = review.review?.length > 200;
  const displayText = isExpanded || !isLong
    ? review.review
    : truncateText(review.review, 200);

  const handleHelpful = () => {
    if (hasVoted) return;
    setHelpfulCount((c) => c + 1);
    setHasVoted(true);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
      className="bg-white rounded-2xl p-5 border border-gray-100 hover:border-gray-200 transition-colors"
    >
      <div className="flex items-start gap-3">
        {/* Avatar */}
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FF6B9D] to-[#6C5CE7] flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
          {getInitials(review.name)}
        </div>

        <div className="flex-1 min-w-0">
          {/* Header */}
          <div className="flex items-start justify-between gap-2">
            <div>
              <div className="flex items-center gap-1.5">
                <p className="font-bold text-gray-900 text-sm">{review.name}</p>
                {review.verified && (
                  <span className="text-[10px] font-semibold text-green-600 bg-green-50 px-1.5 py-0.5 rounded flex items-center gap-0.5">
                    <span>✓</span> Verified
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-400">{review.location}</p>
            </div>
            <p className="text-xs text-gray-400 flex-shrink-0">
              {formatDate(review.date, { month: 'short', day: 'numeric', year: 'numeric' })}
            </p>
          </div>

          {/* Stars */}
          <StarRating rating={review.rating} size="xs" className="my-1.5" />

          {/* Title */}
          {review.title && (
            <p className="font-bold text-gray-800 text-sm mb-1">{review.title}</p>
          )}

          {/* Review text */}
          <p className="text-sm text-gray-600 leading-relaxed">
            {displayText}
          </p>
          {isLong && (
            <button
              onClick={() => setIsExpanded((p) => !p)}
              className="text-xs font-semibold text-[#6C5CE7] hover:text-[#FF6B9D] transition-colors mt-1"
            >
              {isExpanded ? 'Show Less' : 'Read More'}
            </button>
          )}

          {/* Product reviewed */}
          {review.product && (
            <p className="text-xs text-gray-400 mt-2">
              Reviewed: <span className="text-[#6C5CE7] font-medium">{review.product}</span>
            </p>
          )}

          {/* Helpful */}
          <div className="flex items-center gap-4 mt-3 pt-3 border-t border-gray-100">
            <button
              onClick={handleHelpful}
              disabled={hasVoted}
              className={`flex items-center gap-1 text-xs transition-colors ${
                hasVoted ? 'text-[#FF6B9D]' : 'text-gray-400 hover:text-[#FF6B9D]'
              }`}
            >
              <svg className="w-3.5 h-3.5" fill={hasVoted ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2.5" />
              </svg>
              Helpful ({helpfulCount})
            </button>
            <button className="text-xs text-gray-400 hover:text-red-500 transition-colors">
              Report
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}