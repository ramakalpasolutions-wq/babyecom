// src/components/product/RelatedProducts/RelatedProducts.js
'use client';

/**
 * RelatedProducts Component
 * Carousel of related products with 3D tilt cards
 */

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

import ProductCard from '@/components/product/ProductCard/ProductCard';
import RevealOnScroll from '@/components/effects/RevealOnScroll/RevealOnScroll';

export default function RelatedProducts({ products = [], title = 'You May Also Like' }) {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  if (!products.length) return null;

  return (
    <section className="py-12">
      <RevealOnScroll animation="fadeUp">
        <div className="flex items-center justify-between mb-6">
          <div>
            <span className="text-xs font-bold text-[#FF6B9D] uppercase tracking-widest">
              Recommendations
            </span>
            <h2
              className="text-2xl md:text-3xl font-bold text-gray-900 mt-0.5"
              style={{ fontFamily: "'Fredoka', sans-serif" }}
            >
              {title}
            </h2>
          </div>

          {/* Custom nav */}
          <div className="hidden md:flex gap-2">
            <button
              ref={prevRef}
              className="w-10 h-10 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center hover:border-[#FF6B9D] hover:text-[#FF6B9D] transition-all"
              aria-label="Previous"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              ref={nextRef}
              className="w-10 h-10 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center hover:border-[#FF6B9D] hover:text-[#FF6B9D] transition-all"
              aria-label="Next"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      </RevealOnScroll>

      <RevealOnScroll animation="fadeUp" delay={0.1}>
        <Swiper
          modules={[Navigation, Autoplay]}
          spaceBetween={16}
          autoplay={{ delay: 3500, disableOnInteraction: false, pauseOnMouseEnter: true }}
          navigation={{ prevEl: prevRef.current, nextEl: nextRef.current }}
          onBeforeInit={(s) => {
            s.params.navigation.prevEl = prevRef.current;
            s.params.navigation.nextEl = nextRef.current;
          }}
          breakpoints={{
            0: { slidesPerView: 2 },
            640: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
            1280: { slidesPerView: 5 },
          }}
        >
          {products.map((product) => (
            <SwiperSlide key={product.id} className="!h-auto">
              <ProductCard product={product} />
            </SwiperSlide>
          ))}
        </Swiper>
      </RevealOnScroll>
    </section>
  );
}