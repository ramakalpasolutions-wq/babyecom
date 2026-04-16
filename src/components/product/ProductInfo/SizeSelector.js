// src/components/product/ProductInfo/SizeSelector.js
'use client';

/**
 * SizeSelector Component
 * Size selection with availability indicators
 */

import { motion } from 'framer-motion';
import Link from 'next/link';

export default function SizeSelector({ sizes = [], selectedSize, onSelect }) {
  if (!sizes.length) return null;

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <p className="text-sm font-bold text-gray-900 uppercase tracking-wider">
          Size:{' '}
          <span className="text-[#FF6B9D] font-semibold normal-case">
            {selectedSize || 'Select a size'}
          </span>
        </p>
        <Link
          href="/size-guide"
          className="text-xs text-[#6C5CE7] hover:underline font-medium"
        >
          Size Guide →
        </Link>
      </div>

      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => {
          const isSelected = selectedSize === size;
          return (
            <motion.button
              key={size}
              onClick={() => onSelect(size)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className={`relative min-w-[52px] h-10 px-3 rounded-xl text-sm font-semibold border-2 transition-all duration-200 ${
                isSelected
                  ? 'bg-[#FF6B9D] text-white border-[#FF6B9D] shadow-lg shadow-pink-200'
                  : 'border-gray-200 text-gray-700 hover:border-[#FF6B9D] hover:text-[#FF6B9D] bg-white'
              }`}
            >
              {size}
              {isSelected && (
                <motion.div
                  layoutId="sizeSelected"
                  className="absolute inset-0 rounded-xl border-2 border-[#FF6B9D]"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}