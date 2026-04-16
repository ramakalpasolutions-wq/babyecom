// src/components/effects/MagneticButton/MagneticButton.js
'use client';

/**
 * MagneticButton Component
 * Button with magnetic pull effect on hover
 */

import { useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';

export default function MagneticButton({
  children,
  strength = 0.3,
  className = '',
}) {
  const btnRef = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = useCallback((e) => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * strength;
    const y = (e.clientY - rect.top - rect.height / 2) * strength;
    setPosition({ x, y });
  }, [strength]);

  const handleMouseLeave = useCallback(() => {
    setPosition({ x: 0, y: 0 });
  }, []);

  return (
    <motion.div
      ref={btnRef}
      className={`inline-block ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 300, damping: 15, mass: 0.5 }}
    >
      {children}
    </motion.div>
  );
}