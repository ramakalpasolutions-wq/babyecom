// src/components/product/ProductInfo/ColorSelector.js
'use client';

/**
 * ColorSelector Component
 * Color swatch selection with name display
 */

import { motion } from 'framer-motion';

export default function ColorSelector({ colors = [], selectedColor, onSelect }) {
  if (!colors.length) return null;

  return (
    <div>
      <p className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-2">
        Color:{' '}
        <span className="text-[#FF6B9D] font-semibold normal-case">
          {selectedColor || 'Select a color'}
        </span>
      </p>

      <div className="flex flex-wrap gap-3">
        {colors.map((color) => {
          const isSelected = selectedColor === color.name;
          return (
            <motion.button
              key={color.name}
              onClick={() => onSelect(color.name)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              title={color.name}
              className="relative"
            >
              {/* Color swatch */}
              <div
                className={`w-9 h-9 rounded-full border-2 transition-all ${
                  isSelected ? 'border-[#FF6B9D] scale-110' : 'border-transparent hover:border-gray-300'
                }`}
                style={{
                  background: color.value.startsWith('linear') ? color.value : color.value,
                  boxShadow: color.value === '#FFFFFF' ? 'inset 0 0 0 1px #e5e7eb' : undefined,
                }}
              />

              {/* Check mark for selected */}
              {isSelected && (
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <svg className="w-4 h-4 text-white drop-shadow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </motion.div>
              )}

              {/* Outer ring for selection */}
              {isSelected && (
                <div className="absolute -inset-1 rounded-full border-2 border-[#FF6B9D] pointer-events-none" />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}