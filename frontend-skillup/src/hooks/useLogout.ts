'use client';

import { useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { clearAuth } from '@/src/lib/auth';

export function useLogout() {
  const router = useRouter();

  const logout = useCallback(async () => {
    try {
      // Clear all auth data (token from cookies, user from localStorage)
      clearAuth();

      // Redirect to login page
      router.push('/login');
    } catch (error) {
      console.error('Logout failed:', error);
      // Still redirect even if cleanup fails
      router.push('/login');
    }
  }, [router]);

  return { logout };
}
