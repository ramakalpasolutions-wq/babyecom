// src/app/cart/loading.js
'use client';

import { Skeleton } from '@/components/ui/Skeleton/Skeleton';

export default function CartLoading() {
  return (
    <div className="container mx-auto px-4 py-8">
      <Skeleton width={200} height={36} className="mb-8" />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} height={120} borderRadius={12} />
          ))}
        </div>
        <div>
          <Skeleton height={300} borderRadius={12} />
        </div>
      </div>
    </div>
  );
}