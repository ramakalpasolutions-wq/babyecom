// src/components/product/ProductInfo/QuantitySelector.js
'use client';

/**
 * QuantitySelector Component
 * Animated quantity counter with min/max limits
 */

import { motion } from 'framer-motion';

export default function QuantitySelector({
  quantity,
  onIncrease,
  onDecrease,
  min = 1,
  max = 10,
  stockCount,
}) {
  const effectiveMax = stockCount ? Math.min(max, stockCount) : max;

  return (
    <div>
      <p className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-2">
        Quantity
      </p>

      <div className="flex items-center gap-3">
        {/* Counter control */}
        <div className="flex items-center border-2 border-gray-200 rounded-xl overflow-hidden hover:border-[#FF6B9D] transition-colors">
          <motion.button
            onClick={onDecrease}
            disabled={quantity <= min}
            whileTap={{ scale: 0.9 }}
            className="w-11 h-11 flex items-center justify-center text-gray-600 hover:bg-gray-100 hover:text-[#FF6B9D] transition-colors font-bold text-lg disabled:opacity-40 disabled:cursor-not-allowed"
            aria-label="Decrease quantity"
          >
            −
          </motion.button>

          <motion.span
            key={quantity}
            initial={{ scale: 1.2, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-12 text-center font-bold text-gray-900 text-base"
          >
            {quantity}
          </motion.span>

          <motion.button
            onClick={onIncrease}
            disabled={quantity >= effectiveMax}
            whileTap={{ scale: 0.9 }}
            className="w-11 h-11 flex items-center justify-center text-gray-600 hover:bg-gray-100 hover:text-[#FF6B9D] transition-colors font-bold text-lg disabled:opacity-40 disabled:cursor-not-allowed"
            aria-label="Increase quantity"
          >
            +
          </motion.button>
        </div>

        {/* Stock info */}
        {stockCount && stockCount <= 10 && (
          <motion.p
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-sm font-semibold text-orange-500"
          >
            Only {stockCount} left!
          </motion.p>
        )}
      </div>
    </div>
  );
}