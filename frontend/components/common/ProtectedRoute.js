'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import useAuthStore from '@/store/authStore';

export default function ProtectedRoute({ children }) {
  const router = useRouter();
  const { isAuthenticated, isLoading, token } = useAuthStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    // Don't check auth until component is mounted (hydration)
    if (!mounted) return;

    // If still loading, wait for auth check to complete
    if (isLoading) return;

    // If not authenticated AND no token in localStorage, redirect to login
    if (!isAuthenticated && !token) {
      router.push('/login');
    }
  }, [isAuthenticated, isLoading, token, router, mounted]);

  // Show loading while hydrating or checking auth
  if (!mounted || isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="mb-4 w-16 h-16 mx-auto border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
          <p>Loading...</p>
        </div>
      </div>
    );
  }

  // If not authenticated, don't render children
  if (!isAuthenticated && !token) {
    return null;
  }

  return children;
}

