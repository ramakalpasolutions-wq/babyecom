// src/components/product/ProductTabs/ProductTabs.js
'use client';

/**
 * ProductTabs Component
 * Animated tab switcher for description, specs, reviews
 */

import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import DescriptionTab from './DescriptionTab';
import SpecificationsTab from './SpecificationsTab';
import ReviewsTab from './ReviewsTab';

const TABS = [
  { id: 'description', label: 'Description', icon: '📋' },
  { id: 'specifications', label: 'Specifications', icon: '📐' },
  { id: 'reviews', label: 'Reviews', icon: '⭐' },
];

export default function ProductTabs({ product }) {
  const [activeTab, setActiveTab] = useState('description');
  const tabsRef = useRef(null);

  const scrollToTabs = () => {
    tabsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleTabChange = (id) => {
    setActiveTab(id);
    scrollToTabs();
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'description': return <DescriptionTab product={product} />;
      case 'specifications': return <SpecificationsTab product={product} />;
      case 'reviews': return <ReviewsTab product={product} />;
      default: return null;
    }
  };

  return (
    <div ref={tabsRef} className="scroll-mt-24">
      {/* Tab navigation */}
      <div className="relative flex border-b border-gray-200 mb-6 overflow-x-auto scrollbar-hide">
        {TABS.map((tab) => {
          const isActive = tab.id === activeTab;
          const reviewCount = tab.id === 'reviews' ? product?.reviewCount : null;

          return (
            <button
              key={tab.id}
              onClick={() => handleTabChange(tab.id)}
              className={`relative flex items-center gap-2 px-5 py-3.5 text-sm font-semibold whitespace-nowrap transition-colors ${
                isActive ? 'text-[#FF6B9D]' : 'text-gray-500 hover:text-gray-800'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
              {reviewCount && (
                <span className="text-xs bg-[#FF6B9D]/10 text-[#FF6B9D] px-1.5 py-0.5 rounded-full font-bold">
                  {reviewCount > 999 ? `${(reviewCount/1000).toFixed(1)}k` : reviewCount}
                </span>
              )}

              {/* Active indicator */}
              {isActive && (
                <motion.div
                  layoutId="tabIndicator"
                  className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-[#FF6B9D] to-[#6C5CE7] rounded-full"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Tab content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          {renderContent()}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}