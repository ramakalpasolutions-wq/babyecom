// src/app/(user)/loading.js
'use client';

import LoadingSpinner from '@/components/ui/LoadingSpinner/LoadingSpinner';

export default function UserLoading() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <LoadingSpinner size="md" text="Loading your account..." />
    </div>
  );
}