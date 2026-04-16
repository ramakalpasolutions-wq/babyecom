// src/app/(shop)/loading.js
'use client';

import LoadingSpinner from '@/components/ui/LoadingSpinner/LoadingSpinner';

export default function ShopLoading() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <LoadingSpinner size="lg" text="Loading..." />
    </div>
  );
}