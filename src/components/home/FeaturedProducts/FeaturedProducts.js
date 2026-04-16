'use client';

/**
 * FeaturedProducts Component
 * Tabbed product grid with category filters and stagger entrance
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import ProductCard from '@/components/product/ProductCard/ProductCard';
import RevealOnScroll from '@/components/effects/RevealOnScroll/RevealOnScroll';
import {
  getFeaturedProducts,
  getBestsellerProducts,
  getNewProducts,
  getTrendingProducts,
} from '@/data/products';
import styles from './FeaturedProducts.module.css';

const TABS = [
  { id: 'featured', label: '⭐ Featured', getProducts: getFeaturedProducts },
  { id: 'bestsellers', label: '🏆 Best Sellers', getProducts: getBestsellerProducts },
  { id: 'new', label: '✨ New Arrivals', getProducts: getNewProducts },
  { id: 'trending', label: '📈 Trending', getProducts: getTrendingProducts },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function FeaturedProducts() {
  const [activeTab, setActiveTab] = useState('featured');

  const currentProducts = TABS.find((t) => t.id === activeTab)?.getProducts(8) || [];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <RevealOnScroll animation="fadeUp">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold text-[#6C5CE7] uppercase tracking-widest">
                Products
              </span>
              <h2
                className="text-3xl md:text-4xl font-bold text-gray-900 mt-1"
                style={{ fontFamily: "'Fredoka', sans-serif" }}
              >
                Loved by Parents
              </h2>
            </div>
            <Link
              href="/shop"
              className="text-sm font-semibold text-[#6C5CE7] hover:text-[#FF6B9D] transition-colors flex items-center gap-1 self-start md:self-auto"
            >
              View All Products →
            </Link>
          </div>
        </RevealOnScroll>

        {/* Tab buttons */}
        <RevealOnScroll animation="fadeUp" delay={0.1}>
          <div className="flex gap-2 flex-wrap mb-8">
            {TABS.map((tab) => (
              <motion.button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                whileTap={{ scale: 0.97 }}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-300 ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-[#FF6B9D] to-[#6C5CE7] text-white shadow-lg shadow-pink-500/30'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {tab.label}
              </motion.button>
            ))}
          </div>
        </RevealOnScroll>

        {/* Product Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, transition: { duration: 0.2 } }}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 md:gap-5"
          >
            {currentProducts.map((product) => (
              <motion.div key={product.id} variants={itemVariants}>
                <ProductCard product={product} />
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}