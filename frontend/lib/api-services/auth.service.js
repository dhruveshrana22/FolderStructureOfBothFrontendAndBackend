/**
 * Authentication API Service
 * Handles all authentication-related API calls
 */

import api from '../api.js';

/**
 * Register a new user
 * @param {Object} data - Registration data
 * @param {string} data.name - User name
 * @param {string} data.email - User email
 * @param {string} data.password - User password
 * @param {string} [data.confirmPassword] - Password confirmation
 * @returns {Promise<Object>} API response with user and token
 */
export const register = async (data) => {
  const response = await api.post('/auth/register', data, {
    requireAuth: false,
  });
  
  // Store token if registration is successful
  if (response.success && response.data?.token) {
    api.setToken(response.data.token);
  }
  
  return response;
};

/**
 * Login user
 * @param {Object} data - Login credentials
 * @param {string} data.email - User email
 * @param {string} data.password - User password
 * @returns {Promise<Object>} API response with user and token
 */
export const login = async (data) => {
  const response = await api.post('/auth/login', data, {
    requireAuth: false,
  });
  
  // Store token if login is successful
  if (response.success && response.data?.token) {
    api.setToken(response.data.token);
  }
  
  return response;
};

/**
 * Logout user
 * @returns {Promise<Object>} API response
 */
export const logout = async () => {
  try {
    await api.post('/auth/logout');
  } catch (error) {
    // Continue with logout even if API call fails
    console.error('Logout error:', error);
  } finally {
    // Always remove token from localStorage
    api.removeToken();
  }
  
  return { success: true, message: 'Logged out successfully' };
};

/**
 * Get current user
 * @returns {Promise<Object>} API response with user data
 */
export const getMe = async () => {
  return api.get('/auth/me');
};

/**
 * Refresh access token
 * @returns {Promise<Object>} API response with new token
 */
export const refreshToken = async () => {
  const response = await api.post('/auth/refresh-token', {}, {
    requireAuth: false,
  });
  
  // Update token if refresh is successful
  if (response.success && response.data?.token) {
    api.setToken(response.data.token);
  }
  
  return response;
};

/**
 * Request password reset
 * @param {Object} data - Password reset request data
 * @param {string} data.email - User email
 * @returns {Promise<Object>} API response
 */
export const forgotPassword = async (data) => {
  return api.post('/auth/forgot-password', data, {
    requireAuth: false,
  });
};

/**
 * Reset password
 * @param {Object} data - Password reset data
 * @param {string} data.token - Reset token
 * @param {string} data.password - New password
 * @param {string} [data.confirmPassword] - Password confirmation
 * @returns {Promise<Object>} API response
 */
export const resetPassword = async (data) => {
  return api.post('/auth/reset-password', data, {
    requireAuth: false,
  });
};

// Export all auth service functions
const authService = {
  register,
  login,
  logout,
  getMe,
  refreshToken,
  forgotPassword,
  resetPassword,
};

export default authService;


