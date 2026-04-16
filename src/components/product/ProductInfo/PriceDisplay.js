// src/components/product/ProductInfo/PriceDisplay.js
'use client';

/**
 * PriceDisplay Component
 * Animated price with sale price, original, and savings
 */

import { motion } from 'framer-motion';
import { formatPrice } from '@/lib/utils';

export default function PriceDisplay({ price, originalPrice, discount }) {
  const savings = originalPrice - price;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="space-y-1"
    >
      <div className="flex items-baseline gap-3 flex-wrap">
        {/* Sale price */}
        <span className="text-3xl font-bold text-gray-900">
          {formatPrice(price)}
        </span>

        {/* Original price */}
        {originalPrice > price && (
          <span className="text-lg text-gray-400 line-through">
            {formatPrice(originalPrice)}
          </span>
        )}

        {/* Discount badge */}
        {discount > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 400, damping: 20, delay: 0.2 }}
            className="bg-green-100 text-green-700 text-sm font-bold px-3 py-1 rounded-full"
          >
            {discount}% off
          </motion.span>
        )}
      </div>

      {/* Savings */}
      {savings > 0 && (
        <p className="text-sm font-medium text-green-600">
          You save {formatPrice(savings)}!
        </p>
      )}

      {/* Inclusive of taxes */}
      <p className="text-xs text-gray-400">Inclusive of all taxes</p>
    </motion.div>
  );
}