/**
 * Auth Service — NexCart
 * API methods for authentication: login, signup, logout, token refresh, profile.
 */

import api from './api';

const AUTH_ENDPOINTS = {
  LOGIN: '/auth/login',
  SIGNUP: '/auth/signup',
  LOGOUT: '/auth/logout',
  REFRESH: '/auth/refresh',
  PROFILE: '/auth/profile',
  FORGOT_PASSWORD: '/auth/forgot-password',
  RESET_PASSWORD: '/auth/reset-password',
};

const authService = {
  /**
   * Login with email and password.
   * @param {{ email: string, password: string }} credentials
   */
  login: (credentials) => api.post(AUTH_ENDPOINTS.LOGIN, credentials),

  /**
   * Register a new user account.
   * @param {{ name: string, email: string, password: string }} userData
   */
  signup: (userData) => api.post(AUTH_ENDPOINTS.SIGNUP, userData),

  /**
   * Logout the current user.
   */
  logout: () => api.post(AUTH_ENDPOINTS.LOGOUT),

  /**
   * Refresh the authentication token.
   */
  refreshToken: () => api.post(AUTH_ENDPOINTS.REFRESH),

  /**
   * Get the current user's profile.
   */
  getProfile: () => api.get(AUTH_ENDPOINTS.PROFILE),

  /**
   * Initiate forgot password flow.
   * @param {{ email: string }} data
   */
  forgotPassword: (data) => api.post(AUTH_ENDPOINTS.FORGOT_PASSWORD, data),

  /**
   * Reset password with token.
   * @param {{ token: string, password: string }} data
   */
  resetPassword: (data) => api.post(AUTH_ENDPOINTS.RESET_PASSWORD, data),
};

export default authService;
