'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { User } from '@/src/types/user';
import { getUser, setUser, removeUser, getToken, clearAuth } from '@/src/lib/auth';
import { getProfile } from '@/src/services/auth.service';

export function useAuth() {
  const [user, setUserState] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const fetchUser = useCallback(async () => {
    const token = getToken();
    if (!token) {
      setUserState(null);
      setLoading(false);
      return;
    }

    const cached = getUser();
    if (cached) {
      setUserState(cached);
      setLoading(false);
    }

    try {
      const profile = await getProfile();
      setUserState(profile);
      setUser(profile);
    } catch {
      clearAuth();
      setUserState(null);
      router.push('/login');
    } finally {
      setLoading(false);
    }
  }, [router]);

  useEffect(() => {
    fetchUser();
  }, [fetchUser]);

  const logout = useCallback(() => {
    clearAuth();
    setUserState(null);
    router.push('/login');
  }, [router]);

  return { user, loading, logout, refetch: fetchUser };
}
