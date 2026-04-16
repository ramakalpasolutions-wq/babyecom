// src/context/FilterContext.js
/**
 * FilterContext
 * Global filter state shared between sidebar and product grid
 */

'use client';

import { createContext, useContext, useState, useCallback, useMemo } from 'react';

const FilterContext = createContext(null);

export function FilterProvider({ children, initialProducts = [] }) {
  const [filters, setFilters] = useState({
    search: '',
    categories: [],
    brands: [],
    colors: [],
    sizes: [],
    rating: 0,
    priceMin: 0,
    priceMax: 10000,
    inStock: false,
    onSale: false,
  });

  const [sort, setSort] = useState('relevance');
  const [view, setView] = useState('grid');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const updateFilter = useCallback((key, value) => {
    setFilters((prev) => ({ ...prev, [key]: value }));
  }, []);

  const toggleArrayFilter = useCallback((key, value) => {
    setFilters((prev) => {
      const arr = prev[key];
      return {
        ...prev,
        [key]: arr.includes(value) ? arr.filter((v) => v !== value) : [...arr, value],
      };
    });
  }, []);

  const resetFilters = useCallback(() => {
    setFilters({
      search: '',
      categories: [],
      brands: [],
      colors: [],
      sizes: [],
      rating: 0,
      priceMin: 0,
      priceMax: 10000,
      inStock: false,
      onSale: false,
    });
    setSort('relevance');
  }, []);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.categories.length) count += filters.categories.length;
    if (filters.brands.length) count += filters.brands.length;
    if (filters.colors.length) count += filters.colors.length;
    if (filters.sizes.length) count += filters.sizes.length;
    if (filters.rating > 0) count++;
    if (filters.priceMin > 0 || filters.priceMax < 10000) count++;
    if (filters.inStock) count++;
    if (filters.onSale) count++;
    return count;
  }, [filters]);

  const value = useMemo(() => ({
    filters,
    sort,
    view,
    isSidebarOpen,
    activeFilterCount,
    initialProducts,
    updateFilter,
    toggleArrayFilter,
    resetFilters,
    setSort,
    setView,
    setIsSidebarOpen,
  }), [
    filters, sort, view, isSidebarOpen, activeFilterCount,
    initialProducts, updateFilter, toggleArrayFilter, resetFilters,
  ]);

  return (
    <FilterContext.Provider value={value}>
      {children}
    </FilterContext.Provider>
  );
}

export function useFilterContext() {
  const ctx = useContext(FilterContext);
  if (!ctx) throw new Error('useFilterContext must be used within FilterProvider');
  return ctx;
}

export default FilterContext;