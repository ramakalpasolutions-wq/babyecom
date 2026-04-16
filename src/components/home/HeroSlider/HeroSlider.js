'use client';

/**
 * HeroSlider Component
 * Full-width hero slider with parallax layers and animated text
 */

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useMotionValue, useTransform } from 'framer-motion';
import Link from 'next/link';
import { getActiveHeroBanners } from '@/data/banners';
import MagneticButton from '@/components/effects/MagneticButton/MagneticButton';
import styles from './HeroSlider.module.css';

const banners = getActiveHeroBanners();

// Text reveal animation variants
const textVariants = {
  hidden: { opacity: 0, y: 40, filter: 'blur(10px)' },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      delay: i * 0.12,
      duration: 0.7,
      ease: [0.16, 1, 0.3, 1],
    },
  }),
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
};

// Decorative floating shapes
const FloatingShape = ({ delay, duration, x, y, size, color, shape }) => (
  <motion.div
    className="absolute pointer-events-none opacity-20"
    style={{ left: `${x}%`, top: `${y}%`, width: size, height: size }}
    animate={{
      y: [0, -20, 0],
      x: [0, 10, 0],
      rotate: [0, 180, 360],
    }}
    transition={{ delay, duration, repeat: Infinity, ease: 'easeInOut' }}
  >
    {shape === 'circle' && (
      <div className="w-full h-full rounded-full" style={{ background: color }} />
    )}
    {shape === 'star' && (
      <div className="w-full h-full flex items-center justify-center text-4xl">⭐</div>
    )}
    {shape === 'heart' && (
      <div className="w-full h-full flex items-center justify-center text-4xl">💕</div>
    )}
  </motion.div>
);

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [direction, setDirection] = useState(1);
  const [mouseX, setMouseX] = useState(0);
  const [mouseY, setMouseY] = useState(0);
  const intervalRef = useRef(null);
  const containerRef = useRef(null);

  // Mouse parallax effect
  const handleMouseMove = useCallback((e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    setMouseX((e.clientX - rect.left) / rect.width - 0.5);
    setMouseY((e.clientY - rect.top) / rect.height - 0.5);
  }, []);

  // Auto-play
  const startAutoPlay = useCallback(() => {
    intervalRef.current = setInterval(() => {
      setDirection(1);
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 5500);
  }, []);

  useEffect(() => {
    if (isAutoPlaying) startAutoPlay();
    return () => clearInterval(intervalRef.current);
  }, [isAutoPlaying, startAutoPlay]);

  const goToSlide = useCallback((idx) => {
    setDirection(idx > currentSlide ? 1 : -1);
    setCurrentSlide(idx);
    clearInterval(intervalRef.current);
    if (isAutoPlaying) startAutoPlay();
  }, [currentSlide, isAutoPlaying, startAutoPlay]);

  const goNext = useCallback(() => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % banners.length);
    clearInterval(intervalRef.current);
    if (isAutoPlaying) startAutoPlay();
  }, [isAutoPlaying, startAutoPlay]);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);
    clearInterval(intervalRef.current);
    if (isAutoPlaying) startAutoPlay();
  }, [isAutoPlaying, startAutoPlay]);

  const slide = banners[currentSlide];

  const slideVariants = {
    enter: (dir) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? '-100%' : '100%', opacity: 0 }),
  };

  return (
    <section
      ref={containerRef}
      className={`relative w-full overflow-hidden ${styles.heroContainer}`}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsAutoPlaying(false)}
      onMouseLeave={() => setIsAutoPlaying(true)}
      aria-label="Hero banner slider"
    >
      {/* Slides */}
      <AnimatePresence custom={direction} mode="wait">
        <motion.div
          key={currentSlide}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
          style={{ backgroundColor: slide.backgroundColor }}
        >
          {/* Background pattern */}
          <div className={styles.bgPattern} style={{ backgroundImage: slide.overlayGradient }} />

          {/* Parallax background image layer */}
          <motion.div
            className="absolute inset-0 scale-110"
            style={{
              x: mouseX * -30,
              y: mouseY * -20,
            }}
          >
            <div
              className="absolute inset-0 opacity-10 bg-cover bg-center"
              style={{
                backgroundImage: `url(${slide.image})`,
                backgroundPosition: 'right center',
              }}
            />
          </motion.div>

          {/* Decorative floating elements */}
          <FloatingShape delay={0} duration={4} x={5} y={20} size={60} color="#FF6B9D" shape="circle" />
          <FloatingShape delay={1} duration={5} x={90} y={15} size={40} color="#6C5CE7" shape="circle" />
          <FloatingShape delay={0.5} duration={3.5} x={15} y={70} size={50} color="#FECA57" shape="circle" />
          <FloatingShape delay={1.5} duration={6} x={80} y={75} size={30} color="#00D2A0" shape="circle" />
          <FloatingShape delay={2} duration={4.5} x={50} y={10} size={20} color="#FF9F43" shape="circle" />

          {/* Content container */}
          <div className="relative h-full max-w-7xl mx-auto px-6 flex items-center">
            <div className="max-w-2xl">
              {/* Badge */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`badge-${currentSlide}`}
                  custom={0}
                  variants={textVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="inline-flex items-center gap-2 mb-4"
                >
                  <span
                    className="px-4 py-1.5 text-xs font-bold rounded-full tracking-wider text-white"
                    style={{ background: slide.accentColor }}
                  >
                    {slide.badge}
                  </span>
                  {slide.discount && (
                    <span className="px-4 py-1.5 text-xs font-bold rounded-full bg-gray-900 text-white tracking-wider">
                      {slide.discount}
                    </span>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Title */}
              <AnimatePresence mode="wait">
                <motion.h1
                  key={`title-${currentSlide}`}
                  custom={1}
                  variants={textVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900 leading-tight mb-3"
                  style={{ fontFamily: "'Fredoka', sans-serif" }}
                >
                  {slide.title}
                </motion.h1>
              </AnimatePresence>

              {/* Subtitle */}
              <AnimatePresence mode="wait">
                <motion.p
                  key={`sub-${currentSlide}`}
                  custom={2}
                  variants={textVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="text-lg text-gray-600 font-medium mb-2"
                >
                  {slide.subtitle}
                </motion.p>
              </AnimatePresence>

              {/* Description */}
              <AnimatePresence mode="wait">
                <motion.p
                  key={`desc-${currentSlide}`}
                  custom={3}
                  variants={textVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="text-base text-gray-500 leading-relaxed mb-8 max-w-lg"
                >
                  {slide.description}
                </motion.p>
              </AnimatePresence>

              {/* CTAs */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={`cta-${currentSlide}`}
                  custom={4}
                  variants={textVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="flex flex-wrap gap-4"
                >
                  <MagneticButton>
                    <Link
                      href={slide.cta.href}
                      className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl text-white font-bold text-base shadow-xl transition-transform hover:scale-105"
                      style={{
                        background: `linear-gradient(135deg, ${slide.accentColor}, #6C5CE7)`,
                        boxShadow: `0 10px 30px ${slide.accentColor}50`,
                      }}
                    >
                      {slide.cta.text}
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </MagneticButton>

                  {slide.secondaryCta && (
                    <Link
                      href={slide.secondaryCta.href}
                      className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl border-2 border-gray-200 text-gray-700 font-bold text-base hover:border-[#FF6B9D] hover:text-[#FF6B9D] transition-all duration-300 bg-white/80"
                    >
                      {slide.secondaryCta.text}
                    </Link>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Right side illustration / image */}
            <AnimatePresence mode="wait">
              <motion.div
                key={`img-${currentSlide}`}
                initial={{ opacity: 0, x: 60, scale: 0.9 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -60, scale: 0.9 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                style={{ x: mouseX * 20, y: mouseY * 10 }}
                className="hidden lg:flex absolute right-0 top-0 bottom-0 items-center pr-8"
              >
                {/* Decorative hero card */}
                <div className="relative w-80 h-80">
                  {/* Background circle */}
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-0 rounded-full border-2 border-dashed opacity-20"
                    style={{ borderColor: slide.accentColor }}
                  />
                  {/* Center emoji / placeholder */}
                  <div
                    className="absolute inset-8 rounded-3xl flex items-center justify-center text-8xl shadow-2xl"
                    style={{
                      background: `linear-gradient(135deg, ${slide.accentColor}20, ${slide.accentColor}40)`,
                    }}
                  >
                    {currentSlide === 0 ? '👗' :
                     currentSlide === 1 ? '🧸' :
                     currentSlide === 2 ? '👶' :
                     currentSlide === 3 ? '🎉' : '🚗'}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation arrows */}
      <button
        onClick={goPrev}
        className={styles.navBtn + ' left-4'}
        aria-label="Previous slide"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
        </svg>
      </button>
      <button
        onClick={goNext}
        className={styles.navBtn + ' right-4'}
        aria-label="Next slide"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {banners.map((_, i) => (
          <button
            key={i}
            onClick={() => goToSlide(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`transition-all duration-300 rounded-full ${
              i === currentSlide
                ? 'w-8 h-2.5 bg-[#FF6B9D]'
                : 'w-2.5 h-2.5 bg-gray-300 hover:bg-gray-400'
            }`}
          />
        ))}
      </div>

      {/* Progress bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-200">
        <motion.div
          key={currentSlide}
          className="h-full bg-gradient-to-r from-[#FF6B9D] to-[#6C5CE7]"
          initial={{ width: '0%' }}
          animate={{ width: isAutoPlaying ? '100%' : '0%' }}
          transition={{ duration: 5.5, ease: 'linear' }}
        />
      </div>
    </section>
  );
}