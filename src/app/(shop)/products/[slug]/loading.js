// src/app/(shop)/products/[slug]/loading.js
'use client';

import Skeleton from '@/components/ui/Skeleton/Skeleton';

/**
 * Loading state for the product detail page
 * Shows skeleton layout matching the actual product page structure
 */
export default function ProductDetailLoading() {
  return (
    <main className="min-h-screen bg-white">
      {/* Breadcrumb skeleton */}
      <div className="bg-[var(--color-bg-secondary)] border-b border-gray-100">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-2">
            <Skeleton width={50} height={16} borderRadius={4} />
            <Skeleton width={12} height={16} borderRadius={4} />
            <Skeleton width={70} height={16} borderRadius={4} />
            <Skeleton width={12} height={16} borderRadius={4} />
            <Skeleton width={90} height={16} borderRadius={4} />
            <Skeleton width={12} height={16} borderRadius={4} />
            <Skeleton width={150} height={16} borderRadius={4} />
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="container mx-auto px-4 py-8 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Gallery skeleton */}
          <div>
            <div className="aspect-square rounded-2xl overflow-hidden mb-4">
              <Skeleton width="100%" height="100%" borderRadius={16} />
            </div>
            <div className="flex gap-3">
              {Array.from({ length: 5 }).map((_, i) => (
                <Skeleton
                  key={i}
                  width={80}
                  height={80}
                  borderRadius={12}
                />
              ))}
            </div>
          </div>

          {/* Product info skeleton */}
          <div className="space-y-5">
            {/* Brand */}
            <Skeleton width={80} height={18} borderRadius={4} />

            {/* Title */}
            <Skeleton width="85%" height={32} borderRadius={6} />
            <Skeleton width="60%" height={32} borderRadius={6} />

            {/* Rating */}
            <div className="flex items-center gap-3">
              <Skeleton width={120} height={20} borderRadius={4} />
              <Skeleton width={2} height={20} borderRadius={1} />
              <Skeleton width={80} height={20} borderRadius={4} />
            </div>

            {/* Price */}
            <div className="flex items-center gap-3">
              <Skeleton width={120} height={36} borderRadius={6} />
              <Skeleton width={80} height={24} borderRadius={4} />
              <Skeleton width={60} height={28} borderRadius={14} />
            </div>

            {/* Separator */}
            <Skeleton width="100%" height={1} borderRadius={0} />

            {/* Description */}
            <div className="space-y-2">
              <Skeleton width="100%" height={16} borderRadius={4} />
              <Skeleton width="92%" height={16} borderRadius={4} />
              <Skeleton width="78%" height={16} borderRadius={4} />
            </div>

            {/* Separator */}
            <Skeleton width="100%" height={1} borderRadius={0} />

            {/* Size selector */}
            <div className="space-y-3">
              <Skeleton width={60} height={20} borderRadius={4} />
              <div className="flex gap-3">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Skeleton key={i} width={48} height={48} borderRadius={10} />
                ))}
              </div>
            </div>

            {/* Color selector */}
            <div className="space-y-3">
              <Skeleton width={60} height={20} borderRadius={4} />
              <div className="flex gap-3">
                {Array.from({ length: 4 }).map((_, i) => (
                  <Skeleton key={i} width={36} height={36} borderRadius={999} />
                ))}
              </div>
            </div>

            {/* Quantity */}
            <div className="space-y-3">
              <Skeleton width={70} height={20} borderRadius={4} />
              <Skeleton width={140} height={48} borderRadius={12} />
            </div>

            {/* Action buttons */}
            <div className="flex gap-3 pt-4">
              <Skeleton width="50%" height={56} borderRadius={14} />
              <Skeleton width="50%" height={56} borderRadius={14} />
            </div>

            {/* Wishlist and share */}
            <div className="flex gap-4">
              <Skeleton width={140} height={20} borderRadius={4} />
              <Skeleton width={100} height={20} borderRadius={4} />
            </div>

            {/* Delivery info */}
            <div className="bg-[var(--color-bg-secondary)] rounded-xl p-4 space-y-3">
              <div className="flex items-center gap-3">
                <Skeleton width={24} height={24} borderRadius={6} />
                <Skeleton width={200} height={18} borderRadius={4} />
              </div>
              <div className="flex items-center gap-3">
                <Skeleton width={24} height={24} borderRadius={6} />
                <Skeleton width={160} height={18} borderRadius={4} />
              </div>
              <div className="flex items-center gap-3">
                <Skeleton width={24} height={24} borderRadius={6} />
                <Skeleton width={180} height={18} borderRadius={4} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs skeleton */}
      <div className="bg-[var(--color-bg-secondary)] py-8">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-2xl p-6">
            <div className="flex gap-6 border-b border-gray-100 pb-4 mb-6">
              {Array.from({ length: 3 }).map((_, i) => (
                <Skeleton key={i} width={100} height={24} borderRadius={4} />
              ))}
            </div>
            <div className="space-y-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <Skeleton
                  key={i}
                  width={`${70 + Math.random() * 30}%`}
                  height={16}
                  borderRadius={4}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Related products skeleton */}
      <div className="container mx-auto px-4 py-12">
        <Skeleton width={200} height={28} borderRadius={6} className="mb-2" />
        <Skeleton width={260} height={18} borderRadius={4} className="mb-8" />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="bg-white rounded-2xl overflow-hidden border border-gray-100">
              <Skeleton width="100%" height={220} borderRadius={0} />
              <div className="p-4 space-y-2">
                <Skeleton width="50%" height={14} borderRadius={4} />
                <Skeleton width="80%" height={18} borderRadius={4} />
                <div className="flex gap-2">
                  <Skeleton width={70} height={20} borderRadius={4} />
                  <Skeleton width={50} height={16} borderRadius={4} />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}