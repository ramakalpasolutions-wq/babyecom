// src/app/(auth)/loading.js
'use client';

import LoadingSpinner from '@/components/ui/LoadingSpinner/LoadingSpinner';

export default function AuthLoading() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <LoadingSpinner size="md" text="Loading..." />
    </div>
  );
}