import { useEffect } from 'react';
import useAuthStore from '@/store/authStore';
import useOfflineStore from '@/store/offlineStore';

export const useInitializeAuth = () => {
  useEffect(() => {
    const authStore = useAuthStore.getState();
    authStore.initializeAuth();

    const offlineStore = useOfflineStore.getState();
    const unsubscribe = offlineStore.initializeOfflineSync();

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);
};
