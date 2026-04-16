// src/app/checkout/loading.js
'use client';

import LoadingSpinner from '@/components/ui/LoadingSpinner/LoadingSpinner';

export default function CheckoutLoading() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <LoadingSpinner size="lg" text="Preparing checkout..." />
    </div>
  );
}