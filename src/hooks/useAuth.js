// src/hooks/useAuth.js
// Custom hook for auth operations with redirect logic

'use client';

import { useCallback } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuthContext } from '@/context/AuthContext';

export function useAuth() {
  const auth = useAuthContext();
  const router = useRouter();
  const pathname = usePathname();

  /**
   * Require authentication - redirect to login if not authenticated
   */
  const requireAuth = useCallback(
    (redirectTo = pathname) => {
      if (!auth.isAuthenticated) {
        router.push(`/login?redirect=${encodeURIComponent(redirectTo)}`);
        return false;
      }
      return true;
    },
    [auth.isAuthenticated, pathname, router]
  );

  /**
   * Login and redirect
   */
  const loginAndRedirect = useCallback(
    async (email, password, redirectTo = '/') => {
      const result = await auth.login(email, password);
      if (result.success) {
        router.push(redirectTo);
      }
      return result;
    },
    [auth, router]
  );

  /**
   * Register and redirect
   */
  const registerAndRedirect = useCallback(
    async (userData, redirectTo = '/') => {
      const result = await auth.register(userData);
      if (result.success) {
        router.push(redirectTo);
      }
      return result;
    },
    [auth, router]
  );

  return {
    ...auth,
    requireAuth,
    loginAndRedirect,
    registerAndRedirect,
  };
}