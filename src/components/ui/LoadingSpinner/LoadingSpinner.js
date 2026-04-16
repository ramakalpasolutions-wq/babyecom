/* ============================================
   LoadingSpinner Component
   Animated loading indicator with multiple
   size options and BabyBliss branding.
   ============================================ */

'use client';

import { motion } from 'framer-motion';

const sizes = {
  sm: { container: 24, stroke: 2 },
  md: { container: 36, stroke: 3 },
  lg: { container: 48, stroke: 3 },
  xl: { container: 64, stroke: 4 },
};

/**
 * @param {Object} props
 * @param {'sm'|'md'|'lg'|'xl'} props.size
 * @param {string} props.color
 * @param {string} props.className
 */
export default function LoadingSpinner({
  size = 'md',
  color,
  className = '',
}) {
  const dimensions = sizes[size] || sizes.md;
  const radius = (dimensions.container - dimensions.stroke * 2) / 2;
  const circumference = 2 * Math.PI * radius;

  return (
    <div
      className={`inline-flex items-center justify-center ${className}`}
      role="status"
      aria-label="Loading"
    >
      <motion.svg
        width={dimensions.container}
        height={dimensions.container}
        viewBox={`0 0 ${dimensions.container} ${dimensions.container}`}
        animate={{ rotate: 360 }}
        transition={{
          duration: 1,
          ease: 'linear',
          repeat: Infinity,
        }}
      >
        {/* Background circle */}
        <circle
          cx={dimensions.container / 2}
          cy={dimensions.container / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={dimensions.stroke}
          opacity={0.15}
          className={color ? '' : 'text-primary'}
          style={color ? { stroke: color } : undefined}
        />

        {/* Animated arc */}
        <motion.circle
          cx={dimensions.container / 2}
          cy={dimensions.container / 2}
          r={radius}
          fill="none"
          stroke="currentColor"
          strokeWidth={dimensions.stroke}
          strokeLinecap="round"
          strokeDasharray={circumference}
          className={color ? '' : 'text-primary'}
          style={color ? { stroke: color } : undefined}
          initial={{ strokeDashoffset: circumference }}
          animate={{
            strokeDashoffset: [circumference, circumference * 0.25, circumference],
          }}
          transition={{
            duration: 1.5,
            ease: 'easeInOut',
            repeat: Infinity,
          }}
        />
      </motion.svg>

      {/* SR text */}
      <span className="sr-only">Loading...</span>
    </div>
  );
}