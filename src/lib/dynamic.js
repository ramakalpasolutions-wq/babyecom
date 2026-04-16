// src/lib/dynamic.js
'use client';

/**
 * Dynamic import utilities for code splitting
 * Wraps Next.js dynamic import with loading states
 */

import dynamic from 'next/dynamic';
import { Skeleton } from '@/components/ui/Skeleton/Skeleton';
import LoadingSpinner from '@/components/ui/LoadingSpinner/LoadingSpinner';

/**
 * Lazy load a component with a skeleton loader
 */
export function lazyLoad(importFn, options = {}) {
  const {
    loading: LoadingComponent,
    ssr = false,
    skeletonHeight = 200,
    skeletonWidth = '100%',
  } = options;

  return dynamic(importFn, {
    ssr,
    loading: LoadingComponent
      ? () => <LoadingComponent />
      : () => (
          <Skeleton
            width={skeletonWidth}
            height={skeletonHeight}
            borderRadius={12}
          />
        ),
  });
}

/**
 * Lazy load with spinner
 */
export function lazyLoadWithSpinner(importFn, options = {}) {
  const { ssr = false, text = 'Loading...' } = options;

  return dynamic(importFn, {
    ssr,
    loading: () => (
      <div className="flex items-center justify-center py-12">
        <LoadingSpinner size="md" text={text} />
      </div>
    ),
  });
}

/**
 * Pre-defined lazy components for heavy sections
 */
export const LazyHeroSlider = lazyLoad(
  () => import('@/components/home/HeroSlider/HeroSlider'),
  { skeletonHeight: 500, ssr: false }
);

export const LazyProductCarousel = lazyLoad(
  () => import('@/components/product/ProductCarousel/ProductCarousel'),
  { skeletonHeight: 400, ssr: false }
);

export const LazyTestimonialSection = lazyLoad(
  () => import('@/components/home/TestimonialSection/TestimonialSection'),
  { skeletonHeight: 400, ssr: false }
);

export const LazyBrandShowcase = lazyLoad(
  () => import('@/components/home/BrandShowcase/BrandShowcase'),
  { skeletonHeight: 200, ssr: false }
);

export const LazyNewsletterSection = lazyLoad(
  () => import('@/components/home/NewsletterSection/NewsletterSection'),
  { skeletonHeight: 300, ssr: false }
);

export const LazyBlogSection = lazyLoad(
  () => import('@/components/home/BlogSection/BlogSection'),
  { skeletonHeight: 350, ssr: false }
);

export const LazyQuickView = lazyLoad(
  () => import('@/components/product/QuickView/QuickView'),
  { skeletonHeight: 400, ssr: false }
);

export const LazyFilterSidebar = lazyLoad(
  () => import('@/components/layout/Sidebar/FilterSidebar'),
  { skeletonHeight: 600, ssr: false }
);

export const LazyConfetti = lazyLoad(
  () => import('@/components/effects/Confetti/Confetti'),
  { ssr: false, skeletonHeight: 0 }
);