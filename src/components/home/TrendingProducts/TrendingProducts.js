'use client';

/**
 * TrendingProducts - Masonry grid of trending items
 * Features:
 *  - Responsive masonry layout (CSS columns)
 *  - Stagger entrance via Framer Motion
 *  - Product cards with hover effects
 *  - "Load More" with smooth expansion
 *  - Tab filters: All / Boys / Girls / Newborn
 */

import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiTrendingUp, FiArrowRight } from 'react-icons/fi';
import Link from 'next/link';
import ProductCard from '@/components/product/ProductCard/ProductCard';
import { products } from '@/data/products';
import styles from './TrendingProducts.module.css';

// ── Filter tabs ────────────────────────────────────────────
const TABS = [
  { id: 'all',     label: 'All Trending' },
  { id: 'boys',    label: 'Boys'         },
  { id: 'girls',   label: 'Girls'        },
  { id: 'newborn', label: 'Newborn'      },
  { id: 'toys',    label: 'Toys'         },
];

// ── Animation variants ─────────────────────────────────────
const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.07, delayChildren: 0.1 },
  },
};

const itemVariants = {
  hidden:  { opacity: 0, y: 30, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
  exit: {
    opacity: 0,
    scale: 0.92,
    transition: { duration: 0.25 },
  },
};

const INITIAL_COUNT = 8;
const LOAD_MORE_COUNT = 4;

export default function TrendingProducts() {
  const [activeTab, setActiveTab]   = useState('all');
  const [visibleCount, setVisible]  = useState(INITIAL_COUNT);
  const [isLoading, setIsLoading]   = useState(false);

  // ── Filter products by tab ─────────────────────────────
  const filtered = useMemo(() => {
    // Grab products that have a "trending" flag or just use all
    const trendingProducts = products.filter(
      (p) => p.trending || p.badge === 'Trending' || p.rating >= 4.5
    );

    if (activeTab === 'all') return trendingProducts;

    return trendingProducts.filter((p) => {
      const tags = [
        ...(p.tags         || []),
        ...(p.categories   || []),
        (p.gender          || ''),
        (p.category        || ''),
      ].map((t) => t.toLowerCase());

      return tags.some((t) => t.includes(activeTab));
    });
  }, [activeTab]);

  const visible   = filtered.slice(0, visibleCount);
  const hasMore   = visibleCount < filtered.length;

  // ── Handle tab change ──────────────────────────────────
  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setVisible(INITIAL_COUNT);
  };

  // ── Load more with fake async delay ───────────────────
  const handleLoadMore = () => {
    setIsLoading(true);
    setTimeout(() => {
      setVisible((prev) => prev + LOAD_MORE_COUNT);
      setIsLoading(false);
    }, 600);
  };

  return (
    <section
      className={styles.section}
      aria-labelledby="trending-heading"
    >
      <div className={styles.container}>

        {/* ── Section Header ─────────────────────────────── */}
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            {/* Flame icon badge */}
            <span className={styles.badge} aria-hidden="true">
              <FiTrendingUp />
              <span>Trending Now</span>
            </span>

            <h2 id="trending-heading" className={styles.title}>
              What&apos;s{' '}
              <span className="gradient-text">Hot Right Now</span>
            </h2>

            <p className={styles.subtitle}>
              Products parents are loving this week
            </p>
          </div>

          <Link
            href="/products?sort=trending"
            className={styles.viewAll}
            aria-label="View all trending products"
          >
            <span>View All</span>
            <FiArrowRight aria-hidden="true" />
          </Link>
        </div>

        {/* ── Filter Tabs ────────────────────────────────── */}
        <div
          className={styles.tabs}
          role="tablist"
          aria-label="Filter trending products by category"
        >
          {TABS.map((tab) => (
            <button
              key={tab.id}
              role="tab"
              aria-selected={activeTab === tab.id}
              aria-controls="trending-grid"
              className={`${styles.tab} ${activeTab === tab.id ? styles.tabActive : ''}`}
              onClick={() => handleTabChange(tab.id)}
              type="button"
            >
              {tab.label}
              {/* Active indicator */}
              {activeTab === tab.id && (
                <motion.span
                  className={styles.tabIndicator}
                  layoutId="trending-tab-indicator"
                  transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          ))}
        </div>

        {/* ── Masonry Grid ───────────────────────────────── */}
        <div
          id="trending-grid"
          role="tabpanel"
          aria-label={`Trending ${activeTab} products`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              className={styles.masonryGrid}
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              exit={{ opacity: 0, transition: { duration: 0.2 } }}
            >
              {visible.length === 0 ? (
                /* Empty state */
                <motion.div
                  className={styles.emptyState}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                >
                  <span className={styles.emptyIcon}>🔍</span>
                  <p>No trending products in this category yet.</p>
                  <button
                    onClick={() => handleTabChange('all')}
                    className={styles.resetBtn}
                    type="button"
                  >
                    Show All Trending
                  </button>
                </motion.div>
              ) : (
                visible.map((product, index) => (
                  <motion.div
                    key={product.id}
                    className={`${styles.masonryItem} ${
                      /* Make every 5th item tall for masonry effect */
                      index % 5 === 2 ? styles.masonryItemTall : ''
                    }`}
                    variants={itemVariants}
                    layout
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* ── Load More Button ───────────────────────────── */}
        {hasMore && (
          <motion.div
            className={styles.loadMoreWrapper}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.4 }}
          >
            <button
              className={styles.loadMoreBtn}
              onClick={handleLoadMore}
              disabled={isLoading}
              type="button"
              aria-label={
                isLoading ? 'Loading more products…' : 'Load more trending products'
              }
            >
              {isLoading ? (
                <>
                  <span className={styles.spinner} aria-hidden="true" />
                  <span>Loading…</span>
                </>
              ) : (
                <>
                  <span>Load More</span>
                  <span className={styles.countBadge}>
                    +{Math.min(LOAD_MORE_COUNT, filtered.length - visibleCount)}
                  </span>
                </>
              )}
            </button>
          </motion.div>
        )}

      </div>
    </section>
  );
}