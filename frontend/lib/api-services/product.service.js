/**
 * Product API Service
 * Handles all product-related API calls
 */

import api from '../api.js';

/**
 * Get all products
 * @param {Object} [params] - Query parameters
 * @param {number} [params.page] - Page number
 * @param {number} [params.limit] - Items per page
 * @param {string} [params.search] - Search query
 * @param {string} [params.category] - Filter by category
 * @param {number} [params.minPrice] - Minimum price
 * @param {number} [params.maxPrice] - Maximum price
 * @param {boolean} [params.isActive] - Filter by active status
 * @param {string} [params.sortBy] - Sort field
 * @param {string} [params.sortOrder] - Sort order (asc/desc)
 * @returns {Promise<Object>} API response with products array
 */
export const getAllProducts = async (params) => {
  return api.get('/products', {
    params,
  });
};

/**
 * Get product by ID
 * @param {string} id - Product ID
 * @returns {Promise<Object>} API response with product data
 */
export const getProductById = async (id) => {
  return api.get(`/products/${id}`, {
    requireAuth: false,
  });
};

/**
 * Create new product
 * @param {Object} data - Product data
 * @param {string} data.name - Product name
 * @param {string} data.description - Product description
 * @param {number} data.price - Product price
 * @param {string} data.category - Product category
 * @param {string} [data.brand] - Product brand
 * @param {number} [data.stock] - Stock quantity
 * @param {string} [data.sku] - Product SKU
 * @param {string[]} [data.images] - Product images URLs
 * @param {boolean} [data.isActive] - Product active status
 * @returns {Promise<Object>} API response with created product data
 */
export const createProduct = async (data) => {
  return api.post('/products', data);
};

/**
 * Update product
 * @param {string} id - Product ID
 * @param {Object} data - Product update data
 * @param {string} [data.name] - Product name
 * @param {string} [data.description] - Product description
 * @param {number} [data.price] - Product price
 * @param {string} [data.category] - Product category
 * @param {string} [data.brand] - Product brand
 * @param {number} [data.stock] - Stock quantity
 * @param {string} [data.sku] - Product SKU
 * @param {string[]} [data.images] - Product images URLs
 * @param {boolean} [data.isActive] - Product active status
 * @returns {Promise<Object>} API response with updated product data
 */
export const updateProduct = async (id, data) => {
  return api.put(`/products/${id}`, data);
};

/**
 * Delete product
 * @param {string} id - Product ID
 * @returns {Promise<Object>} API response
 */
export const deleteProduct = async (id) => {
  return api.delete(`/products/${id}`);
};

/**
 * Get products by category
 * @param {string} category - Product category
 * @param {Object} [params] - Query parameters
 * @param {number} [params.page] - Page number
 * @param {number} [params.limit] - Items per page
 * @returns {Promise<Object>} API response with products array
 */
export const getProductsByCategory = async (category, params) => {
  return api.get(`/products/category/${category}`, {
    params,
    requireAuth: false,
  });
};

// Export all product service functions
const productService = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getProductsByCategory,
};

export default productService;

