'use client';

/**
 * BenefitsBar Component
 * Animated USP bar with key benefits
 */

import { motion } from 'framer-motion';
import { BENEFITS } from '@/lib/constants';
import RevealOnScroll from '@/components/effects/RevealOnScroll/RevealOnScroll';

export default function BenefitsBar() {
  return (
    <section className="bg-white border-b border-gray-100 py-6">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {BENEFITS.map((benefit, i) => (
            <RevealOnScroll key={benefit.id} animation="fadeUp" delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -3, scale: 1.02 }}
                className="flex items-center gap-3 p-4 rounded-2xl hover:bg-gray-50 transition-colors cursor-default group"
              >
                {/* Icon */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 transition-transform group-hover:scale-110"
                  style={{ background: `${benefit.color}15` }}
                >
                  {benefit.icon}
                </div>

                {/* Text */}
                <div>
                  <p className="font-bold text-gray-900 text-sm leading-tight">
                    {benefit.title}
                  </p>
                  <p className="text-gray-500 text-xs mt-0.5">{benefit.description}</p>
                </div>
              </motion.div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}