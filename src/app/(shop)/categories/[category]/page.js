// src/app/(shop)/categories/[category]/page.js
// Dynamic category page with filtered products

import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import CategoryPageClient from './CategoryPageClient';
import { categories } from '@/data/categories';
import { products } from '@/data/products';

// Generate static params for all categories
export async function generateStaticParams() {
  return categories.map((category) => ({
    category: category.slug,
  }));
}

// Generate metadata for SEO
export async function generateMetadata({ params }) {
  const category = categories.find((cat) => cat.slug === params.category);

  if (!category) {
    return {
      title: 'Category Not Found | BabyBliss',
    };
  }

  return {
    title: `${category.name} | BabyBliss`,
    description: `Shop the best ${category.name.toLowerCase()} for your little ones. Premium quality, safe and fun products at BabyBliss.`,
    openGraph: {
      title: `${category.name} | BabyBliss`,
      description: `Explore our ${category.name} collection`,
      images: [category.image],
    },
  };
}

// Loading skeleton for Suspense
function CategoryPageSkeleton() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="h-64 bg-gray-200 animate-pulse" />
      <div className="container mx-auto px-4 py-8">
        <div className="flex gap-8">
          <div className="w-64 hidden lg:block">
            <div className="h-96 bg-gray-200 animate-pulse rounded-2xl" />
          </div>
          <div className="flex-1">
            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="bg-gray-200 animate-pulse rounded-2xl h-80" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CategoryPage({ params }) {
  // Find the category data
  const category = categories.find((cat) => cat.slug === params.category);

  // 404 if category not found
  if (!category) {
    notFound();
  }

  // Filter products for this category
  const categoryProducts = products.filter(
    (product) =>
      product.category === params.category ||
      product.categorySlug === params.category
  );

  // Get subcategories for this category
  const subcategories = category.subcategories || [];

  return (
    <Suspense fallback={<CategoryPageSkeleton />}>
      <CategoryPageClient
        category={category}
        initialProducts={categoryProducts}
        subcategories={subcategories}
        allCategories={categories}
      />
    </Suspense>
  );
}