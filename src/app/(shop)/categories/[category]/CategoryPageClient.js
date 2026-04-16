// src/app/(shop)/categories/[category]/CategoryPageClient.js
'use client';

import { useState, useMemo, useCallback } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiFilter, 
  FiGrid, 
  FiList, 
  FiChevronRight,
  FiStar,
  FiTrendingUp,
  FiPackage
} from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi';
import ProductGrid from '@/components/product/ProductGrid/ProductGrid';
import FilterSidebar from '@/components/layout/Sidebar/FilterSidebar';
import Breadcrumb from '@/components/layout/Breadcrumb/Breadcrumb';
import RevealOnScroll from '@/components/effects/RevealOnScroll/RevealOnScroll';
import ParallaxWrapper from '@/components/effects/ParallaxWrapper/ParallaxWrapper';
import styles from './CategoryPage.module.css';

// Sort options
const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest First' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'popular', label: 'Most Popular' },
];

// Category Hero Banner
function CategoryHero({ category }) {
  return (
    <div className={styles.categoryHero}>
      {/* Background Image with Parallax */}
      <div className={styles.heroBackground}>
        <ParallaxWrapper speed={0.3}>
          <Image
            src={category.bannerImage || category.image}
            alt={category.name}
            fill
            className={styles.heroBgImage}
            priority
          />
        </ParallaxWrapper>
        <div className={styles.heroOverlay} />
      </div>

      {/* Floating Decorative Elements */}
      <div className={styles.floatingElements}>
        {['✨', '🎀', '⭐', '🌟', '💫'].map((emoji, i) => (
          <motion.span
            key={i}
            className={styles.floatingEmoji}
            style={{
              left: `${10 + i * 20}%`,
              top: `${20 + (i % 3) * 20}%`,
              fontSize: `${1.2 + (i % 3) * 0.4}rem`,
            }}
            animate={{
              y: [-10, 10, -10],
              rotate: [-5, 5, -5],
              opacity: [0.6, 1, 0.6],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: i * 0.3,
            }}
          >
            {emoji}
          </motion.span>
        ))}
      </div>

      {/* Hero Content */}
      <div className={styles.heroContent}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Category Icon */}
          <div className={styles.categoryIcon}>
            <span className={styles.categoryEmoji}>{category.emoji || '🎯'}</span>
          </div>

          {/* Category Name */}
          <h1 className={styles.categoryTitle}>{category.name}</h1>

          {/* Description */}
          <p className={styles.categoryDescription}>
            {category.description || `Discover our amazing collection of ${category.name.toLowerCase()} for your little ones`}
          </p>

          {/* Stats */}
          <div className={styles.categoryStats}>
            <div className={styles.statItem}>
              <FiPackage className={styles.statIcon} />
              <span>{category.productCount || '200+'} Products</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.statItem}>
              <FiStar className={styles.statIcon} />
              <span>4.8+ Rated</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.statItem}>
              <FiTrendingUp className={styles.statIcon} />
              <span>Trending Now</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

// Subcategory Pills
function SubcategoryPills({ subcategories, activeSubcategory, onSelect, categorySlug }) {
  return (
    <div className={styles.subcategoryContainer}>
      <div className={styles.subcategoryScroll}>
        <motion.button
          className={`${styles.subcategoryPill} ${!activeSubcategory ? styles.active : ''}`}
          onClick={() => onSelect(null)}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          All {subcategories.length > 0 ? '' : 'Products'}
        </motion.button>
        {subcategories.map((sub, index) => (
          <motion.button
            key={sub.slug}
            className={`${styles.subcategoryPill} ${activeSubcategory === sub.slug ? styles.active : ''}`}
            onClick={() => onSelect(sub.slug)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            {sub.icon && <span className={styles.subIcon}>{sub.icon}</span>}
            {sub.name}
          </motion.button>
        ))}
      </div>
    </div>
  );
}

// Main Client Component
export default function CategoryPageClient({
  category,
  initialProducts,
  subcategories,
  allCategories,
}) {
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('featured');
  const [activeSubcategory, setActiveSubcategory] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [filters, setFilters] = useState({
    priceRange: [0, 5000],
    brands: [],
    ratings: null,
    colors: [],
    sizes: [],
    inStock: false,
    onSale: false,
  });

  // Breadcrumb items
  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Categories', href: '/categories' },
    { label: category.name, href: `/categories/${category.slug}` },
  ];

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...initialProducts];

    // Filter by subcategory
    if (activeSubcategory) {
      result = result.filter((p) => p.subcategory === activeSubcategory);
    }

    // Filter by price range
    result = result.filter(
      (p) =>
        p.price >= filters.priceRange[0] &&
        p.price <= filters.priceRange[1]
    );

    // Filter by brands
    if (filters.brands.length > 0) {
      result = result.filter((p) => filters.brands.includes(p.brand));
    }

    // Filter by rating
    if (filters.ratings) {
      result = result.filter((p) => p.rating >= filters.ratings);
    }

    // Filter by in stock
    if (filters.inStock) {
      result = result.filter((p) => p.inStock !== false);
    }

    // Filter by on sale
    if (filters.onSale) {
      result = result.filter((p) => p.originalPrice && p.originalPrice > p.price);
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => (b.rating || 0) - (a.rating || 0));
        break;
      case 'newest':
        result.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
        break;
      case 'popular':
        result.sort((a, b) => (b.reviewCount || 0) - (a.reviewCount || 0));
        break;
      default:
        // featured - keep original order
        break;
    }

    return result;
  }, [initialProducts, activeSubcategory, filters, sortBy]);

  const handleFilterChange = useCallback((newFilters) => {
    setFilters(newFilters);
  }, []);

  return (
    <div className={styles.categoryPage}>
      {/* Hero Section */}
      <CategoryHero category={category} />

      {/* Breadcrumb */}
      <div className={styles.breadcrumbContainer}>
        <div className="container mx-auto px-4">
          <Breadcrumb items={breadcrumbItems} />
        </div>
      </div>

      {/* Subcategory Pills */}
      {subcategories.length > 0 && (
        <RevealOnScroll animation="fadeUp">
          <SubcategoryPills
            subcategories={subcategories}
            activeSubcategory={activeSubcategory}
            onSelect={setActiveSubcategory}
            categorySlug={category.slug}
          />
        </RevealOnScroll>
      )}

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className={styles.contentLayout}>
          {/* Filter Sidebar */}
          <aside className={styles.sidebar}>
            <FilterSidebar
              filters={filters}
              onChange={handleFilterChange}
              productCount={filteredProducts.length}
              isOpen={sidebarOpen}
              onClose={() => setSidebarOpen(false)}
            />
          </aside>

          {/* Product Area */}
          <main className={styles.mainContent}>
            {/* Toolbar */}
            <div className={styles.toolbar}>
              {/* Results count */}
              <div className={styles.resultsInfo}>
                <HiSparkles className={styles.sparkleIcon} />
                <span>
                  <strong>{filteredProducts.length}</strong> products found
                  {activeSubcategory && (
                    <span className={styles.filterBadge}>
                      in {subcategories.find((s) => s.slug === activeSubcategory)?.name}
                    </span>
                  )}
                </span>
              </div>

              <div className={styles.toolbarActions}>
                {/* Mobile Filter Toggle */}
                <motion.button
                  className={styles.filterToggle}
                  onClick={() => setSidebarOpen(true)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <FiFilter />
                  <span>Filters</span>
                  {Object.values(filters).some(
                    (v) => (Array.isArray(v) && v.length > 0) || v === true
                  ) && (
                    <span className={styles.filterBadgeCount}>
                      {
                        [
                          filters.brands.length > 0,
                          filters.colors.length > 0,
                          filters.ratings !== null,
                          filters.inStock,
                          filters.onSale,
                        ].filter(Boolean).length
                      }
                    </span>
                  )}
                </motion.button>

                {/* Sort Dropdown */}
                <select
                  className={styles.sortSelect}
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  aria-label="Sort products"
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>

                {/* View Mode Toggle */}
                <div className={styles.viewToggle}>
                  <button
                    className={`${styles.viewBtn} ${viewMode === 'grid' ? styles.activeView : ''}`}
                    onClick={() => setViewMode('grid')}
                    aria-label="Grid view"
                  >
                    <FiGrid />
                  </button>
                  <button
                    className={`${styles.viewBtn} ${viewMode === 'list' ? styles.activeView : ''}`}
                    onClick={() => setViewMode('list')}
                    aria-label="List view"
                  >
                    <FiList />
                  </button>
                </div>
              </div>
            </div>

            {/* Product Grid */}
            <AnimatePresence mode="wait">
              {filteredProducts.length > 0 ? (
                <motion.div
                  key={`${activeSubcategory}-${sortBy}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                >
                  <ProductGrid
                    products={filteredProducts}
                    viewMode={viewMode}
                    loading={false}
                  />
                </motion.div>
              ) : (
                <motion.div
                  className={styles.emptyState}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.4 }}
                >
                  <div className={styles.emptyIcon}>🔍</div>
                  <h3 className={styles.emptyTitle}>No products found</h3>
                  <p className={styles.emptyText}>
                    Try adjusting your filters or browse other categories
                  </p>
                  <motion.button
                    className={styles.clearFiltersBtn}
                    onClick={() => {
                      setFilters({
                        priceRange: [0, 5000],
                        brands: [],
                        ratings: null,
                        colors: [],
                        sizes: [],
                        inStock: false,
                        onSale: false,
                      });
                      setActiveSubcategory(null);
                    }}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Clear All Filters
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </main>
        </div>
      </div>

      {/* Other Categories Section */}
      <RevealOnScroll animation="fadeUp">
        <section className={styles.otherCategories}>
          <div className="container mx-auto px-4">
            <h2 className={styles.otherCatsTitle}>Explore More Categories</h2>
            <div className={styles.otherCatsGrid}>
              {allCategories
                .filter((cat) => cat.slug !== category.slug)
                .slice(0, 5)
                .map((cat, index) => (
                  <motion.div
                    key={cat.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link href={`/categories/${cat.slug}`} className={styles.otherCatCard}>
                      <div className={styles.otherCatImageWrap}>
                        <Image
                          src={cat.image}
                          alt={cat.name}
                          fill
                          className={styles.otherCatImage}
                        />
                      </div>
                      <div className={styles.otherCatInfo}>
                        <span className={styles.otherCatEmoji}>{cat.emoji}</span>
                        <span className={styles.otherCatName}>{cat.name}</span>
                        <FiChevronRight className={styles.otherCatArrow} />
                      </div>
                    </Link>
                  </motion.div>
                ))}
            </div>
          </div>
        </section>
      </RevealOnScroll>
    </div>
  );
}