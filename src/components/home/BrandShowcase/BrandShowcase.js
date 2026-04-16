'use client';

/**
 * BrandShowcase Component
 * Infinite auto-scroll brand logos in 2 rows, opposite directions
 */

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import RevealOnScroll from '@/components/effects/RevealOnScroll/RevealOnScroll';
import { getFeaturedBrands, getAllBrands } from '@/data/brands';
import styles from './BrandShowcase.module.css';

const allBrands = getAllBrands();
// Split into two rows
const row1 = allBrands.slice(0, 10);
const row2 = allBrands.slice(10, 20);

// Duplicate for seamless loop
const row1Loop = [...row1, ...row1];
const row2Loop = [...row2, ...row2];

function BrandLogo({ brand }) {
  return (
    <motion.div
      whileHover={{ scale: 1.08, filter: 'grayscale(0%) brightness(1)' }}
      className="flex-shrink-0 flex items-center justify-center w-36 h-20 mx-4 bg-white rounded-2xl border border-gray-100 px-4 transition-all duration-300 cursor-pointer"
      style={{ filter: 'grayscale(100%) brightness(0.8)' }}
      title={brand.name}
    >
      {/* Logo placeholder - in production, use next/image with brand.logo */}
      <div className="text-center">
        <p className="font-bold text-gray-700 text-sm" style={{ fontFamily: "'Fredoka', sans-serif" }}>
          {brand.name}
        </p>
        <p className="text-[9px] text-gray-400 mt-0.5">{brand.productCount}+ products</p>
      </div>
    </motion.div>
  );
}

function InfiniteRow({ brands, direction = 'left', duration = 30 }) {
  return (
    <div className="overflow-hidden relative">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-[#FFF8FA] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-[#FFF8FA] to-transparent z-10 pointer-events-none" />

      <motion.div
        className="flex items-center py-3"
        animate={{
          x: direction === 'left' ? [0, '-50%'] : ['-50%', '0%'],
        }}
        transition={{
          duration,
          repeat: Infinity,
          ease: 'linear',
          repeatType: 'loop',
        }}
      >
        {brands.map((brand, i) => (
          <BrandLogo key={`${brand.id}-${i}`} brand={brand} />
        ))}
      </motion.div>
    </div>
  );
}

export default function BrandShowcase() {
  return (
    <section className="py-14 bg-[#FFF8FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 mb-8">
        <RevealOnScroll animation="fadeUp">
          <div className="text-center">
            <span className="text-xs font-bold text-[#00D2A0] uppercase tracking-widest">
              Trusted Brands
            </span>
            <h2
              className="text-3xl md:text-4xl font-bold text-gray-900 mt-1"
              style={{ fontFamily: "'Fredoka', sans-serif" }}
            >
              500+ Brands You Trust
            </h2>
            <p className="text-gray-500 text-sm mt-2">
              Shop from the world&apos;s most loved baby and kids brands
            </p>
          </div>
        </RevealOnScroll>
      </div>

      {/* Row 1 - Scroll Left */}
      <InfiniteRow brands={row1Loop} direction="left" duration={25} />

      {/* Row 2 - Scroll Right */}
      <InfiniteRow brands={row2Loop} direction="right" duration={30} />
    </section>
  );
}