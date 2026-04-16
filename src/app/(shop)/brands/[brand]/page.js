// src/app/(shop)/brands/[brand]/page.js
// Individual brand page with products

import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import BrandPageClient from './BrandPageClient';
import { brands } from '@/data/brands';
import { products } from '@/data/products';

export async function generateStaticParams() {
  return brands.map((brand) => ({
    brand: brand.slug,
  }));
}

export async function generateMetadata({ params }) {
  const brand = brands.find((b) => b.slug === params.brand);

  if (!brand) {
    return { title: 'Brand Not Found | BabyBliss' };
  }

  return {
    title: `${brand.name} | BabyBliss`,
    description: brand.description || `Shop ${brand.name} products at BabyBliss`,
    openGraph: {
      title: `${brand.name} | BabyBliss`,
      description: brand.description,
      images: [brand.bannerImage || brand.logo],
    },
  };
}

export default function BrandPage({ params }) {
  const brand = brands.find((b) => b.slug === params.brand);

  if (!brand) notFound();

  // Get products for this brand
  const brandProducts = products.filter(
    (p) => p.brand?.toLowerCase() === brand.name.toLowerCase() ||
           p.brandSlug === brand.slug
  );

  // Related brands (same categories)
  const relatedBrands = brands
    .filter(
      (b) =>
        b.slug !== brand.slug &&
        b.categories?.some((cat) => brand.categories?.includes(cat))
    )
    .slice(0, 4);

  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gray-50 animate-pulse">
          <div className="h-72 bg-gray-200" />
          <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="h-72 bg-gray-200 rounded-2xl" />
              ))}
            </div>
          </div>
        </div>
      }
    >
      <BrandPageClient
        brand={brand}
        brandProducts={brandProducts}
        relatedBrands={relatedBrands}
      />
    </Suspense>
  );
}