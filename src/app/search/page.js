// src/app/search/page.js
// Search results page with suggestions and filters

import { Suspense } from 'react';
import SearchPageClient from './SearchPageClient';
import { products } from '@/data/products';
import { categories } from '@/data/categories';
import { brands } from '@/data/brands';

export function generateMetadata({ searchParams }) {
  const query = searchParams?.q || '';
  return {
    title: query
      ? `Search results for "${query}" | BabyBliss`
      : 'Search | BabyBliss',
    description: `Find baby and kids products at BabyBliss${query ? ` - Search results for "${query}"` : ''}`,
  };
}

function SearchLoadingSkeleton() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Search Bar Skeleton */}
        <div className="h-14 bg-gray-200 animate-pulse rounded-2xl mb-6 max-w-2xl mx-auto" />
        
        {/* Stats Skeleton */}
        <div className="h-8 w-64 bg-gray-200 animate-pulse rounded-full mb-8 mx-auto" />

        {/* Grid Skeleton */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-sm">
              <div className="h-56 bg-gray-200 animate-pulse" />
              <div className="p-4 space-y-2">
                <div className="h-3 bg-gray-200 animate-pulse rounded w-3/4" />
                <div className="h-3 bg-gray-100 animate-pulse rounded w-1/2" />
                <div className="h-5 bg-gray-200 animate-pulse rounded w-1/3" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function SearchPage({ searchParams }) {
  const query = searchParams?.q || '';
  const categoryFilter = searchParams?.category || 'all';

  // Perform search on server side
  const searchResults = query
    ? products.filter((product) => {
        const searchStr = query.toLowerCase();
        const matchesName = product.name?.toLowerCase().includes(searchStr);
        const matchesBrand = product.brand?.toLowerCase().includes(searchStr);
        const matchesCategory = product.categoryName?.toLowerCase().includes(searchStr);
        const matchesTags = product.tags?.some((tag) =>
          tag.toLowerCase().includes(searchStr)
        );
        const matchesDescription = product.description?.toLowerCase().includes(searchStr);

        return (
          matchesName || matchesBrand || matchesCategory || matchesTags || matchesDescription
        );
      })
    : [];

  // Get search suggestions from categories and brands
  const categorySuggestions = categories
    .filter((cat) => cat.name.toLowerCase().includes(query.toLowerCase()))
    .slice(0, 3);

  const brandSuggestions = brands
    .filter((brand) => brand.name.toLowerCase().includes(query.toLowerCase()))
    .slice(0, 3);

  // Popular searches (static data)
  const popularSearches = [
    'Baby clothes',
    'Toys for toddlers',
    'Baby care',
    'Feeding essentials',
    'Strollers',
    'Learning toys',
    'Baby monitors',
    'Nursery furniture',
  ];

  // Trending categories
  const trendingCategories = categories.slice(0, 6);

  return (
    <Suspense fallback={<SearchLoadingSkeleton />}>
      <SearchPageClient
        query={query}
        initialResults={searchResults}
        allProducts={products}
        categorySuggestions={categorySuggestions}
        brandSuggestions={brandSuggestions}
        popularSearches={popularSearches}
        trendingCategories={trendingCategories}
        categories={categories}
        brands={brands}
      />
    </Suspense>
  );
}