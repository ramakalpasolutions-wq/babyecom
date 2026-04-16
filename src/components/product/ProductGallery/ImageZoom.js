// src/components/product/ProductGallery/ImageZoom.js
'use client';

/**
 * ImageZoom Component
 * Magnifier lens effect on image hover
 */

import { useState, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';

const ZOOM_FACTOR = 2.5;
const LENS_SIZE = 120;

export default function ImageZoom({ src, alt, emoji = '🎁', className = '' }) {
  const [isZooming, setIsZooming] = useState(false);
  const [lensPos, setLensPos] = useState({ x: 0, y: 0 });
  const [zoomPos, setZoomPos] = useState({ x: 0, y: 0 });
  const containerRef = useRef(null);

  const handleMouseMove = useCallback((e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();

    // Lens position (clamped)
    const lensX = Math.max(
      LENS_SIZE / 2,
      Math.min(e.clientX - rect.left, rect.width - LENS_SIZE / 2)
    );
    const lensY = Math.max(
      LENS_SIZE / 2,
      Math.min(e.clientY - rect.top, rect.height - LENS_SIZE / 2)
    );

    // Zoom pane position
    const zoomX = ((lensX - LENS_SIZE / 2) / (rect.width - LENS_SIZE)) * 100;
    const zoomY = ((lensY - LENS_SIZE / 2) / (rect.height - LENS_SIZE)) * 100;

    setLensPos({ x: lensX - LENS_SIZE / 2, y: lensY - LENS_SIZE / 2 });
    setZoomPos({ x: zoomX, y: zoomY });
  }, []);

  return (
    <div className={`relative ${className}`}>
      {/* Main image container */}
      <div
        ref={containerRef}
        className="relative w-full aspect-square rounded-2xl overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 cursor-crosshair"
        onMouseEnter={() => setIsZooming(true)}
        onMouseLeave={() => setIsZooming(false)}
        onMouseMove={handleMouseMove}
      >
        {/* Image / emoji placeholder */}
        <div className="absolute inset-0 flex items-center justify-center text-9xl">
          {emoji}
        </div>

        {/* Lens */}
        {isZooming && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="absolute pointer-events-none border-2 border-white shadow-xl rounded-lg z-10 bg-white/20 backdrop-blur-sm"
            style={{
              width: LENS_SIZE,
              height: LENS_SIZE,
              left: lensPos.x,
              top: lensPos.y,
            }}
          />
        )}

        {/* Hover hint */}
        {!isZooming && (
          <div className="absolute bottom-3 right-3 bg-black/50 text-white text-xs px-2 py-1 rounded-lg backdrop-blur-sm">
            🔍 Hover to zoom
          </div>
        )}
      </div>

      {/* Zoom pane */}
      {isZooming && (
        <motion.div
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 10 }}
          className="absolute left-full top-0 ml-4 w-72 h-72 rounded-2xl overflow-hidden border-2 border-gray-200 shadow-2xl bg-white z-20 hidden lg:flex items-center justify-center"
        >
          {/* Zoomed view */}
          <div
            className="w-full h-full flex items-center justify-center text-[8rem]"
            style={{
              backgroundPosition: `${zoomPos.x}% ${zoomPos.y}%`,
              backgroundSize: `${ZOOM_FACTOR * 100}%`,
            }}
          >
            {emoji}
          </div>
          <div className="absolute bottom-2 right-2 text-xs text-gray-400 bg-white/80 px-2 py-0.5 rounded">
            {ZOOM_FACTOR}x
          </div>
        </motion.div>
      )}
    </div>
  );
}