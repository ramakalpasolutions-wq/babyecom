'use client';

/**
 * ProductCarousel Component
 * Reusable Swiper-based product carousel
 */

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import ProductCard from '@/components/product/ProductCard/ProductCard';

export default function ProductCarousel({
  products = [],
  showNavigation = true,
  showPagination = false,
  autoplay = false,
  delay = 3000,
  slidesPerView = 4,
  title = '',
  viewAllHref = '/shop',
}) {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  if (!products.length) return null;

  return (
    <div className="relative">
      {/* Header if title provided */}
      {title && (
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Fredoka', sans-serif" }}>
            {title}
          </h3>
          {viewAllHref && (
            <a href={viewAllHref} className="text-sm font-semibold text-[#6C5CE7] hover:text-[#FF6B9D] transition-colors">
              View All →
            </a>
          )}
        </div>
      )}

      {/* Navigation buttons */}
      {showNavigation && (
        <>
          <button
            ref={prevRef}
            className="absolute -left-5 top-1/2 -translate-y-1/2 z-10 hidden md:flex w-10 h-10 rounded-full bg-white shadow-lg border border-gray-200 items-center justify-center text-gray-600 hover:text-[#FF6B9D] hover:border-[#FF6B9D] transition-all"
            aria-label="Previous"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            ref={nextRef}
            className="absolute -right-5 top-1/2 -translate-y-1/2 z-10 hidden md:flex w-10 h-10 rounded-full bg-white shadow-lg border border-gray-200 items-center justify-center text-gray-600 hover:text-[#FF6B9D] hover:border-[#FF6B9D] transition-all"
            aria-label="Next"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </>
      )}

      <Swiper
        modules={[Navigation, Autoplay, Pagination]}
        spaceBetween={16}
        autoplay={autoplay ? { delay, disableOnInteraction: false, pauseOnMouseEnter: true } : false}
        pagination={showPagination ? { clickable: true, dynamicBullets: true } : false}
        navigation={showNavigation ? { prevEl: prevRef.current, nextEl: nextRef.current } : false}
        onBeforeInit={(swiper) => {
          if (showNavigation) {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }
        }}
        breakpoints={{
          0: { slidesPerView: 2 },
          640: { slidesPerView: Math.min(3, slidesPerView) },
          1024: { slidesPerView: Math.min(4, slidesPerView) },
          1280: { slidesPerView },
        }}
        className={showPagination ? '!pb-10' : ''}
      >
        {products.map((product) => (
          <SwiperSlide key={product.id} className="!h-auto">
            <ProductCard product={product} />
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}