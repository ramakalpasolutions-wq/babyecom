'use client';

/**
 * TestimonialSection Component
 * Customer testimonials in a 3D card carousel using Swiper
 */

import { useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { motion } from 'framer-motion';
import TestimonialCard from './TestimonialCard';
import RevealOnScroll from '@/components/effects/RevealOnScroll/RevealOnScroll';
import { getTopTestimonials, getAverageRating } from '@/data/testimonials';

const topTestimonials = getTopTestimonials(8);
const avgRating = getAverageRating();

export default function TestimonialSection() {
  const prevRef = useRef(null);
  const nextRef = useRef(null);

  return (
    <section className="py-16 bg-gradient-to-br from-[#FFF0F5] to-[#F0F0FF] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <RevealOnScroll animation="fadeUp">
          <div className="text-center mb-10">
            <span className="text-xs font-bold text-[#6C5CE7] uppercase tracking-widest">
              Testimonials
            </span>
            <h2
              className="text-3xl md:text-4xl font-bold text-gray-900 mt-1"
              style={{ fontFamily: "'Fredoka', sans-serif" }}
            >
              Parents Love Us! ❤️
            </h2>

            {/* Overall rating */}
            <div className="flex items-center justify-center gap-3 mt-4">
              <div className="flex text-[#FECA57] text-xl">
                {'★'.repeat(5)}
              </div>
              <span className="text-2xl font-bold text-gray-900">{avgRating}</span>
              <span className="text-gray-500 text-sm">
                from {topTestimonials.length}K+ reviews
              </span>
            </div>
          </div>
        </RevealOnScroll>

        {/* Carousel */}
        <RevealOnScroll animation="fadeUp" delay={0.2}>
          <div className="relative">
            {/* Custom nav */}
            <button
              ref={prevRef}
              className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 hidden md:flex w-10 h-10 rounded-full bg-white shadow-lg border border-gray-100 items-center justify-center text-gray-600 hover:text-[#FF6B9D] hover:border-[#FF6B9D] transition-all"
              aria-label="Previous testimonials"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              ref={nextRef}
              className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 hidden md:flex w-10 h-10 rounded-full bg-white shadow-lg border border-gray-100 items-center justify-center text-gray-600 hover:text-[#FF6B9D] hover:border-[#FF6B9D] transition-all"
              aria-label="Next testimonials"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </svg>
            </button>

            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              slidesPerView={1}
              spaceBetween={20}
              autoplay={{ delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true }}
              navigation={{ prevEl: prevRef.current, nextEl: nextRef.current }}
              pagination={{ clickable: true, dynamicBullets: true }}
              onBeforeInit={(swiper) => {
                swiper.params.navigation.prevEl = prevRef.current;
                swiper.params.navigation.nextEl = nextRef.current;
              }}
              breakpoints={{
                640: { slidesPerView: 2, spaceBetween: 16 },
                1024: { slidesPerView: 3, spaceBetween: 20 },
              }}
              className="!pb-12"
            >
              {topTestimonials.map((testimonial) => (
                <SwiperSlide key={testimonial.id} className="!h-auto">
                  <TestimonialCard testimonial={testimonial} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}