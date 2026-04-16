// src/context/AuthContext.js
// Authentication context

'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useStore } from '@/store';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [hydrated, setHydrated] = useState(false);

  const user = useStore((state) => state.user);
  const token = useStore((state) => state.token);
  const isAuthenticated = useStore((state) => state.isAuthenticated);
  const authLoading = useStore((state) => state.authLoading);
  const authError = useStore((state) => state.authError);

  const storeLogin = useStore((state) => state.login);
  const storeLogout = useStore((state) => state.logout);
  const updateUser = useStore((state) => state.updateUser);
  const setAuthLoading = useStore((state) => state.setAuthLoading);
  const setAuthError = useStore((state) => state.setAuthError);
  const clearAuthError = useStore((state) => state.clearAuthError);
  const addAddress = useStore((state) => state.addAddress);
  const removeAddress = useStore((state) => state.removeAddress);
  const setDefaultAddress = useStore((state) => state.setDefaultAddress);

  const router = useRouter();

  // Hydration guard
  useEffect(() => {
    setHydrated(true);
  }, []);

  /**
   * Login with email and password
   */
  const login = async (email, password) => {
    setAuthLoading(true);
    clearAuthError();

    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Login failed');
      }

      storeLogin(data.user, data.token);
      return { success: true, user: data.user };
    } catch (error) {
      setAuthError(error.message);
      return { success: false, error: error.message };
    } finally {
      setAuthLoading(false);
    }
  };

  /**
   * Register new user
   */
  const register = async (userData) => {
    setAuthLoading(true);
    clearAuthError();

    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Registration failed');
      }

      storeLogin(data.user, data.token);
      return { success: true, user: data.user };
    } catch (error) {
      setAuthError(error.message);
      return { success: false, error: error.message };
    } finally {
      setAuthLoading(false);
    }
  };

  /**
   * Logout user
   */
  const logout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
    } catch (error) {
      console.error('Logout API error:', error);
    } finally {
      storeLogout();
      router.push('/');
    }
  };

  /**
   * Update user profile
   */
  const updateProfile = async (profileData) => {
    setAuthLoading(true);
    try {
      const res = await fetch('/api/user/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(profileData),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || 'Update failed');

      updateUser(data.user);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    } finally {
      setAuthLoading(false);
    }
  };

  const value = {
    user: hydrated ? user : null,
    token: hydrated ? token : null,
    isAuthenticated: hydrated ? isAuthenticated : false,
    isLoading: authLoading,
    error: authError,
    hydrated,

    // Actions
    login,
    register,
    logout,
    updateProfile,
    updateUser,
    clearError: clearAuthError,
    addAddress,
    removeAddress,
    setDefaultAddress,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuthContext() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext must be used within AuthProvider');
  }
  return context;
}