// src/components/product/ProductGrid/ProductGrid.js
'use client';

/**
 * ProductGrid Component
 * Grid/List view toggle with animated transitions and infinite scroll
 */

import { useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from '@/components/product/ProductCard/ProductCard';
import { Skeleton } from '@/components/ui/Skeleton/Skeleton';
import useInfiniteScroll from '@/hooks/useInfiniteScroll';
import styles from './ProductGrid.module.css';

// List view card variant
function ProductListCard({ product }) {
  return (
    <motion.article
      layout
      className="flex gap-4 bg-white rounded-2xl border border-gray-100 p-4 hover:shadow-lg hover:border-transparent transition-all group"
    >
      {/* Image */}
      <div className="w-36 h-36 flex-shrink-0 rounded-xl bg-gray-100 overflow-hidden">
        <div className="w-full h-full flex items-center justify-center text-5xl bg-gradient-to-br from-gray-100 to-gray-200 group-hover:scale-105 transition-transform">
          🎁
        </div>
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div>
          <p className="text-xs font-semibold text-[#6C5CE7] mb-0.5">{product.brand}</p>
          <h3 className="font-bold text-gray-900 text-base leading-snug mb-1 line-clamp-2">
            {product.name}
          </h3>
          <p className="text-sm text-gray-500 line-clamp-2">{product.shortDescription}</p>

          {/* Rating */}
          <div className="flex items-center gap-2 mt-2">
            <div className="flex text-[#FECA57] text-xs">
              {'★'.repeat(Math.floor(product.rating))}{'☆'.repeat(5 - Math.floor(product.rating))}
            </div>
            <span className="text-xs text-gray-400">({product.reviewCount})</span>
          </div>
        </div>

        <div className="flex items-center justify-between mt-2">
          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg text-gray-900">
              ₹{product.price.toLocaleString('en-IN')}
            </span>
            {product.originalPrice > product.price && (
              <>
                <span className="text-sm text-gray-400 line-through">
                  ₹{product.originalPrice.toLocaleString('en-IN')}
                </span>
                <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-md">
                  {product.discount}% off
                </span>
              </>
            )}
          </div>

          {/* Add to cart */}
          <button className="px-5 py-2 bg-gradient-to-r from-[#FF6B9D] to-[#6C5CE7] text-white text-sm font-bold rounded-xl hover:opacity-90 transition-opacity">
            Add to Cart
          </button>
        </div>
      </div>
    </motion.article>
  );
}

// Loading skeleton
function ProductSkeleton({ view }) {
  if (view === 'list') {
    return (
      <div className="flex gap-4 bg-white rounded-2xl border border-gray-100 p-4">
        <div className="w-36 h-36 rounded-xl skeleton flex-shrink-0" />
        <div className="flex-1 space-y-3">
          <div className="h-3 w-20 skeleton rounded" />
          <div className="h-5 w-3/4 skeleton rounded" />
          <div className="h-4 w-full skeleton rounded" />
          <div className="h-4 w-2/3 skeleton rounded" />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl overflow-hidden border border-gray-100">
      <div className="aspect-square skeleton" />
      <div className="p-4 space-y-2">
        <div className="h-3 w-16 skeleton rounded" />
        <div className="h-4 w-4/5 skeleton rounded" />
        <div className="h-3 w-24 skeleton rounded" />
        <div className="h-5 w-28 skeleton rounded" />
      </div>
    </div>
  );
}

// Empty state
function EmptyState({ onReset }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="col-span-full flex flex-col items-center justify-center py-20 text-center"
    >
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="text-6xl mb-4"
      >
        🔍
      </motion.div>
      <h3 className="text-xl font-bold text-gray-900 mb-2">No products found</h3>
      <p className="text-gray-500 mb-6 max-w-sm">
        Try adjusting your filters or search term to find what you&apos;re looking for.
      </p>
      <button
        onClick={onReset}
        className="px-6 py-3 bg-gradient-to-r from-[#FF6B9D] to-[#6C5CE7] text-white font-bold rounded-2xl hover:opacity-90 transition-opacity"
      >
        Clear All Filters
      </button>
    </motion.div>
  );
}

const gridVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.05 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  visible: {
    opacity: 1, y: 0, scale: 1,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function ProductGrid({
  products = [],
  view = 'grid',
  isLoading = false,
  hasMore = false,
  onLoadMore,
  onReset,
  totalCount = 0,
}) {
  const { sentinelRef } = useInfiniteScroll(
    useCallback(() => { if (hasMore && onLoadMore) onLoadMore(); }, [hasMore, onLoadMore]),
    { enabled: hasMore && !isLoading }
  );

  // Show skeletons
  if (isLoading && products.length === 0) {
    return (
      <div className={view === 'grid' ? styles.gridLayout : styles.listLayout}>
        {Array.from({ length: 8 }, (_, i) => (
          <ProductSkeleton key={i} view={view} />
        ))}
      </div>
    );
  }

  // Empty state
  if (!isLoading && products.length === 0) {
    return <EmptyState onReset={onReset} />;
  }

  return (
    <div>
      {/* Result count */}
      {totalCount > 0 && (
        <p className="text-sm text-gray-500 mb-4">
          Showing <span className="font-semibold text-gray-900">{products.length}</span> of{' '}
          <span className="font-semibold text-gray-900">{totalCount}</span> products
        </p>
      )}

      {/* Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={view}
          variants={gridVariants}
          initial="hidden"
          animate="visible"
          exit={{ opacity: 0, transition: { duration: 0.15 } }}
          className={view === 'grid' ? styles.gridLayout : styles.listLayout}
        >
          {products.map((product) => (
            <motion.div key={product.id} variants={itemVariants} layout>
              {view === 'list' ? (
                <ProductListCard product={product} />
              ) : (
                <ProductCard product={product} />
              )}
            </motion.div>
          ))}
        </motion.div>
      </AnimatePresence>

      {/* Load more skeleton */}
      {isLoading && products.length > 0 && (
        <div className={`mt-5 ${view === 'grid' ? styles.gridLayout : styles.listLayout}`}>
          {Array.from({ length: 4 }, (_, i) => (
            <ProductSkeleton key={i} view={view} />
          ))}
        </div>
      )}

      {/* Infinite scroll sentinel */}
      <div ref={sentinelRef} className="h-4 mt-8" aria-hidden="true" />

      {/* Manual load more button */}
      {hasMore && !isLoading && (
        <div className="text-center mt-6">
          <button
            onClick={onLoadMore}
            className="px-8 py-3 border-2 border-[#FF6B9D] text-[#FF6B9D] font-bold rounded-2xl hover:bg-[#FF6B9D] hover:text-white transition-all duration-300"
          >
            Load More Products
          </button>
        </div>
      )}
    </div>
  );
}