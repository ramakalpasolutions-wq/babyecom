// src/app/(user)/error.js
'use client';

import { useEffect } from 'react';
import Button from '@/components/ui/Button/Button';

export default function UserError({ error, reset }) {
  useEffect(() => {
    console.error('User dashboard error:', error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      <div className="text-6xl mb-4">👤</div>
      <h2 className="text-2xl font-heading font-bold text-gray-800 mb-2">
        Account Error
      </h2>
      <p className="text-gray-500 mb-6 max-w-md">
        We couldn&apos;t load your account information. Please try again.
      </p>
      <div className="flex gap-4">
        <Button onClick={reset} variant="primary">
          Try Again
        </Button>
        <Button href="/" variant="outline">
          Go Home
        </Button>
      </div>
    </div>
  );
}