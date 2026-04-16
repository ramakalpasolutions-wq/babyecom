// src/components/product/ProductTabs/DescriptionTab.js
/**
 * DescriptionTab Component
 * Product description with features list
 */

import { motion } from 'framer-motion';

export default function DescriptionTab({ product }) {
  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.07 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.4 } },
  };

  return (
    <div className="space-y-6">
      {/* Main description */}
      <div>
        <h3 className="text-base font-bold text-gray-900 mb-3">About this Product</h3>
        <p className="text-gray-600 leading-relaxed text-sm">{product.description}</p>
      </div>

      {/* Key features */}
      {product.features?.length > 0 && (
        <div>
          <h3 className="text-base font-bold text-gray-900 mb-3">Key Features</h3>
          <motion.ul
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="space-y-2"
          >
            {product.features.map((feature, i) => (
              <motion.li
                key={i}
                variants={itemVariants}
                className="flex items-start gap-3"
              >
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#FF6B9D]/10 flex items-center justify-center mt-0.5">
                  <svg className="w-3 h-3 text-[#FF6B9D]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </span>
                <span className="text-sm text-gray-600">{feature}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      )}

      {/* Care instructions */}
      {product.careInstructions && (
        <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
          <h3 className="text-sm font-bold text-blue-800 mb-2 flex items-center gap-2">
            <span>🧺</span> Care Instructions
          </h3>
          <p className="text-sm text-blue-700">{product.careInstructions}</p>
        </div>
      )}

      {/* Age group */}
      {product.ageGroup && (
        <div className="p-4 bg-[#FFF0F5] rounded-2xl border border-pink-100">
          <h3 className="text-sm font-bold text-[#FF6B9D] mb-1 flex items-center gap-2">
            <span>👶</span> Recommended Age
          </h3>
          <p className="text-sm text-gray-600">{product.ageGroup.label}</p>
        </div>
      )}
    </div>
  );
}