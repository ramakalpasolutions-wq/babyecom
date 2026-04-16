// src/app/(shop)/products/loading.js
'use client';

import Skeleton from '@/components/ui/Skeleton/Skeleton';
import styles from '@/components/product/ProductGrid/ProductGrid.module.css';

/**
 * Loading state for the products listing page
 * Shows skeleton placeholders for filters and product grid
 */
export default function ProductsLoading() {
  return (
    <div className="min-h-screen bg-[var(--color-bg-secondary)]">
      {/* Breadcrumb skeleton */}
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center gap-2">
          <Skeleton width={60} height={16} borderRadius={4} />
          <Skeleton width={16} height={16} borderRadius={4} />
          <Skeleton width={80} height={16} borderRadius={4} />
        </div>
      </div>

      <div className="container mx-auto px-4 pb-12">
        <div className="flex gap-8">
          {/* Sidebar skeleton */}
          <aside className="hidden lg:block w-[280px] flex-shrink-0">
            <div className="bg-white rounded-2xl p-6 space-y-6">
              {/* Filter header */}
              <div className="flex items-center justify-between">
                <Skeleton width={80} height={24} borderRadius={6} />
                <Skeleton width={60} height={20} borderRadius={4} />
              </div>

              {/* Category filter */}
              <div className="space-y-3">
                <Skeleton width={100} height={20} borderRadius={4} />
                {Array.from({ length: 6 }).map((_, i) => (
                  <div key={`cat-${i}`} className="flex items-center gap-2">
                    <Skeleton width={18} height={18} borderRadius={4} />
                    <Skeleton width={`${60 + Math.random() * 40}%`} height={16} borderRadius={4} />
                  </div>
                ))}
              </div>

              {/* Price filter */}
              <div className="space-y-3">
                <Skeleton width={80} height={20} borderRadius={4} />
                <Skeleton width="100%" height={8} borderRadius={4} />
                <div className="flex justify-between">
                  <Skeleton width={50} height={16} borderRadius={4} />
                  <Skeleton width={50} height={16} borderRadius={4} />
                </div>
              </div>

              {/* Brand filter */}
              <div className="space-y-3">
                <Skeleton width={70} height={20} borderRadius={4} />
                {Array.from({ length: 5 }).map((_, i) => (
                  <div key={`brand-${i}`} className="flex items-center gap-2">
                    <Skeleton width={18} height={18} borderRadius={4} />
                    <Skeleton width={`${50 + Math.random() * 50}%`} height={16} borderRadius={4} />
                  </div>
                ))}
              </div>

              {/* Color filter */}
              <div className="space-y-3">
                <Skeleton width={60} height={20} borderRadius={4} />
                <div className="flex flex-wrap gap-2">
                  {Array.from({ length: 8 }).map((_, i) => (
                    <Skeleton key={`color-${i}`} width={32} height={32} borderRadius={999} />
                  ))}
                </div>
              </div>

              {/* Rating filter */}
              <div className="space-y-3">
                <Skeleton width={70} height={20} borderRadius={4} />
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={`rating-${i}`} className="flex items-center gap-2">
                    <Skeleton width={18} height={18} borderRadius={4} />
                    <Skeleton width={100} height={16} borderRadius={4} />
                  </div>
                ))}
              </div>
            </div>
          </aside>

          {/* Main content skeleton */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="bg-white rounded-2xl p-4 mb-6 flex items-center justify-between">
              <Skeleton width={120} height={20} borderRadius={4} />
              <div className="flex items-center gap-4">
                <Skeleton width={150} height={40} borderRadius={8} />
                <div className="flex gap-2">
                  <Skeleton width={40} height={40} borderRadius={8} />
                  <Skeleton width={40} height={40} borderRadius={8} />
                </div>
              </div>
            </div>

            {/* Active filters */}
            <div className="flex flex-wrap gap-2 mb-6">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={`filter-${i}`} width={100} height={32} borderRadius={16} />
              ))}
            </div>

            {/* Product grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={`product-${i}`} className="bg-white rounded-2xl overflow-hidden">
                  <Skeleton width="100%" height={250} borderRadius={0} />
                  <div className="p-4 space-y-3">
                    <Skeleton width="60%" height={14} borderRadius={4} />
                    <Skeleton width="90%" height={18} borderRadius={4} />
                    <Skeleton width="40%" height={14} borderRadius={4} />
                    <div className="flex items-center gap-2">
                      <Skeleton width={80} height={22} borderRadius={4} />
                      <Skeleton width={60} height={16} borderRadius={4} />
                    </div>
                    <Skeleton width="100%" height={40} borderRadius={10} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}