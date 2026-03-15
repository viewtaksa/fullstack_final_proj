import axios from 'axios';
import useAuthStore from '@/store/authStore';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true, // Send cookies with requests
  timeout: 10000,
});

// Request interceptor - add token if available
api.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('jwt');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    
    // Disable caching for auth endpoints
    if (config.url?.includes('/auth/')) {
      config.headers['Cache-Control'] = 'no-cache';
      config.headers['Pragma'] = 'no-cache';
    }
    
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor - handle errors and token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // Handle 401 - token expired or invalid
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      // Clear auth and redirect to login
      if (typeof window !== 'undefined') {
        localStorage.removeItem('jwt');
        const authStore = useAuthStore.getState();
        authStore.logout();
        window.location.href = '/login';
      }
    }

    // Handle 403 - forbidden
    if (error.response?.status === 403) {
      console.error('Forbidden: You do not have permission to access this resource');
    }

    // Handle rate limiting
    if (error.response?.status === 429) {
      console.error(
        'Too many requests. Please try again later:',
        error.response.data?.message
      );
    }

    return Promise.reject(error);
  }
);

export default api;
