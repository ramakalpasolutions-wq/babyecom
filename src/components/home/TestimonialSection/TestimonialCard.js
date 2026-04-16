'use client';

/**
 * TestimonialCard Component
 * 3D tilt card with star rating and user info
 */

import { useRef, useState } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import StarRating from '@/components/ui/StarRating/StarRating';
import { formatDate, truncateText } from '@/lib/utils';

export default function TestimonialCard({ testimonial }) {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-0.5, 0.5], ['5deg', '-5deg']);
  const rotateY = useTransform(x, [-0.5, 0.5], ['-5deg', '5deg']);
  const springX = useSpring(rotateX, { stiffness: 250, damping: 25 });
  const springY = useSpring(rotateY, { stiffness: 250, damping: 25 });

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <motion.div
      ref={cardRef}
      style={{
        rotateX: springX,
        rotateY: springY,
        transformStyle: 'preserve-3d',
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
        setIsHovered(false);
      }}
      whileHover={{ scale: 1.02 }}
      className="h-full"
    >
      <div className={`h-full bg-white rounded-3xl p-6 flex flex-col transition-all duration-300 border border-gray-100 ${
        isHovered ? 'shadow-2xl shadow-pink-100 border-transparent' : 'shadow-md'
      }`}>
        {/* Quote icon */}
        <div className="text-3xl text-[#FF6B9D]/30 font-serif mb-3 leading-none">&quot;</div>

        {/* Stars */}
        <StarRating rating={testimonial.rating} size="sm" className="mb-3" />

        {/* Title */}
        <h4 className="font-bold text-gray-900 text-sm mb-2">{testimonial.title}</h4>

        {/* Review text */}
        <p className="text-gray-500 text-sm leading-relaxed flex-1">
          {truncateText(testimonial.review, 160)}
        </p>

        {/* Product link */}
        {testimonial.product && (
          <div className="mt-3 py-2 border-t border-gray-100">
            <p className="text-[11px] text-gray-400">
              Reviewed: <span className="text-[#6C5CE7] font-medium">{testimonial.product}</span>
            </p>
          </div>
        )}

        {/* User info */}
        <div className="flex items-center gap-3 mt-4">
          {/* Avatar */}
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#FF6B9D] to-[#6C5CE7] flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
            {testimonial.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-1">
              <p className="font-bold text-gray-900 text-sm truncate">{testimonial.name}</p>
              {testimonial.verified && (
                <span className="text-green-500 flex-shrink-0" title="Verified Purchase">✓</span>
              )}
            </div>
            <p className="text-gray-400 text-xs truncate">{testimonial.location}</p>
          </div>

          <p className="text-gray-400 text-[10px] flex-shrink-0">
            {formatDate(testimonial.date, { month: 'short', day: 'numeric' })}
          </p>
        </div>
      </div>
    </motion.div>
  );
}