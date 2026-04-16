// src/components/product/ReviewCard/ReviewForm.js
'use client';

/**
 * ReviewForm Component
 * Form to submit a product review with star rating
 */

import { useState } from 'react';
import { motion } from 'framer-motion';

export default function ReviewForm({ productId, onSubmit, onCancel }) {
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [title, setTitle] = useState('');
  const [review, setReview] = useState('');
  const [name, setName] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!rating) errs.rating = 'Please select a rating';
    if (!name.trim()) errs.name = 'Name is required';
    if (!title.trim()) errs.title = 'Review title is required';
    if (review.trim().length < 20) errs.review = 'Review must be at least 20 characters';
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200));
    setIsSubmitting(false);
    onSubmit?.({ productId, rating, title, review, name });
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="bg-[#FFF8FA] rounded-2xl p-6 border border-pink-100"
    >
      <h3 className="text-base font-bold text-gray-900 mb-4">Write Your Review</h3>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Star Rating */}
        <div>
          <label className="text-sm font-semibold text-gray-700 block mb-2">
            Your Rating *
          </label>
          <div className="flex gap-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoveredRating(star)}
                onMouseLeave={() => setHoveredRating(0)}
                className="text-3xl transition-transform hover:scale-110"
              >
                <span className={star <= (hoveredRating || rating) ? 'text-[#FECA57]' : 'text-gray-300'}>
                  ★
                </span>
              </button>
            ))}
            {rating > 0 && (
              <span className="ml-2 text-sm text-gray-500 self-center">
                {['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'][rating]}
              </span>
            )}
          </div>
          {errors.rating && <p className="text-red-500 text-xs mt-1">{errors.rating}</p>}
        </div>

        {/* Name */}
        <div>
          <label className="text-sm font-semibold text-gray-700 block mb-1">Your Name *</label>
          <input
            type="text"
            value={name}
            onChange={(e) => { setName(e.target.value); setErrors((p) => ({ ...p, name: '' })); }}
            placeholder="Enter your name"
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#FF6B9D] transition-colors"
          />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
        </div>

        {/* Title */}
        <div>
          <label className="text-sm font-semibold text-gray-700 block mb-1">Review Title *</label>
          <input
            type="text"
            value={title}
            onChange={(e) => { setTitle(e.target.value); setErrors((p) => ({ ...p, title: '' })); }}
            placeholder="Summarize your review"
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#FF6B9D] transition-colors"
          />
          {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
        </div>

        {/* Review */}
        <div>
          <label className="text-sm font-semibold text-gray-700 block mb-1">Your Review *</label>
          <textarea
            value={review}
            onChange={(e) => { setReview(e.target.value); setErrors((p) => ({ ...p, review: '' })); }}
            placeholder="Share your experience with this product..."
            rows={4}
            className="w-full px-4 py-2.5 rounded-xl border border-gray-200 text-sm outline-none focus:border-[#FF6B9D] transition-colors resize-none"
          />
          <div className="flex justify-between mt-1">
            {errors.review && <p className="text-red-500 text-xs">{errors.review}</p>}
            <p className="text-xs text-gray-400 ml-auto">{review.length}/500</p>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <motion.button
            type="submit"
            disabled={isSubmitting}
            whileTap={{ scale: 0.97 }}
            className="flex-1 py-3 bg-gradient-to-r from-[#FF6B9D] to-[#6C5CE7] text-white font-bold rounded-xl hover:opacity-90 transition-opacity disabled:opacity-60 flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Submitting...</>
            ) : (
              'Submit Review'
            )}
          </motion.button>
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-3 border border-gray-200 text-gray-600 font-semibold rounded-xl hover:bg-gray-50 transition-colors"
          >
            Cancel
          </button>
        </div>
      </form>
    </motion.div>
  );
}