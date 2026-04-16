// src/app/(shop)/layout.js
/**
 * Shop Layout
 * Wraps all shop pages with consistent structure
 */

import { Suspense } from 'react';

export const metadata = {
  title: {
    template: '%s | BabyBliss Shop',
    default: 'Shop | BabyBliss',
  },
};

export default function ShopLayout({ children }) {
  return (
    <Suspense fallback={null}>
      <div className="min-h-screen bg-[#FFF8FA]">
        {children}
      </div>
    </Suspense>
  );
}