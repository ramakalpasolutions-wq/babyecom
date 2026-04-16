// src/app/(auth)/error.js
'use client';

import { useEffect } from 'react';
import Button from '@/components/ui/Button/Button';

export default function AuthError({ error, reset }) {
  useEffect(() => {
    console.error('Auth error:', error);
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center">
      <div className="text-6xl mb-4">🔐</div>
      <h2 className="text-2xl font-heading font-bold text-gray-800 mb-2">
        Authentication Error
      </h2>
      <p className="text-gray-500 mb-6 max-w-md">
        Something went wrong with authentication. Please try again.
      </p>
      <Button onClick={reset} variant="primary">
        Try Again
      </Button>
    </div>
  );
}