// src/app/(shop)/brands/[brand]/BrandPageClient.js
'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiPackage,
  FiStar,
  FiGrid,
  FiList,
  FiChevronRight,
  FiGlobe,
  FiPhone,
  FiMail,
} from 'react-icons/fi';
import { HiBadgeCheck, HiSparkles } from 'react-icons/hi';
import { TbTruckDelivery, TbShieldCheck, TbAward } from 'react-icons/tb';
import ProductGrid from '@/components/product/ProductGrid/ProductGrid';
import FilterSidebar from '@/components/layout/Sidebar/FilterSidebar';
import Breadcrumb from '@/components/layout/Breadcrumb/Breadcrumb';
import RevealOnScroll from '@/components/effects/RevealOnScroll/RevealOnScroll';
import ParallaxWrapper from '@/components/effects/ParallaxWrapper/ParallaxWrapper';
import styles from './BrandPage.module.css';

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
];

// Brand Hero
function BrandHero({ brand }) {
  return (
    <div className={styles.brandHero}>
      {/* Background */}
      <div className={styles.heroBg}>
        {brand.bannerImage ? (
          <ParallaxWrapper speed={0.3}>
            <Image
              src={brand.bannerImage}
              alt={`${brand.name} banner`}
              fill
              style={{ objectFit: 'cover' }}
              priority
            />
          </ParallaxWrapper>
        ) : (
          <div
            className={styles.heroBgGradient}
            style={{
              background:
                brand.bgGradient ||
                'linear-gradient(135deg, #fff8fa 0%, #f0e6ff 100%)',
            }}
          />
        )}
        <div className={styles.heroOverlay} />
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 relative z-10">
        <div className={styles.heroContentWrapper}>
          {/* Brand Logo Card */}
          <motion.div
            className={styles.brandLogoCard}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <Image
              src={brand.logo}
              alt={brand.name}
              width={160}
              height={80}
              style={{ objectFit: 'contain' }}
            />
          </motion.div>

          {/* Brand Info */}
          <motion.div
            className={styles.heroInfo}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <div className={styles.brandNameRow}>
              <h1 className={styles.brandTitle}>{brand.name}</h1>
              {brand.verified && (
                <div className={styles.verifiedBadge}>
                  <HiBadgeCheck />
                  <span>Verified Brand</span>
                </div>
              )}
            </div>

            <p className={styles.brandTagline}>{brand.tagline}</p>

            {/* Stats Row */}
            <div className={styles.heroStats}>
              <div className={styles.heroStat}>
                <span className={styles.heroStatNum}>{brand.productCount || 0}+</span>
                <span className={styles.heroStatLabel}>Products</span>
              </div>
              {brand.rating && (
                <div className={styles.heroStat}>
                  <span className={styles.heroStatNum}>
                    <FiStar className={styles.starIcon} />
                    {brand.rating}
                  </span>
                  <span className={styles.heroStatLabel}>Rating</span>
                </div>
              )}
              {brand.reviewCount && (
                <div className={styles.heroStat}>
                  <span className={styles.heroStatNum}>{brand.reviewCount}+</span>
                  <span className={styles.heroStatLabel}>Reviews</span>
                </div>
              )}
              {brand.foundedYear && (
                <div className={styles.heroStat}>
                  <span className={styles.heroStatNum}>Since {brand.foundedYear}</span>
                  <span className={styles.heroStatLabel}>Est.</span>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

// Brand About
function BrandAbout({ brand }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className={styles.brandAbout}>
      <div className="container mx-auto px-4">
        <div className={styles.aboutGrid}>
          {/* Description */}
          <div className={styles.aboutText}>
            <h2 className={styles.aboutTitle}>About {brand.name}</h2>
            <div className={`${styles.aboutDesc} ${expanded ? styles.expanded : ''}`}>
              <p>{brand.description}</p>
              {brand.longDescription && <p>{brand.longDescription}</p>}
            </div>
            {brand.longDescription && (
              <button
                className={styles.readMoreBtn}
                onClick={() => setExpanded(!expanded)}
              >
                {expanded ? 'Read Less ↑' : 'Read More ↓'}
              </button>
            )}
          </div>

          {/* Brand Features */}
          <div className={styles.brandFeatures}>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}>
                <TbTruckDelivery />
              </div>
              <div>
                <h4>Fast Delivery</h4>
                <p>Ships within 24-48 hours</p>
              </div>
            </div>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}>
                <TbShieldCheck />
              </div>
              <div>
                <h4>Authentic Products</h4>
                <p>100% genuine, verified brand</p>
              </div>
            </div>
            <div className={styles.featureItem}>
              <div className={styles.featureIcon}>
                <TbAward />
              </div>
              <div>
                <h4>Award Winning</h4>
                <p>Multiple quality certifications</p>
              </div>
            </div>
            {brand.website && (
              <div className={styles.featureItem}>
                <div className={styles.featureIcon}>
                  <FiGlobe />
                </div>
                <div>
                  <h4>Official Website</h4>
                  <a
                    href={brand.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.brandLink}
                  >
                    Visit Website →
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// Main Component
export default function BrandPageClient({ brand, brandProducts, relatedBrands }) {
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState('grid');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState('all');
  const [filters, setFilters] = useState({
    priceRange: [0, 5000],
    brands: [],
    ratings: null,
    colors: [],
    sizes: [],
    inStock: false,
    onSale: false,
  });

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Brands', href: '/brands' },
    { label: brand.name, href: `/brands/${brand.slug}` },
  ];

  // Get unique categories from brand products
  const productCategories = useMemo(() => {
    const cats = [...new Set(brandProducts.map((p) => p.categoryName || p.category))];
    return cats.filter(Boolean);
  }, [brandProducts]);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...brandProducts];

    if (activeCategory !== 'all') {
      result = result.filter(
        (p) => p.category === activeCategory || p.categoryName === activeCategory
      );
    }

    if (filters.ratings) {
      result = result.filter((p) => (p.rating || 0) >= filters.ratings);
    }

    if (filters.inStock) {
      result = result.filter((p) => p.inStock !== false);
    }

    if (filters.onSale) {
      result = result.filter((p) => p.originalPrice && p.originalPrice > p.price);
    }

    result = result.filter(
      (p) => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
    );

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
      default:
        break;
    }

    return result;
  }, [brandProducts, activeCategory, filters, sortBy]);

  return (
    <div className={styles.brandPage}>
      {/* Hero */}
      <BrandHero brand={brand} />

      {/* Breadcrumb */}
      <div className={styles.breadcrumbBar}>
        <div className="container mx-auto px-4">
          <Breadcrumb items={breadcrumbItems} />
        </div>
      </div>

      {/* Brand About */}
      <RevealOnScroll animation="fadeUp">
        <BrandAbout brand={brand} />
      </RevealOnScroll>

      {/* Category Filter Tabs */}
      {productCategories.length > 1 && (
        <RevealOnScroll animation="fadeUp">
          <div className={styles.categoryTabsBar}>
            <div className="container mx-auto px-4">
              <div className={styles.categoryTabs}>
                <button
                  className={`${styles.catTab} ${activeCategory === 'all' ? styles.activeTab : ''}`}
                  onClick={() => setActiveCategory('all')}
                >
                  All Products ({brandProducts.length})
                </button>
                {productCategories.map((cat) => (
                  <button
                    key={cat}
                    className={`${styles.catTab} ${activeCategory === cat ? styles.activeTab : ''}`}
                    onClick={() => setActiveCategory(cat)}
                  >
                    {cat} ({brandProducts.filter((p) => p.category === cat || p.categoryName === cat).length})
                  </button>
                ))}
              </div>
            </div>
          </div>
        </RevealOnScroll>
      )}

      {/* Products Section */}
      <section className={styles.productsSection}>
        <div className="container mx-auto px-4">
          <div className={styles.productsLayout}>
            {/* Sidebar */}
            <aside className={styles.sidebar}>
              <FilterSidebar
                filters={filters}
                onChange={setFilters}
                productCount={filteredProducts.length}
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
              />
            </aside>

            {/* Main */}
            <div className={styles.mainContent}>
              {/* Toolbar */}
              <div className={styles.toolbar}>
                <div className={styles.toolbarLeft}>
                  <button
                    className={styles.mobileFilterBtn}
                    onClick={() => setSidebarOpen(true)}
                  >
                    <FiGrid /> Filters
                  </button>
                  <span className={styles.resultsText}>
                    <strong>{filteredProducts.length}</strong> products
                  </span>
                </div>
                <div className={styles.toolbarRight}>
                  <select
                    className={styles.sortSelect}
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    {SORT_OPTIONS.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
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

              {/* Products */}
              <AnimatePresence mode="wait">
                {filteredProducts.length > 0 ? (
                  <motion.div
                    key={`${activeCategory}-${sortBy}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    <ProductGrid products={filteredProducts} viewMode={viewMode} />
                  </motion.div>
                ) : (
                  <motion.div
                    className={styles.emptyState}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <div className={styles.emptyIcon}>📦</div>
                    <h3>No products found</h3>
                    <p>Try adjusting your filters</p>
                    <button
                      className={styles.resetFiltersBtn}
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
                        setActiveCategory('all');
                      }}
                    >
                      Reset Filters
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>

      {/* Related Brands */}
      {relatedBrands.length > 0 && (
        <RevealOnScroll animation="fadeUp">
          <section className={styles.relatedBrandsSection}>
            <div className="container mx-auto px-4">
              <h2 className={styles.relatedTitle}>
                <HiSparkles className={styles.relatedIcon} />
                Similar Brands You Might Like
              </h2>
              <div className={styles.relatedBrandsGrid}>
                {relatedBrands.map((relBrand, index) => (
                  <motion.div
                    key={relBrand.slug}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link href={`/brands/${relBrand.slug}`} className={styles.relatedBrandCard}>
                      <div className={styles.relatedLogoWrap}>
                        <Image
                          src={relBrand.logo}
                          alt={relBrand.name}
                          width={100}
                          height={50}
                          style={{ objectFit: 'contain' }}
                        />
                      </div>
                      <div className={styles.relatedBrandInfo}>
                        <span className={styles.relatedBrandName}>{relBrand.name}</span>
                        <span className={styles.relatedBrandCount}>
                          {relBrand.productCount}+ Products
                        </span>
                      </div>
                      <FiChevronRight className={styles.relatedArrow} />
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        </RevealOnScroll>
      )}
    </div>
  );
}