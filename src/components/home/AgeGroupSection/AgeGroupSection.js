// src/components/home/AgeGroupSection/AgeGroupSection.js
'use client';

/**
 * AgeGroupSection Component
 * Horizontal scrollable cards for shopping by age group
 */

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { AGE_GROUPS } from '@/lib/constants';
import RevealOnScroll from '@/components/effects/RevealOnScroll/RevealOnScroll';

const AGE_EMOJIS = {
  newborn: '🐣',
  infant: '🍼',
  crawler: '🐛',
  toddler: '🚶',
  preschool: '🎨',
  kid: '⚽',
  tween: '📚',
};

function AgeCard({ group, index }) {
  const cardRef = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-0.5, 0.5], ['6deg', '-6deg']);
  const rotateY = useTransform(x, [-0.5, 0.5], ['-6deg', '6deg']);
  const springX = useSpring(rotateX, { stiffness: 300, damping: 30 });
  const springY = useSpring(rotateY, { stiffness: 300, damping: 30 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <Link href={`/shop?age=${group.id}`}>
      <motion.div
        ref={cardRef}
        style={{
          rotateX: springX,
          rotateY: springY,
          transformStyle: 'preserve-3d',
          background: `linear-gradient(135deg, ${group.color}dd, ${group.color})`,
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => {
          x.set(0);
          y.set(0);
        }}
        whileHover={{ scale: 1.03 }}
        className="group relative rounded-3xl overflow-hidden cursor-pointer h-56 sm:h-64"
      >
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-white" />
          <div className="absolute -left-4 -bottom-8 w-24 h-24 rounded-full bg-white" />
        </div>

        {/* Content */}
        <div className="relative h-full p-5 flex flex-col justify-between">
          {/* Age range badge */}
          <span className="inline-block self-start bg-white/20 backdrop-blur-sm text-white text-xs font-bold px-3 py-1 rounded-full">
            {group.ageRange}
          </span>

          {/* Emoji */}
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{
              duration: 2.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: index * 0.3,
            }}
            className="text-5xl text-center my-2"
          >
            {AGE_EMOJIS[group.id] || '👶'}
          </motion.div>

          {/* Label */}
          <div>
            <h3
              className="font-bold text-white text-lg leading-tight"
              style={{ fontFamily: "'Fredoka', sans-serif" }}
            >
              {group.label}
            </h3>
            <p className="text-white/80 text-xs mt-0.5">
              {group.description}
            </p>
            <motion.span
              className="inline-block mt-2 text-white/90 text-xs font-semibold group-hover:text-white transition-colors"
              animate={{ x: [0, 3, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              Shop Now →
            </motion.span>
          </div>
        </div>
      </motion.div>
    </Link>
  );
}

export default function AgeGroupSection() {
  return (
    <section className="py-16 bg-[#FFF8FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <RevealOnScroll animation="fadeUp">
          <div className="flex items-end justify-between mb-8">
            <div>
              <span className="text-xs font-bold text-[#FF9F43] uppercase tracking-widest">
                Shop by Age
              </span>
              <h2
                className="text-3xl md:text-4xl font-bold text-gray-900 mt-1"
                style={{ fontFamily: "'Fredoka', sans-serif" }}
              >
                Perfect for Every Stage
              </h2>
            </div>
          </div>
        </RevealOnScroll>

        {/* Age cards grid */}
        <RevealOnScroll animation="fadeUp" delay={0.1}>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
            {AGE_GROUPS.map((group, i) => (
              <AgeCard key={group.id} group={group} index={i} />
            ))}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}