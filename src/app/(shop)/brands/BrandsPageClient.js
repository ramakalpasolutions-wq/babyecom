// src/app/(shop)/brands/BrandsPageClient.js
'use client';

import { useState, useMemo, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { FiSearch, FiGrid, FiList, FiStar, FiPackage, FiFilter } from 'react-icons/fi';
import { HiSparkles, HiBadgeCheck } from 'react-icons/hi';
import RevealOnScroll from '@/components/effects/RevealOnScroll/RevealOnScroll';
import Breadcrumb from '@/components/layout/Breadcrumb/Breadcrumb';
import styles from './Brands.module.css';

// Category filters for brands
const CATEGORY_FILTERS = [
  { value: 'all', label: 'All Brands', emoji: '🏪' },
  { value: 'clothing', label: 'Clothing', emoji: '👕' },
  { value: 'toys', label: 'Toys', emoji: '🧸' },
  { value: 'feeding', label: 'Feeding', emoji: '🍼' },
  { value: 'skincare', label: 'Skincare', emoji: '🧴' },
  { value: 'safety', label: 'Safety', emoji: '🛡️' },
  { value: 'gear', label: 'Gear', emoji: '🛒' },
];

// Featured Brand Card
function FeaturedBrandCard({ brand, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <Link href={`/brands/${brand.slug}`} className={styles.featuredCard}>
        {/* Background Gradient */}
        <div
          className={styles.featuredBg}
          style={{ background: brand.bgGradient || 'linear-gradient(135deg, #fff8fa 0%, #f0e6ff 100%)' }}
        />

        {/* Premium Badge */}
        {brand.premium && (
          <div className={styles.premiumBadge}>
            <HiBadgeCheck />
            <span>Premium</span>
          </div>
        )}

        {/* Brand Logo */}
        <div className={styles.featuredLogoWrap}>
          <Image
            src={brand.logo}
            alt={brand.name}
            width={120}
            height={60}
            className={styles.featuredLogo}
            style={{ objectFit: 'contain' }}
          />
        </div>

        {/* Brand Info */}
        <div className={styles.featuredInfo}>
          <h3 className={styles.featuredName}>{brand.name}</h3>
          <p className={styles.featuredTagline}>{brand.tagline}</p>

          <div className={styles.featuredStats}>
            <span className={styles.statChip}>
              <FiPackage />
              {brand.productCount || 0}+ Products
            </span>
            {brand.rating && (
              <span className={styles.statChip}>
                <FiStar />
                {brand.rating} Rating
              </span>
            )}
          </div>
        </div>

        {/* Hover Overlay */}
        <div className={styles.featuredOverlay}>
          <span className={styles.shopNow}>Shop Now →</span>
        </div>
      </Link>
    </motion.div>
  );
}

// Regular Brand Card
function BrandCard({ brand, viewMode }) {
  const [isHovered, setIsHovered] = useState(false);

  if (viewMode === 'list') {
    return (
      <Link href={`/brands/${brand.slug}`} className={styles.brandListCard}>
        <div className={styles.listLogoWrap}>
          <Image
            src={brand.logo}
            alt={brand.name}
            width={100}
            height={50}
            style={{ objectFit: 'contain' }}
            className={`${styles.brandLogo} ${isHovered ? styles.colored : ''}`}
          />
        </div>
        <div className={styles.listInfo}>
          <div className={styles.listHeader}>
            <h3 className={styles.brandName}>{brand.name}</h3>
            {brand.verified && (
              <HiBadgeCheck className={styles.verifiedIcon} />
            )}
          </div>
          <p className={styles.brandDesc}>{brand.description}</p>
          <div className={styles.brandMeta}>
            {brand.categories?.slice(0, 3).map((cat) => (
              <span key={cat} className={styles.categoryTag}>{cat}</span>
            ))}
          </div>
        </div>
        <div className={styles.listActions}>
          <span className={styles.productCount}>{brand.productCount}+ Products</span>
          <span className={styles.exploreLink}>Explore →</span>
        </div>
      </Link>
    );
  }

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
    >
      <Link
        href={`/brands/${brand.slug}`}
        className={styles.brandGridCard}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Logo Area */}
        <div className={styles.logoArea}>
          <Image
            src={brand.logo}
            alt={brand.name}
            width={120}
            height={60}
            style={{ objectFit: 'contain' }}
            className={`${styles.brandLogo} ${isHovered ? styles.colored : ''}`}
          />
        </div>

        {/* Info Area */}
        <div className={styles.brandCardInfo}>
          <h3 className={styles.brandCardName}>{brand.name}</h3>
          {brand.verified && (
            <div className={styles.verifiedBadge}>
              <HiBadgeCheck />
              <span>Verified</span>
            </div>
          )}
          <p className={styles.brandCardCount}>{brand.productCount}+ Products</p>
        </div>

        {/* Hover Effect */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              className={styles.cardHoverEffect}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <span>Explore Brand</span>
            </motion.div>
          )}
        </AnimatePresence>
      </Link>
    </motion.div>
  );
}

// Main Brands Page Client
export default function BrandsPageClient({
  allBrands,
  groupedBrands,
  featuredBrands,
  stats,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [viewMode, setViewMode] = useState('grid');
  const [alphabetFilter, setAlphabetFilter] = useState(null);
  const searchRef = useRef(null);

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Brands', href: '/brands' },
  ];

  // Filter brands
  const filteredBrands = useMemo(() => {
    return allBrands.filter((brand) => {
      const matchesSearch =
        !searchQuery ||
        brand.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        brand.description?.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory =
        activeCategory === 'all' ||
        brand.categories?.includes(activeCategory);

      const matchesAlphabet =
        !alphabetFilter ||
        brand.name[0].toUpperCase() === alphabetFilter;

      return matchesSearch && matchesCategory && matchesAlphabet;
    });
  }, [allBrands, searchQuery, activeCategory, alphabetFilter]);

  // Group filtered brands
  const filteredGrouped = useMemo(() => {
    const groups = {};
    filteredBrands.forEach((brand) => {
      const letter = brand.name[0].toUpperCase();
      if (!groups[letter]) groups[letter] = [];
      groups[letter].push(brand);
    });
    return Object.fromEntries(Object.entries(groups).sort());
  }, [filteredBrands]);

  // All available alphabet letters
  const availableLetters = Object.keys(groupedBrands);

  return (
    <div className={styles.brandsPage}>
      {/* Page Header */}
      <div className={styles.pageHeader}>
        <div className="container mx-auto px-4">
          <Breadcrumb items={breadcrumbItems} />

          <div className={styles.headerContent}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className={styles.pageTitle}>
                <HiSparkles className={styles.titleIcon} />
                Our Brand Partners
              </h1>
              <p className={styles.pageSubtitle}>
                Shop from {allBrands.length}+ trusted brands, carefully curated for your little ones
              </p>
            </motion.div>

            {/* Stats */}
            <motion.div
              className={styles.statsRow}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <div className={styles.statBox}>
                <span className={styles.statNum}>{allBrands.length}+</span>
                <span className={styles.statLabel}>Brands</span>
              </div>
              <div className={styles.statBox}>
                <span className={styles.statNum}>{stats.totalProducts.toLocaleString()}+</span>
                <span className={styles.statLabel}>Products</span>
              </div>
              <div className={styles.statBox}>
                <span className={styles.statNum}>{stats.featuredCount}</span>
                <span className={styles.statLabel}>Featured</span>
              </div>
              <div className={styles.statBox}>
                <span className={styles.statNum}>{stats.categoryCount}+</span>
                <span className={styles.statLabel}>Categories</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Featured Brands */}
      {featuredBrands.length > 0 && (
        <section className={styles.featuredSection}>
          <div className="container mx-auto px-4">
            <RevealOnScroll animation="fadeUp">
              <h2 className={styles.sectionTitle}>
                <span>⭐</span> Featured Brands
              </h2>
            </RevealOnScroll>
            <div className={styles.featuredGrid}>
              {featuredBrands.slice(0, 6).map((brand, index) => (
                <FeaturedBrandCard key={brand.slug} brand={brand} index={index} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Search & Filter Bar */}
      <div className={styles.searchFilterSection}>
        <div className="container mx-auto px-4">
          <div className={styles.searchFilterBar}>
            {/* Search Input */}
            <div className={styles.searchBox} ref={searchRef}>
              <FiSearch className={styles.searchIcon} />
              <input
                type="text"
                className={styles.searchInput}
                placeholder="Search brands..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  className={styles.clearSearch}
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                >
                  ×
                </button>
              )}
            </div>

            {/* Category Filter */}
            <div className={styles.categoryFilters}>
              {CATEGORY_FILTERS.map((cat) => (
                <button
                  key={cat.value}
                  className={`${styles.categoryFilterBtn} ${activeCategory === cat.value ? styles.activeFilter : ''}`}
                  onClick={() => setActiveCategory(cat.value)}
                >
                  <span>{cat.emoji}</span>
                  <span>{cat.label}</span>
                </button>
              ))}
            </div>

            {/* View Mode */}
            <div className={styles.viewModeToggle}>
              <button
                className={`${styles.viewModeBtn} ${viewMode === 'grid' ? styles.activeMode : ''}`}
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
              >
                <FiGrid />
              </button>
              <button
                className={`${styles.viewModeBtn} ${viewMode === 'list' ? styles.activeMode : ''}`}
                onClick={() => setViewMode('list')}
                aria-label="List view"
              >
                <FiList />
              </button>
            </div>
          </div>

          {/* Alphabet Filter */}
          <div className={styles.alphabetFilter}>
            <button
              className={`${styles.alphaBtn} ${!alphabetFilter ? styles.activeAlpha : ''}`}
              onClick={() => setAlphabetFilter(null)}
            >
              ALL
            </button>
            {availableLetters.map((letter) => (
              <button
                key={letter}
                className={`${styles.alphaBtn} ${alphabetFilter === letter ? styles.activeAlpha : ''}`}
                onClick={() =>
                  setAlphabetFilter(alphabetFilter === letter ? null : letter)
                }
              >
                {letter}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Brands Listing */}
      <div className={styles.brandsListing}>
        <div className="container mx-auto px-4">
          {/* Results count */}
          <div className={styles.resultsBar}>
            <span className={styles.resultsCount}>
              Showing <strong>{filteredBrands.length}</strong> of{' '}
              <strong>{allBrands.length}</strong> brands
            </span>
          </div>

          <AnimatePresence mode="wait">
            {filteredBrands.length === 0 ? (
              <motion.div
                className={styles.noResults}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className={styles.noResultsIcon}>🔍</div>
                <h3>No brands found</h3>
                <p>Try a different search term or category</p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setActiveCategory('all');
                    setAlphabetFilter(null);
                  }}
                  className={styles.resetBtn}
                >
                  Reset Filters
                </button>
              </motion.div>
            ) : (
              <motion.div
                key={`${searchQuery}-${activeCategory}-${alphabetFilter}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {/* Grouped by Letter */}
                {Object.entries(filteredGrouped).map(([letter, letterBrands]) => (
                  <div key={letter} className={styles.letterGroup} id={`letter-${letter}`}>
                    <div className={styles.letterHeader}>
                      <span className={styles.letterLabel}>{letter}</span>
                      <div className={styles.letterDivider} />
                      <span className={styles.letterCount}>{letterBrands.length} brands</span>
                    </div>

                    <div
                      className={
                        viewMode === 'grid' ? styles.brandsGridView : styles.brandsListView
                      }
                    >
                      {letterBrands.map((brand, idx) => (
                        <motion.div
                          key={brand.slug}
                          initial={{ opacity: 0, y: 20 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: idx * 0.05, duration: 0.4 }}
                        >
                          <BrandCard brand={brand} viewMode={viewMode} />
                        </motion.div>
                      ))}
                    </div>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}