'use client';

/**
 * TopBar Component
 * Announcement ticker with sliding messages
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { ANNOUNCEMENT_MESSAGES } from '@/lib/constants';

export default function TopBar() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const intervalRef = useRef(null);

  // Auto-rotate messages
  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % ANNOUNCEMENT_MESSAGES.length);
    }, 4000);

    return () => clearInterval(intervalRef.current);
  }, []);

  if (!isVisible) return null;

  return (
    <div className="relative bg-gradient-to-r from-[#FF6B9D] via-[#6C5CE7] to-[#FF6B9D] bg-[length:200%_100%] animate-gradient-x text-white text-sm py-2 px-4">
      {/* Sliding announcement messages */}
      <div className="max-w-7xl mx-auto flex items-center justify-center relative">
        {/* Left decorative elements */}
        <div className="hidden md:flex items-center gap-4 absolute left-0">
          <Link
            href="/track-order"
            className="text-white/90 hover:text-white transition-colors text-xs font-medium hover:underline"
          >
            Track Order
          </Link>
          <span className="text-white/50">|</span>
          <Link
            href="/help"
            className="text-white/90 hover:text-white transition-colors text-xs font-medium hover:underline"
          >
            Help
          </Link>
        </div>

        {/* Animated message */}
        <div className="overflow-hidden h-6 flex items-center">
          <AnimatePresence mode="wait">
            <motion.p
              key={currentIndex}
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              transition={{ duration: 0.4, ease: 'easeInOut' }}
              className="text-center font-medium text-xs md:text-sm whitespace-nowrap"
            >
              {ANNOUNCEMENT_MESSAGES[currentIndex]}
            </motion.p>
          </AnimatePresence>
        </div>

        {/* Right: message dots + close */}
        <div className="hidden md:flex items-center gap-3 absolute right-0">
          {/* Dot indicators */}
          <div className="flex gap-1">
            {ANNOUNCEMENT_MESSAGES.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${
                  i === currentIndex ? 'bg-white scale-125' : 'bg-white/50 hover:bg-white/70'
                }`}
                aria-label={`Announcement ${i + 1}`}
              />
            ))}
          </div>

          {/* Close button */}
          <button
            onClick={() => setIsVisible(false)}
            className="text-white/70 hover:text-white transition-colors ml-2"
            aria-label="Close announcement bar"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M18 6L6 18M6 6l12 12" />
            </svg>
          </button>
        </div>
      </div>

      {/* Shimmer effect overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.05) 50%, transparent 100%)',
          animation: 'shimmer 3s infinite',
        }}
      />
    </div>
  );
}