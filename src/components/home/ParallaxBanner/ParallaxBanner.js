'use client';

/**
 * ParallaxBanner Component
 * Full-width parallax CTA banner with animated stats
 */

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import { parallaxBanner } from '@/data/banners';
import MagneticButton from '@/components/effects/MagneticButton/MagneticButton';
import RevealOnScroll from '@/components/effects/RevealOnScroll/RevealOnScroll';
import { formatNumber } from '@/lib/utils';

function StatCard({ stat, i }) {
  return (
    <RevealOnScroll animation="scaleUp" delay={i * 0.1}>
      <motion.div
        whileHover={{ y: -4, scale: 1.05 }}
        className="text-center px-6 py-4 rounded-2xl bg-white/10 backdrop-blur-sm border border-white/20"
      >
        <div className="text-3xl md:text-4xl font-bold text-white" style={{ fontFamily: "'Fredoka', sans-serif" }}>
          {stat.value}
          <span className="text-[#FECA57]">{stat.suffix}</span>
        </div>
        <div className="text-white/70 text-sm font-medium mt-1">{stat.label}</div>
      </motion.div>
    </RevealOnScroll>
  );
}

export default function ParallaxBanner() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.7, 1, 1, 0.7]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-20 md:py-28"
      style={{ background: parallaxBanner.overlayColor }}
    >
      {/* Parallax background */}
      <motion.div
        className="absolute inset-0 scale-110"
        style={{ y: bgY, opacity }}
      >
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `linear-gradient(135deg, #FF6B9D, #6C5CE7)`,
          }}
        />
      </motion.div>

      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white/5"
            style={{
              width: `${100 + i * 60}px`,
              height: `${100 + i * 60}px`,
              left: `${10 + i * 15}%`,
              top: `${-20 + i * 20}%`,
            }}
            animate={{
              y: [0, -30, 0],
              scale: [1, 1.1, 1],
            }}
            transition={{
              delay: i * 0.5,
              duration: 4 + i,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative max-w-7xl mx-auto px-6 text-center">
        <RevealOnScroll animation="fadeUp">
          <span className="inline-block text-[#FECA57] text-xs font-bold uppercase tracking-widest mb-4">
            Why Choose BabyBliss?
          </span>
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight"
            style={{ fontFamily: "'Fredoka', sans-serif" }}
          >
            {parallaxBanner.title}
          </h2>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-10">
            {parallaxBanner.subtitle}
          </p>
        </RevealOnScroll>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 max-w-3xl mx-auto">
          {parallaxBanner.stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} i={i} />
          ))}
        </div>

        {/* CTA */}
        <RevealOnScroll animation="scaleUp" delay={0.4}>
          <MagneticButton>
            <Link
              href={parallaxBanner.cta.href}
              className="inline-flex items-center gap-3 px-10 py-5 bg-white text-[#6C5CE7] rounded-2xl font-bold text-lg shadow-2xl hover:shadow-white/30 hover:scale-105 transition-all duration-300"
            >
              {parallaxBanner.cta.text}
              <motion.svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
              </motion.svg>
            </Link>
          </MagneticButton>
        </RevealOnScroll>
      </div>
    </section>
  );
}