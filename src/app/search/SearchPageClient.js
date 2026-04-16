// src/app/search/SearchPageClient.js
'use client';

import { useState, useMemo, useEffect, useCallback, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  FiSearch,
  FiX,
  FiGrid,
  FiList,
  FiClock,
  FiTrendingUp,
  FiChevronRight,
  FiFilter,
} from 'react-icons/fi';
import { HiSparkles } from 'react-icons/hi';
import ProductGrid from '@/components/product/ProductGrid/ProductGrid';
import FilterSidebar from '@/components/layout/Sidebar/FilterSidebar';
import Breadcrumb from '@/components/layout/Breadcrumb/Breadcrumb';
import RevealOnScroll from '@/components/effects/RevealOnScroll/RevealOnScroll';
import styles from './Search.module.css';

const SORT_OPTIONS = [
  { value: 'relevance', label: 'Most Relevant' },
  { value: 'newest', label: 'Newest First' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'rating', label: 'Top Rated' },
  { value: 'popular', label: 'Most Popular' },
];

// Recent searches stored in localStorage
const MAX_RECENT_SEARCHES = 8;

function getRecentSearches() {
  if (typeof window === 'undefined') return [];
  try {
    return JSON.parse(localStorage.getItem('babybliss_recent_searches') || '[]');
  } catch {
    return [];
  }
}

function addRecentSearch(query) {
  if (!query?.trim() || typeof window === 'undefined') return;
  try {
    const recent = getRecentSearches();
    const filtered = recent.filter((s) => s !== query);
    const updated = [query, ...filtered].slice(0, MAX_RECENT_SEARCHES);
    localStorage.setItem('babybliss_recent_searches', JSON.stringify(updated));
  } catch {
    // ignore
  }
}

// Search Input Bar Component
function SearchBar({ initialQuery, onSearch }) {
  const [inputValue, setInputValue] = useState(initialQuery);
  const [isFocused, setIsFocused] = useState(false);
  const [recentSearches, setRecentSearches] = useState([]);
  const inputRef = useRef(null);

  useEffect(() => {
    setRecentSearches(getRecentSearches());
  }, []);

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (inputValue.trim()) {
      onSearch(inputValue.trim());
      addRecentSearch(inputValue.trim());
      setRecentSearches(getRecentSearches());
      setIsFocused(false);
      inputRef.current?.blur();
    }
  };

  const handleSuggestionClick = (suggestion) => {
    setInputValue(suggestion);
    onSearch(suggestion);
    addRecentSearch(suggestion);
    setRecentSearches(getRecentSearches());
    setIsFocused(false);
  };

  const clearRecent = () => {
    localStorage.removeItem('babybliss_recent_searches');
    setRecentSearches([]);
  };

  return (
    <div className={styles.searchBarWrapper}>
      <form onSubmit={handleSubmit} className={styles.searchForm}>
        <div className={`${styles.searchInputWrap} ${isFocused ? styles.focused : ''}`}>
          <FiSearch className={styles.searchBarIcon} />
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setTimeout(() => setIsFocused(false), 200)}
            placeholder="Search for products, brands, categories..."
            className={styles.searchBarInput}
            aria-label="Search products"
            autoComplete="off"
          />
          {inputValue && (
            <button
              type="button"
              className={styles.clearBtn}
              onClick={() => {
                setInputValue('');
                onSearch('');
                inputRef.current?.focus();
              }}
              aria-label="Clear search"
            >
              <FiX />
            </button>
          )}
          <button type="submit" className={styles.searchSubmitBtn}>
            <FiSearch />
            <span>Search</span>
          </button>
        </div>
      </form>

      {/* Dropdown suggestions */}
      <AnimatePresence>
        {isFocused && !inputValue && recentSearches.length > 0 && (
          <motion.div
            className={styles.suggestionsDropdown}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            <div className={styles.suggestionHeader}>
              <span>
                <FiClock className={styles.suggestionIcon} /> Recent Searches
              </span>
              <button onClick={clearRecent} className={styles.clearRecentBtn}>
                Clear all
              </button>
            </div>
            {recentSearches.map((search) => (
              <button
                key={search}
                className={styles.suggestionItem}
                onClick={() => handleSuggestionClick(search)}
              >
                <FiClock className={styles.suggestionItemIcon} />
                <span>{search}</span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// No Results Component
function NoResults({ query, popularSearches, trendingCategories, onSearch }) {
  return (
    <div className={styles.noResultsContainer}>
      <motion.div
        className={styles.noResultsContent}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Icon */}
        <div className={styles.noResultsEmoji}>🔍</div>

        <h2 className={styles.noResultsTitle}>
          No results for &ldquo;{query}&rdquo;
        </h2>
        <p className={styles.noResultsSubtitle}>
          Don&rsquo;t worry! Try different keywords or browse our popular categories
        </p>

        {/* Suggestions */}
        <div className={styles.didYouMean}>
          <h3 className={styles.didYouMeanTitle}>Popular Searches</h3>
          <div className={styles.popularSearchChips}>
            {popularSearches.map((search) => (
              <button
                key={search}
                className={styles.popularChip}
                onClick={() => onSearch(search)}
              >
                <FiTrendingUp className={styles.trendIcon} />
                {search}
              </button>
            ))}
          </div>
        </div>

        {/* Trending Categories */}
        <div className={styles.trendingCats}>
          <h3 className={styles.trendingTitle}>Browse Categories</h3>
          <div className={styles.trendingCatsGrid}>
            {trendingCategories.map((cat) => (
              <Link key={cat.slug} href={`/categories/${cat.slug}`} className={styles.trendingCatCard}>
                <span className={styles.trendingCatEmoji}>{cat.emoji}</span>
                <span className={styles.trendingCatName}>{cat.name}</span>
                <FiChevronRight className={styles.catArrow} />
              </Link>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// Empty State - No query
function EmptySearch({ popularSearches, trendingCategories, onSearch }) {
  return (
    <div className={styles.emptySearchContainer}>
      {/* Popular Searches */}
      <RevealOnScroll animation="fadeUp">
        <div className={styles.popularSearchSection}>
          <h2 className={styles.popularTitle}>
            <FiTrendingUp className={styles.trendingIcon} />
            Popular Searches
          </h2>
          <div className={styles.popularGrid}>
            {popularSearches.map((search, index) => (
              <motion.button
                key={search}
                className={styles.popularSearchBtn}
                onClick={() => onSearch(search)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <FiSearch className={styles.popularSearchIcon} />
                {search}
              </motion.button>
            ))}
          </div>
        </div>
      </RevealOnScroll>

      {/* Trending Categories */}
      <RevealOnScroll animation="fadeUp">
        <div className={styles.trendingSection}>
          <h2 className={styles.trendingSectionTitle}>
            <HiSparkles className={styles.sparkleIcon} />
            Trending Categories
          </h2>
          <div className={styles.trendingCategoriesGrid}>
            {trendingCategories.map((cat, index) => (
              <motion.div
                key={cat.slug}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={`/categories/${cat.slug}`} className={styles.trendingCatBigCard}>
                  <div className={styles.trendingCardImage}>
                    <Image
                      src={cat.image}
                      alt={cat.name}
                      fill
                      style={{ objectFit: 'cover' }}
                    />
                    <div className={styles.trendingCardOverlay} />
                  </div>
                  <div className={styles.trendingCardContent}>
                    <span className={styles.trendingCardEmoji}>{cat.emoji}</span>
                    <span className={styles.trendingCardName}>{cat.name}</span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </RevealOnScroll>
    </div>
  );
}

// Main Search Page Client
export default function SearchPageClient({
  query: initialQuery,
  initialResults,
  allProducts,
  categorySuggestions,
  brandSuggestions,
  popularSearches,
  trendingCategories,
  categories,
  brands,
}) {
  const router = useRouter();
  const searchParamsHook = useSearchParams();

  const [query, setQuery] = useState(initialQuery);
  const [results, setResults] = useState(initialResults);
  const [sortBy, setSortBy] = useState('relevance');
  const [viewMode, setViewMode] = useState('grid');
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
  const [isSearching, setIsSearching] = useState(false);

  const breadcrumbItems = [
    { label: 'Home', href: '/' },
    { label: 'Search', href: '/search' },
    ...(query ? [{ label: `"${query}"`, href: `/search?q=${query}` }] : []),
  ];

  // Handle search
  const handleSearch = useCallback(
    (newQuery) => {
      setQuery(newQuery);
      setIsSearching(true);

      // Update URL
      const params = new URLSearchParams(searchParamsHook);
      if (newQuery) {
        params.set('q', newQuery);
      } else {
        params.delete('q');
      }
      router.push(`/search?${params.toString()}`, { scroll: false });

      // Perform client-side search
      if (newQuery.trim()) {
        const searchStr = newQuery.toLowerCase();
        const searchResults = allProducts.filter((product) => {
          return (
            product.name?.toLowerCase().includes(searchStr) ||
            product.brand?.toLowerCase().includes(searchStr) ||
            product.categoryName?.toLowerCase().includes(searchStr) ||
            product.tags?.some((tag) => tag.toLowerCase().includes(searchStr)) ||
            product.description?.toLowerCase().includes(searchStr)
          );
        });
        setResults(searchResults);
      } else {
        setResults([]);
      }

      setTimeout(() => setIsSearching(false), 300);
    },
    [allProducts, router, searchParamsHook]
  );

  // Apply filters and sorting to results
  const filteredResults = useMemo(() => {
    let result = [...results];

    // Apply filters
    result = result.filter(
      (p) => p.price >= filters.priceRange[0] && p.price <= filters.priceRange[1]
    );

    if (filters.brands.length > 0) {
      result = result.filter((p) => filters.brands.includes(p.brand));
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

    // Apply sorting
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
        // relevance - keep as-is
        break;
    }

    return result;
  }, [results, filters, sortBy]);

  return (
    <div className={styles.searchPage}>
      {/* Search Header */}
      <div className={styles.searchHeader}>
        <div className="container mx-auto px-4">
          <Breadcrumb items={breadcrumbItems} />

          <div className={styles.searchHeaderContent}>
            <h1 className={styles.searchTitle}>
              {query ? (
                <>
                  Search results for{' '}
                  <span className={styles.queryHighlight}>&ldquo;{query}&rdquo;</span>
                </>
              ) : (
                'Search Products'
              )}
            </h1>

            {/* Search Bar */}
            <SearchBar initialQuery={query} onSearch={handleSearch} />

            {/* Result count */}
            {query && (
              <motion.p
                className={styles.resultCount}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                key={results.length}
              >
                {isSearching ? (
                  'Searching...'
                ) : (
                  <>
                    Found <strong>{filteredResults.length}</strong> results
                    {results.length !== filteredResults.length && (
                      <span> ({results.length} total, {results.length - filteredResults.length} filtered)</span>
                    )}
                  </>
                )}
              </motion.p>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {!query ? (
          /* Empty State - No search query */
          <EmptySearch
            popularSearches={popularSearches}
            trendingCategories={trendingCategories}
            onSearch={handleSearch}
          />
        ) : results.length === 0 && !isSearching ? (
          /* No results found */
          <NoResults
            query={query}
            popularSearches={popularSearches}
            trendingCategories={trendingCategories}
            onSearch={handleSearch}
          />
        ) : (
          /* Search Results */
          <div className={styles.resultsLayout}>
            {/* Filter Sidebar */}
            <aside className={styles.sidebar}>
              <FilterSidebar
                filters={filters}
                onChange={setFilters}
                productCount={filteredResults.length}
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
              />
            </aside>

            {/* Results Area */}
            <div className={styles.resultsArea}>
              {/* Category & Brand Matches */}
              {(categorySuggestions.length > 0 || brandSuggestions.length > 0) && (
                <div className={styles.quickMatches}>
                  {categorySuggestions.length > 0 && (
                    <div className={styles.quickMatchGroup}>
                      <span className={styles.quickMatchLabel}>Categories:</span>
                      {categorySuggestions.map((cat) => (
                        <Link
                          key={cat.slug}
                          href={`/categories/${cat.slug}`}
                          className={styles.quickMatchChip}
                        >
                          {cat.emoji} {cat.name}
                          <FiChevronRight />
                        </Link>
                      ))}
                    </div>
                  )}
                  {brandSuggestions.length > 0 && (
                    <div className={styles.quickMatchGroup}>
                      <span className={styles.quickMatchLabel}>Brands:</span>
                      {brandSuggestions.map((brand) => (
                        <Link
                          key={brand.slug}
                          href={`/brands/${brand.slug}`}
                          className={styles.quickMatchChip}
                        >
                          🏷️ {brand.name}
                          <FiChevronRight />
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              )}

              {/* Toolbar */}
              <div className={styles.toolbar}>
                <div className={styles.toolbarLeft}>
                  <button
                    className={styles.filterToggleBtn}
                    onClick={() => setSidebarOpen(true)}
                  >
                    <FiFilter /> Filters
                  </button>
                  <span className={styles.resultsText}>
                    <HiSparkles className={styles.sparkle} />
                    <strong>{filteredResults.length}</strong> products found
                  </span>
                </div>

                <div className={styles.toolbarRight}>
                  <select
                    className={styles.sortSelect}
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    aria-label="Sort results"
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
                {isSearching ? (
                  <motion.div
                    key="searching"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className={styles.searchingState}
                  >
                    <div className={styles.searchingSpinner} />
                    <p>Searching for &ldquo;{query}&rdquo;...</p>
                  </motion.div>
                ) : filteredResults.length > 0 ? (
                  <motion.div
                    key={`${query}-${sortBy}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                  >
                    <ProductGrid products={filteredResults} viewMode={viewMode} />
                  </motion.div>
                ) : (
                  <motion.div
                    key="no-filtered-results"
                    className={styles.noFilteredResults}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    <div className={styles.noFilteredIcon}>🎛️</div>
                    <h3>No products match your filters</h3>
                    <p>Try adjusting or clearing the filters</p>
                    <button
                      className={styles.clearFiltersBtn}
                      onClick={() =>
                        setFilters({
                          priceRange: [0, 5000],
                          brands: [],
                          ratings: null,
                          colors: [],
                          sizes: [],
                          inStock: false,
                          onSale: false,
                        })
                      }
                    >
                      Clear Filters
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}