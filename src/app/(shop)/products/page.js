// src/app/(shop)/products/page.js
'use client';

/**
 * Products Listing Page
 * Full product listing with filters, sort, grid/list toggle
 */

import { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FilterProvider, useFilterContext } from '@/context/FilterContext';
import FilterSidebar from '@/components/layout/Sidebar/FilterSidebar';
import ProductGrid from '@/components/product/ProductGrid/ProductGrid';
import Breadcrumb from '@/components/layout/Breadcrumb/Breadcrumb';
import { SORT_OPTIONS } from '@/lib/constants';
import products from '@/data/products';

// ─── Inner component that uses context ───────────────────────
function ProductsContent() {
  const {
    filters, sort, view, isSidebarOpen, activeFilterCount,
    setSort, setView, setIsSidebarOpen, resetFilters,
  } = useFilterContext();

  // Apply filters
  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (p) => p.name.toLowerCase().includes(q) || p.brand?.toLowerCase().includes(q) || p.category?.toLowerCase().includes(q)
      );
    }
    if (filters.categories.length) result = result.filter((p) => filters.categories.includes(p.categorySlug));
    if (filters.brands.length) result = result.filter((p) => filters.brands.includes(p.brandSlug));
    if (filters.priceMin > 0) result = result.filter((p) => p.price >= filters.priceMin);
    if (filters.priceMax < 10000) result = result.filter((p) => p.price <= filters.priceMax);
    if (filters.rating > 0) result = result.filter((p) => p.rating >= filters.rating);
    if (filters.inStock) result = result.filter((p) => p.inStock);
    if (filters.onSale) result = result.filter((p) => p.discount > 0);

    switch (sort) {
      case 'price-low-high': result.sort((a, b) => a.price - b.price); break;
      case 'price-high-low': result.sort((a, b) => b.price - a.price); break;
      case 'rating': result.sort((a, b) => b.rating - a.rating); break;
      case 'discount': result.sort((a, b) => b.discount - a.discount); break;
      case 'newest': result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)); break;
      default: break;
    }

    return result;
  }, [filters, sort]);

  const [page, setPage] = useState(1);
  const LIMIT = 12;
  const paginated = filteredProducts.slice(0, page * LIMIT);
  const hasMore = paginated.length < filteredProducts.length;

  return (
    <div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Breadcrumb */}
        <Breadcrumb items={[{ label: 'Products', href: '/products' }]} />

        {/* Page header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900" style={{ fontFamily: "'Fredoka', sans-serif" }}>
              All Products
            </h1>
            <p className="text-gray-500 text-sm mt-0.5">
              {filteredProducts.length} products found
            </p>
          </div>
        </div>

        {/* Toolbar */}
        <div className="flex items-center justify-between gap-4 mb-5 bg-white rounded-2xl px-4 py-3 border border-gray-100 shadow-sm">
          {/* Left: Filter button (mobile) + active count */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-xl text-sm font-semibold text-gray-700 hover:bg-[#FF6B9D]/10 hover:text-[#FF6B9D] transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                  d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
              </svg>
              Filters
              {activeFilterCount > 0 && (
                <span className="bg-[#FF6B9D] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {activeFilterCount}
                </span>
              )}
            </button>

            {/* Active filter chips */}
            {activeFilterCount > 0 && (
              <button
                onClick={resetFilters}
                className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-gray-500 hover:text-red-500 transition-colors"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                Clear {activeFilterCount} filter{activeFilterCount > 1 ? 's' : ''}
              </button>
            )}
          </div>

          {/* Right: Sort + View toggle */}
          <div className="flex items-center gap-3">
            {/* Sort dropdown */}
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="text-sm font-semibold text-gray-700 bg-transparent outline-none cursor-pointer border border-gray-200 rounded-xl px-3 py-1.5"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>

            {/* View toggle */}
            <div className="flex border border-gray-200 rounded-xl overflow-hidden">
              {[
                { id: 'grid', icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path d="M5 3a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2V5a2 2 0 00-2-2H5zm0 8a2 2 0 00-2 2v2a2 2 0 002 2h2a2 2 0 002-2v-2a2 2 0 00-2-2H5zm6-6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V5zm0 8a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg> },
                { id: 'list', icon: <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm0 4a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z" clipRule="evenodd" /></svg> },
              ].map(({ id, icon }) => (
                <button
                  key={id}
                  onClick={() => setView(id)}
                  className={`w-9 h-9 flex items-center justify-center transition-colors ${
                    view === id ? 'bg-[#FF6B9D] text-white' : 'text-gray-400 hover:text-gray-700'
                  }`}
                  aria-label={`${id} view`}
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Main layout */}
        <div className="flex gap-6">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <FilterSidebar />
          </aside>

          {/* Product grid */}
          <div className="flex-1 min-w-0">
            <ProductGrid
              products={paginated}
              view={view}
              hasMore={hasMore}
              onLoadMore={() => setPage((p) => p + 1)}
              onReset={resetFilters}
              totalCount={filteredProducts.length}
            />
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {isSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSidebarOpen(false)}
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 400, damping: 40 }}
              className="fixed inset-y-0 left-0 w-[85vw] max-w-sm bg-white z-50 lg:hidden overflow-y-auto"
            >
              <div className="p-4 h-full">
                <FilterSidebar isDrawer onClose={() => setIsSidebarOpen(false)} />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Page wrapper with FilterProvider ────────────────────────
export default function ProductsPage() {
  return (
    <FilterProvider initialProducts={products}>
      <ProductsContent />
    </FilterProvider>
  );
}