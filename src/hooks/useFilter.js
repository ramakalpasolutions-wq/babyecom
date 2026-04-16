// src/hooks/useFilter.js
/**
 * useFilter Hook
 * Manages product filtering, sorting, and search state
 */

'use client';

import { useState, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams, usePathname } from 'next/navigation';

const DEFAULT_FILTERS = {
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
};

const DEFAULT_SORT = 'relevance';

export default function useFilter(initialProducts = []) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  // Initialize filters from URL params
  const [filters, setFilters] = useState(() => ({
    ...DEFAULT_FILTERS,
    search: searchParams.get('q') || '',
    categories: searchParams.get('categories')?.split(',').filter(Boolean) || [],
    brands: searchParams.get('brands')?.split(',').filter(Boolean) || [],
    priceMin: Number(searchParams.get('priceMin')) || 0,
    priceMax: Number(searchParams.get('priceMax')) || 10000,
    rating: Number(searchParams.get('rating')) || 0,
    inStock: searchParams.get('inStock') === 'true',
    onSale: searchParams.get('onSale') === 'true',
  }));

  const [sort, setSort] = useState(searchParams.get('sort') || DEFAULT_SORT);
  const [view, setView] = useState('grid'); // grid | list
  const [page, setPage] = useState(1);
  const ITEMS_PER_PAGE = 20;

  // Update URL with current filters
  const updateURL = useCallback((newFilters, newSort) => {
    const params = new URLSearchParams();
    if (newFilters.search) params.set('q', newFilters.search);
    if (newFilters.categories.length) params.set('categories', newFilters.categories.join(','));
    if (newFilters.brands.length) params.set('brands', newFilters.brands.join(','));
    if (newFilters.priceMin > 0) params.set('priceMin', newFilters.priceMin);
    if (newFilters.priceMax < 10000) params.set('priceMax', newFilters.priceMax);
    if (newFilters.rating > 0) params.set('rating', newFilters.rating);
    if (newFilters.inStock) params.set('inStock', 'true');
    if (newFilters.onSale) params.set('onSale', 'true');
    if (newSort !== DEFAULT_SORT) params.set('sort', newSort);

    const queryString = params.toString();
    router.replace(`${pathname}${queryString ? `?${queryString}` : ''}`, { scroll: false });
  }, [router, pathname]);

  // Update a single filter
  const updateFilter = useCallback((key, value) => {
    setFilters((prev) => {
      const newFilters = { ...prev, [key]: value };
      setPage(1);
      updateURL(newFilters, sort);
      return newFilters;
    });
  }, [sort, updateURL]);

  // Toggle array filter (categories, brands, colors, sizes)
  const toggleArrayFilter = useCallback((key, value) => {
    setFilters((prev) => {
      const arr = prev[key];
      const newArr = arr.includes(value)
        ? arr.filter((v) => v !== value)
        : [...arr, value];
      const newFilters = { ...prev, [key]: newArr };
      setPage(1);
      updateURL(newFilters, sort);
      return newFilters;
    });
  }, [sort, updateURL]);

  // Update sort
  const updateSort = useCallback((newSort) => {
    setSort(newSort);
    updateURL(filters, newSort);
    setPage(1);
  }, [filters, updateURL]);

  // Reset all filters
  const resetFilters = useCallback(() => {
    setFilters(DEFAULT_FILTERS);
    setSort(DEFAULT_SORT);
    setPage(1);
    router.replace(pathname, { scroll: false });
  }, [router, pathname]);

  // Apply filters to products
  const filteredProducts = useMemo(() => {
    let result = [...initialProducts];

    // Search
    if (filters.search) {
      const q = filters.search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.brand?.toLowerCase().includes(q) ||
          p.category?.toLowerCase().includes(q) ||
          p.tags?.some((t) => t.includes(q))
      );
    }

    // Categories
    if (filters.categories.length > 0) {
      result = result.filter((p) =>
        filters.categories.includes(p.categorySlug)
      );
    }

    // Brands
    if (filters.brands.length > 0) {
      result = result.filter((p) =>
        filters.brands.includes(p.brandSlug)
      );
    }

    // Colors
    if (filters.colors.length > 0) {
      result = result.filter((p) =>
        p.colors?.some((c) => filters.colors.includes(c.name))
      );
    }

    // Sizes
    if (filters.sizes.length > 0) {
      result = result.filter((p) =>
        p.sizes?.some((s) => filters.sizes.includes(s))
      );
    }

    // Price range
    result = result.filter(
      (p) => p.price >= filters.priceMin && p.price <= filters.priceMax
    );

    // Rating
    if (filters.rating > 0) {
      result = result.filter((p) => p.rating >= filters.rating);
    }

    // In stock
    if (filters.inStock) {
      result = result.filter((p) => p.inStock);
    }

    // On sale
    if (filters.onSale) {
      result = result.filter((p) => p.discount > 0);
    }

    // Sort
    switch (sort) {
      case 'price-low-high':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high-low':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'discount':
        result.sort((a, b) => b.discount - a.discount);
        break;
      case 'newest':
        result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;
      case 'popularity':
        result.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      default:
        break;
    }

    return result;
  }, [initialProducts, filters, sort]);

  // Paginate
  const paginatedProducts = useMemo(() => {
    return filteredProducts.slice(0, page * ITEMS_PER_PAGE);
  }, [filteredProducts, page]);

  const hasMore = paginatedProducts.length < filteredProducts.length;
  const loadMore = useCallback(() => setPage((p) => p + 1), []);

  // Active filter count
  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.categories.length) count += filters.categories.length;
    if (filters.brands.length) count += filters.brands.length;
    if (filters.colors.length) count += filters.colors.length;
    if (filters.sizes.length) count += filters.sizes.length;
    if (filters.rating > 0) count += 1;
    if (filters.priceMin > 0 || filters.priceMax < 10000) count += 1;
    if (filters.inStock) count += 1;
    if (filters.onSale) count += 1;
    return count;
  }, [filters]);

  return {
    filters,
    sort,
    view,
    page,
    filteredProducts,
    paginatedProducts,
    hasMore,
    activeFilterCount,
    updateFilter,
    toggleArrayFilter,
    updateSort,
    resetFilters,
    loadMore,
    setView,
  };
}