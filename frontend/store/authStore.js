import { create } from 'zustand';

const useAuthStore = create((set, get) => ({
  // Auth State
  user: null,
  isAuthenticated: false,
  isLoading: false,
  error: null,
  token: null,

  // Initialize auth from localStorage and verify with backend
  initializeAuth: async () => {
    set({ isLoading: true });
    try {
      if (typeof window === 'undefined') return;

      const token = localStorage.getItem('jwt');
      
      // Always try to verify with backend (even if no localStorage token)
      // because token might be in HTTP-only cookie
      try {
        const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/me`, {
          method: 'GET',
          credentials: 'include', // Include HTTP-only cookies
          headers: { 
            'Content-Type': 'application/json',
            'Cache-Control': 'no-cache',
            'Pragma': 'no-cache',
          },
        });

        // Handle both 200 OK and 304 Not Modified (cached response)
        if (response.ok) {
          const data = await response.json();
          set({
            user: data.data,
            token: token || data.data.id,
            isAuthenticated: true,
            isLoading: false,
          });
          // Update localStorage if not present
          if (!token) {
            localStorage.setItem('jwt', data.data.id);
          }
        } else if (response.status === 304) {
          // 304 means token is still valid
          if (token) {
            set({
              token,
              isAuthenticated: true,
              isLoading: false,
            });
          } else {
            // Shouldn't happen, but handle it
            set({ isLoading: false });
          }
        } else if (response.status === 401) {
          // Token is invalid, clear everything
          localStorage.removeItem('jwt');
          set({
            token: null,
            user: null,
            isAuthenticated: false,
            isLoading: false,
          });
        } else {
          // Other errors (network, server error, etc)
          // Don't clear auth, just finish loading
          set({ isLoading: false });
        }
      } catch (error) {
        console.error('Failed to verify auth:', error);
        // On network error, don't immediately logout
        // But mark loading as false so protected routes work
        set({ isLoading: false });
      }
    } catch (error) {
      console.error('Failed to initialize auth:', error);
      set({ isLoading: false });
    }
  },

  // Login action
  login: async (email, password) => {
    set({ isLoading: true, error: null });
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Login failed');
      }

      const data = await response.json();
      const token = data.data.user.id; // JWT is in HTTP-only cookie

      localStorage.setItem('jwt', data.data.user.id);

      set({
        user: data.data.user,
        token,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });

      return { success: true };
    } catch (error) {
      const message = error.message || 'Login failed';
      set({ error: message, isLoading: false });
      return { success: false, error: message };
    }
  },

  // Register action
  register: async (username, email, password, passwordConfirm) => {
    set({ isLoading: true, error: null });
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ username, email, password, passwordConfirm }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Registration failed');
      }

      const data = await response.json();
      localStorage.setItem('jwt', data.data.user.id);

      set({
        user: data.data.user,
        token: data.data.user.id,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });

      return { success: true };
    } catch (error) {
      const message = error.message || 'Registration failed';
      set({ error: message, isLoading: false });
      return { success: false, error: message };
    }
  },

  // Logout action
  logout: async () => {
    try {
      await fetch(`${process.env.NEXT_PUBLIC_API_URL}/auth/logout`, {
        method: 'POST',
        credentials: 'include',
      });
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      localStorage.removeItem('jwt');
      set({
        user: null,
        token: null,
        isAuthenticated: false,
        error: null,
      });
    }
  },

  // Set user action
  setUser: (user) => set({ user }),

  // Clear error
  clearError: () => set({ error: null }),

  // Check if user is admin
  isAdmin: () => get().user?.role === 'admin',
}));

export default useAuthStore;
