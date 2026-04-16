'use client';

/**
 * CartIcon Component
 * Shopping cart icon with animated item count badge
 */

import { useRef } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '@/store/cartStore';

export default function CartIcon() {
  const itemCount = useCartStore((s) => s.itemCount);
  const prevCount = useRef(itemCount);
  const didIncrease = itemCount > prevCount.current;
  prevCount.current = itemCount;

  return (
    <Link
      href="/cart"
      className="relative flex items-center justify-center w-10 h-10 rounded-xl hover:bg-gray-100 transition-colors group"
      aria-label={`Shopping cart with ${itemCount} items`}
    >
      {/* Cart icon */}
      <motion.div
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="relative"
      >
        <svg
          className="w-6 h-6 text-gray-700 group-hover:text-[#FF6B9D] transition-colors"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={1.8}
            d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
          />
        </svg>

        {/* Count badge */}
        <AnimatePresence mode="wait">
          {itemCount > 0 && (
            <motion.span
              key={itemCount}
              initial={didIncrease ? { scale: 1.5, y: -4 } : { scale: 0 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0 }}
              transition={{ type: 'spring', stiffness: 500, damping: 25 }}
              className="absolute -top-2 -right-2 min-w-[18px] h-[18px] px-1 flex items-center justify-center bg-gradient-to-r from-[#FF6B9D] to-[#6C5CE7] text-white text-[10px] font-bold rounded-full leading-none shadow-md"
            >
              {itemCount > 99 ? '99+' : itemCount}
            </motion.span>
          )}
        </AnimatePresence>
      </motion.div>
    </Link>
  );
}