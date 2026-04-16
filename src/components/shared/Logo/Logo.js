'use client';

/**
 * Logo Component
 * BabyBliss logo with optional variant (default/light/dark)
 */

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function Logo({ variant = 'default', href = '/', className = '' }) {
  const isLight = variant === 'light';

  return (
    <Link href={href} className={`inline-flex items-center gap-2 group ${className}`} aria-label="BabyBliss - Home">
      {/* Icon mark */}
      <motion.div
        whileHover={{ rotate: [0, -10, 10, -5, 0], scale: 1.05 }}
        transition={{ duration: 0.5 }}
        className="relative w-9 h-9 flex-shrink-0"
      >
        {/* Background circle */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#FF6B9D] to-[#6C5CE7] group-hover:scale-110 transition-transform duration-300" />
        {/* Baby emoji */}
        <div className="absolute inset-0 flex items-center justify-center text-lg">
          👶
        </div>
      </motion.div>

      {/* Wordmark */}
      <div className="flex flex-col leading-none">
        <span
          className={`text-xl font-bold tracking-tight ${
            isLight ? 'text-white' : 'text-gray-900'
          }`}
          style={{ fontFamily: "'Fredoka', sans-serif" }}
        >
          Baby<span className="text-[#FF6B9D]">Bliss</span>
        </span>
        <span className={`text-[9px] font-semibold tracking-[0.15em] uppercase ${
          isLight ? 'text-white/60' : 'text-gray-400'
        }`}>
          Premium Baby Store
        </span>
      </div>
    </Link>
  );
}