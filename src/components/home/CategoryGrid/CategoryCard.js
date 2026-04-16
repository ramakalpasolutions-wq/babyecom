'use client';

/**
 * CategoryCard Component
 * Individual category card with 3D tilt and hover effects
 */

import { useRef, useState } from 'react';
import Link from 'next/link';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';

export default function CategoryCard({ category, index }) {
  const cardRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useTransform(y, [-0.5, 0.5], ['8deg', '-8deg']);
  const rotateY = useTransform(x, [-0.5, 0.5], ['-8deg', '8deg']);

  const springConfig = { stiffness: 300, damping: 30 };
  const springRotateX = useSpring(rotateX, springConfig);
  const springRotateY = useSpring(rotateY, springConfig);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xPos = (e.clientX - rect.left) / rect.width - 0.5;
    const yPos = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(xPos);
    y.set(yPos);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.9 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        delay: index * 0.07,
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <Link href={`/category/${category.slug}`}>
        <motion.div
          ref={cardRef}
          style={{
            rotateX: springRotateX,
            rotateY: springRotateY,
            transformStyle: 'preserve-3d',
            perspective: '1000px',
          }}
          onMouseMove={handleMouseMove}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={handleMouseLeave}
          className="group cursor-pointer"
        >
          {/* Card */}
          <div className="relative bg-white rounded-3xl p-5 text-center transition-all duration-300 border border-gray-100 group-hover:border-transparent group-hover:shadow-2xl overflow-hidden">
            {/* Hover background */}
            <motion.div
              className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              style={{ background: category.gradient }}
            />

            {/* Glare overlay */}
            {isHovered && (
              <motion.div
                className="absolute inset-0 rounded-3xl pointer-events-none"
                style={{
                  background: 'linear-gradient(135deg, rgba(255,255,255,0.3) 0%, transparent 60%)',
                }}
              />
            )}

            {/* Product count badge */}
            <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
              <span className="text-[9px] font-bold text-white bg-black/20 px-2 py-0.5 rounded-full">
                {(category.productCount / 1000).toFixed(1)}k+
              </span>
            </div>

            {/* Icon circle */}
            <div className="relative z-10">
              <motion.div
                className="w-20 h-20 mx-auto rounded-2xl flex items-center justify-center text-4xl mb-3 transition-all duration-300"
                style={{ background: `${category.color}20` }}
                animate={isHovered ? { scale: 1.15, rotate: [0, -5, 5, 0] } : { scale: 1 }}
                transition={{ duration: 0.4 }}
              >
                {category.icon}
              </motion.div>

              {/* Name */}
              <h3
                className="font-bold text-sm text-gray-800 group-hover:text-white transition-colors duration-300 leading-tight"
                style={{ fontFamily: "'Fredoka', sans-serif" }}
              >
                {category.name}
              </h3>

              {/* Subcategory count */}
              <p className="text-[11px] text-gray-400 group-hover:text-white/70 transition-colors mt-0.5">
                {category.subcategories.length} categories
              </p>
            </div>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}