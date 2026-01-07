/**
 * User API Service
 * Handles all user-related API calls
 */

import api from '../api.js';

/**
 * Get user profile
 * @returns {Promise<Object>} API response with user data
 */
export const getProfile = async () => {
  return api.get('/users/profile');
};

/**
 * Update user profile
 * @param {Object} data - User update data
 * @param {string} [data.name] - User name
 * @param {string} [data.email] - User email
 * @param {string} [data.password] - User password
 * @returns {Promise<Object>} API response with updated user data
 */
export const updateProfile = async (data) => {
  return api.put('/users/profile', data);
};

/**
 * Delete user profile
 * @returns {Promise<Object>} API response
 */
export const deleteProfile = async () => {
  const response = await api.delete('/users/profile');
  
  // Remove token after successful deletion
  if (response.success) {
    api.removeToken();
  }
  
  return response;
};

/**
 * Get all users (Admin only)
 * @param {Object} [params] - Query parameters
 * @param {number} [params.page] - Page number
 * @param {number} [params.limit] - Items per page
 * @param {string} [params.search] - Search query
 * @returns {Promise<Object>} API response with users array
 */
export const getAllUsers = async (params) => {
  return api.get('/users', {
    params,
  });
};

/**
 * Get user by ID (Admin only)
 * @param {string} id - User ID
 * @returns {Promise<Object>} API response with user data
 */
export const getUserById = async (id) => {
  return api.get(`/users/${id}`);
};

/**
 * Update user by ID (Admin only)
 * @param {string} id - User ID
 * @param {Object} data - User update data
 * @param {string} [data.name] - User name
 * @param {string} [data.email] - User email
 * @param {string} [data.password] - User password
 * @returns {Promise<Object>} API response with updated user data
 */
export const updateUser = async (id, data) => {
  return api.put(`/users/${id}`, data);
};

/**
 * Delete user by ID (Admin only)
 * @param {string} id - User ID
 * @returns {Promise<Object>} API response
 */
export const deleteUser = async (id) => {
  return api.delete(`/users/${id}`);
};

// Export all user service functions
const userService = {
  getProfile,
  updateProfile,
  deleteProfile,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};

export default userService;


