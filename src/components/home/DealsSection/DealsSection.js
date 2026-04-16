'use client';

/**
 * DealsSection Component
 * Flash deals with countdown timer and product carousel
 */

import { useRef } from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';

import CountdownTimer from '@/components/shared/CountdownTimer/CountdownTimer';
import ProductCard from '@/components/product/ProductCard/ProductCard';
import RevealOnScroll from '@/components/effects/RevealOnScroll/RevealOnScroll';
import { getFlashDealProducts } from '@/data/products';
import styles from './DealsSection.module.css';

const dealProducts = getFlashDealProducts(10);

// Flash deal end time: 24 hours from now
const DEAL_END = new Date(Date.now() + 24 * 60 * 60 * 1000);

export default function DealsSection() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <section className={styles.section}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <RevealOnScroll animation="fadeUp">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            {/* Left: Title + Fire badge */}
            <div className="flex items-center gap-3">
              {/* Animated fire badge */}
              <motion.div
                animate={{ scale: [1, 1.15, 1], rotate: [0, -5, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                className="text-4xl"
              >
                🔥
              </motion.div>
              <div>
                <span className="block text-xs font-bold text-[#FF6B6B] uppercase tracking-widest">
                  Limited Time
                </span>
                <h2
                  className="text-3xl md:text-4xl font-bold text-gray-900"
                  style={{ fontFamily: "'Fredoka', sans-serif" }}
                >
                  Flash Deals
                </h2>
              </div>
            </div>

            {/* Right: Countdown */}
            <div>
              <p className="text-xs text-gray-500 font-medium mb-1 text-center sm:text-right">
                Deals end in:
              </p>
              <CountdownTimer targetDate={DEAL_END} />
            </div>
          </div>
        </RevealOnScroll>

        {/* Deals carousel */}
        <RevealOnScroll animation="fadeUp" delay={0.2}>
          <div className="relative">
            {/* Custom nav buttons */}
            <button
              ref={prevRef}
              className={styles.navBtn + ' left-0 -translate-x-1/2'}
              aria-label="Previous deals"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              ref={nextRef}
              className={styles.navBtn + ' right-0 translate-x-1/2'}
              aria-label="Next deals"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <Swiper
              modules={[Navigation, Autoplay]}
              slidesPerView={2}
              spaceBetween={16}
              autoplay={{ delay: 3500, disableOnInteraction: false, pauseOnMouseEnter: true }}
              navigation={{ prevEl: prevRef.current, nextEl: nextRef.current }}
              onBeforeInit={(swiper) => {
                swiper.params.navigation.prevEl = prevRef.current;
                swiper.params.navigation.nextEl = nextRef.current;
              }}
              breakpoints={{
                480: { slidesPerView: 2, spaceBetween: 16 },
                640: { slidesPerView: 3, spaceBetween: 16 },
                1024: { slidesPerView: 4, spaceBetween: 20 },
                1280: { slidesPerView: 5, spaceBetween: 20 },
              }}
              className="!overflow-visible !pb-4"
            >
              {dealProducts.map((product) => (
                <SwiperSlide key={product.id}>
                  <ProductCard product={product} showDealBadge />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </RevealOnScroll>

        {/* View all button */}
        <RevealOnScroll animation="fadeUp" delay={0.3}>
          <div className="text-center mt-8">
            <motion.a
              href="/sale"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-8 py-3 border-2 border-[#FF6B6B] text-[#FF6B6B] rounded-2xl font-bold text-sm hover:bg-[#FF6B6B] hover:text-white transition-all duration-300"
            >
              🔥 View All Flash Deals
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </motion.a>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}