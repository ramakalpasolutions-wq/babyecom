// src/components/product/ProductGallery/ImageThumbStrip.js
'use client';

/**
 * ImageThumbStrip Component
 * Vertical thumbnail strip for product gallery
 */

import { motion } from 'framer-motion';

const CATEGORY_EMOJIS = {
  'Clothing': '👕', 'Toys & Games': '🧸', 'Feeding & Nursing': '🍼',
  'Diapering': '🧷', 'Bath & Skin Care': '🛁', 'Footwear': '👟',
  'Gear & Safety': '🚗', 'Nursery': '🛏️', 'Health & Safety': '🏥',
  'Maternity': '🤰',
};

export default function ImageThumbStrip({
  images = [],
  activeIndex,
  onSelect,
  category = '',
}) {
  const emoji = CATEGORY_EMOJIS[category] || '🎁';
  const thumbCount = Math.max(images.length, 4);
  const thumbs = Array.from({ length: Math.min(thumbCount, 5) });

  return (
    <div className="flex flex-col gap-2.5">
      {thumbs.map((_, i) => (
        <motion.button
          key={i}
          onClick={() => onSelect(i)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          className={`relative w-16 h-16 md:w-20 md:h-20 rounded-xl overflow-hidden border-2 transition-all duration-200 flex-shrink-0 ${
            activeIndex === i
              ? 'border-[#FF6B9D] shadow-lg shadow-pink-200'
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          {/* Thumbnail image / emoji */}
          <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-50 flex items-center justify-center text-2xl">
            {emoji}
          </div>

          {/* Active indicator overlay */}
          {activeIndex === i && (
            <motion.div
              layoutId="activeThumb"
              className="absolute inset-0 bg-[#FF6B9D]/10 border-2 border-[#FF6B9D] rounded-xl"
            />
          )}
        </motion.button>
      ))}
    </div>
  );
}