/**
 * Axios API Instance — NexCart
 * Centralized HTTP client with interceptors for auth tokens,
 * request/response logging, and error handling.
 */

import axios from 'axios';

// ─── Base Configuration ─────────────────────────────────────

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// ─── Request Interceptor ────────────────────────────────────

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('nexcart_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Development logging
    if (import.meta.env.DEV) {
      console.log(
        `[API] ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`,
        config.params || ''
      );
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// ─── Response Interceptor ───────────────────────────────────

api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    const { response } = error;

    // Handle 401 Unauthorized — token expired / invalid
    if (response?.status === 401) {
      localStorage.removeItem('nexcart_token');
      // Redirect to login if not already there
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }

    // Handle 403 Forbidden
    if (response?.status === 403) {
      console.error('[API] Forbidden: Insufficient permissions');
    }

    // Handle 500 Server Error
    if (response?.status >= 500) {
      console.error('[API] Server error:', response?.data?.message);
    }

    return Promise.reject(error);
  }
);

export default api;
