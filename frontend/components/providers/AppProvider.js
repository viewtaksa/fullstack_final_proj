'use client';

import { useEffect } from 'react';
import useAuthStore from '@/store/authStore';
import useOfflineStore from '@/store/offlineStore';

export default function AppProvider({ children }) {
  useEffect(() => {
    let unsubscribe;

    const initializeApp = async () => {
      // Initialize auth on mount
      const authStore = useAuthStore.getState();
      await authStore.initializeAuth();

      // Initialize offline sync after auth is ready
      const offlineStore = useOfflineStore.getState();
      unsubscribe = offlineStore.initializeOfflineSync();
    };

    // Start initialization
    initializeApp();

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  return <>{children}</>;
}
