'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import useAuthStore from '@/store/authStore';
import { Button } from './index';

export default function Header() {
  const router = useRouter();
  const { isAuthenticated, user, logout } = useAuthStore();

  const handleLogout = async () => {
    await logout();
    router.push('/login');
  };

  return (
    <header className="glass sticky top-0 z-50 border-b border-dark-700">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/dashboard" className="text-2xl font-bold text-primary-400">
          🔮 SimpleTarot
        </Link>

        <nav className="hidden md:flex gap-6">
          {isAuthenticated && (
            <>
              <Link href="/dashboard" className="hover:text-primary-400 transition-smooth">
                Dashboard
              </Link>
              <Link href="/draw" className="hover:text-primary-400 transition-smooth">
                Draw
              </Link>
              <Link href="/history" className="hover:text-primary-400 transition-smooth">
                History
              </Link>
              {user?.role === 'admin' && (
                <Link href="/admin" className="hover:text-primary-400 transition-smooth">
                  Admin
                </Link>
              )}
            </>
          )}
        </nav>

        <div className="flex items-center gap-4">
          {isAuthenticated ? (
            <>
              <span className="text-sm text-dark-400">{user?.username}</span>
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
              >
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link href="/login">
                <Button variant="secondary" size="sm">
                  Login
                </Button>
              </Link>
              <Link href="/register">
                <Button size="sm">Register</Button>
              </Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
