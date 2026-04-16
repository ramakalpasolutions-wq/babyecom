// src/components/product/ProductGallery/ProductGallery.js
'use client';

/**
 * ProductGallery Component
 * Main product image gallery with zoom, thumbnails, and lightbox
 */

import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ImageZoom from './ImageZoom';
import ImageThumbStrip from './ImageThumbStrip';
import styles from './ProductGallery.module.css';

const CATEGORY_EMOJIS = {
  'Clothing': '👕', 'Toys & Games': '🧸', 'Feeding & Nursing': '🍼',
  'Diapering': '🧷', 'Bath & Skin Care': '🛁', 'Footwear': '👟',
  'Gear & Safety': '🚗', 'Nursery': '🛏️', 'Health & Safety': '🏥', 'Maternity': '🤰',
};

export default function ProductGallery({ product }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [direction, setDirection] = useState(1);

  const category = product?.category || '';
  const emoji = CATEGORY_EMOJIS[category] || '🎁';
  const imageCount = Math.max(product?.images?.length || 0, 4);
  const totalImages = Math.min(imageCount, 5);

  const goTo = useCallback((index) => {
    setDirection(index > activeIndex ? 1 : -1);
    setActiveIndex(index);
  }, [activeIndex]);

  const goPrev = () => goTo(Math.max(0, activeIndex - 1));
  const goNext = () => goTo(Math.min(totalImages - 1, activeIndex + 1));

  const slideVariants = {
    enter: (dir) => ({ x: dir > 0 ? 100 : -100, opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? -100 : 100, opacity: 0 }),
  };

  return (
    <>
      <div className={styles.galleryContainer}>
        {/* Thumbnail strip */}
        <div className="hidden sm:block">
          <ImageThumbStrip
            images={product?.images || []}
            activeIndex={activeIndex}
            onSelect={goTo}
            category={category}
          />
        </div>

        {/* Main image area */}
        <div className="flex-1 relative">
          {/* Badges */}
          <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
            {product?.isNew && (
              <span className="bg-[#00D2A0] text-white text-xs font-bold px-3 py-1 rounded-full">NEW</span>
            )}
            {product?.isBestseller && (
              <span className="bg-[#FECA57] text-gray-800 text-xs font-bold px-3 py-1 rounded-full">BESTSELLER</span>
            )}
            {product?.discount > 0 && (
              <span className="bg-[#FF6B6B] text-white text-xs font-bold px-3 py-1 rounded-full">
                {product.discount}% OFF
              </span>
            )}
          </div>

          {/* Wishlist button */}
          <button
            className="absolute top-4 right-4 z-10 w-10 h-10 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-red-50 transition-colors group"
            aria-label="Add to wishlist"
          >
            <svg className="w-5 h-5 text-gray-400 group-hover:text-red-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.8}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </button>

          {/* Main image with zoom */}
          <AnimatePresence custom={direction} mode="wait">
            <motion.div
              key={activeIndex}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <ImageZoom
                emoji={emoji}
                alt={product?.name || 'Product image'}
                className="w-full"
              />
            </motion.div>
          </AnimatePresence>

          {/* Navigation arrows */}
          {activeIndex > 0 && (
            <button
              onClick={goPrev}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors"
              aria-label="Previous image"
            >
              <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}
          {activeIndex < totalImages - 1 && (
            <button
              onClick={goNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 bg-white rounded-full shadow-md flex items-center justify-center hover:bg-gray-50 transition-colors"
              aria-label="Next image"
            >
              <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}

          {/* Expand / lightbox button */}
          <button
            onClick={() => setIsLightboxOpen(true)}
            className="absolute bottom-3 right-3 z-10 w-9 h-9 bg-white/90 backdrop-blur-sm rounded-xl shadow flex items-center justify-center hover:bg-white transition-colors"
            aria-label="View full image"
          >
            <svg className="w-4 h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
            </svg>
          </button>

          {/* Dot indicators */}
          <div className="flex gap-1.5 justify-center mt-3 sm:hidden">
            {Array.from({ length: totalImages }, (_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`h-1.5 rounded-full transition-all ${
                  i === activeIndex ? 'w-5 bg-[#FF6B9D]' : 'w-1.5 bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {isLightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4"
            onClick={() => setIsLightboxOpen(false)}
          >
            <button
              className="absolute top-4 right-4 text-white hover:text-gray-300 transition-colors"
              onClick={() => setIsLightboxOpen(false)}
              aria-label="Close lightbox"
            >
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.9 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-2xl w-full aspect-square rounded-3xl bg-gray-900 flex items-center justify-center text-[12rem]"
            >
              {emoji}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}