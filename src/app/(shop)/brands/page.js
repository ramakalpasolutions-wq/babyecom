// src/app/(shop)/brands/page.js
// All brands listing page with search and filtering

import { Suspense } from 'react';
import BrandsPageClient from './BrandsPageClient';
import { brands } from '@/data/brands';

export const metadata = {
  title: 'All Brands | BabyBliss',
  description:
    'Explore all premium baby and kids brands available at BabyBliss. Shop from trusted brands for your little ones.',
};

// Group brands alphabetically
function groupBrandsAlphabetically(brands) {
  const groups = {};
  brands.forEach((brand) => {
    const letter = brand.name[0].toUpperCase();
    if (!groups[letter]) groups[letter] = [];
    groups[letter].push(brand);
  });
  return Object.fromEntries(Object.entries(groups).sort());
}

// Calculate brand stats
function getBrandStats(brands) {
  const totalProducts = brands.reduce((sum, brand) => sum + (brand.productCount || 0), 0);
  const featuredCount = brands.filter((b) => b.featured).length;
  const categories = [...new Set(brands.flatMap((b) => b.categories || []))];
  return { totalProducts, featuredCount, categoryCount: categories.length };
}

export default function BrandsPage() {
  const groupedBrands = groupBrandsAlphabetically(brands);
  const stats = getBrandStats(brands);
  const featuredBrands = brands.filter((b) => b.featured);

  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-pink-200 border-t-pink-500" />
        </div>
      }
    >
      <BrandsPageClient
        allBrands={brands}
        groupedBrands={groupedBrands}
        featuredBrands={featuredBrands}
        stats={stats}
      />
    </Suspense>
  );
}