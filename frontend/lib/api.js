/**
 * Common API Utility
 * Handles all API calls with authentication, error handling, and type safety
 */

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

/**
 * Get authentication token from localStorage
 */
const getToken = () => {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem('token');
};

/**
 * Set authentication token in localStorage
 */
export const setToken = (token) => {
  if (typeof window === 'undefined') return;
  localStorage.setItem('token', token);
};

/**
 * Remove authentication token from localStorage
 */
export const removeToken = () => {
  if (typeof window === 'undefined') return;
  localStorage.removeItem('token');
};

/**
 * Build URL with query parameters
 * @param {string} endpoint - API endpoint
 * @param {Object} params - Query parameters object
 * @returns {string} Full URL with query parameters
 */
const buildUrl = (endpoint, params) => {
  const url = new URL(endpoint, API_BASE_URL);
  
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        url.searchParams.append(key, String(value));
      }
    });
  }
  
  return url.toString();
};

/**
 * Handle API response
 * @param {Response} response - Fetch response object
 * @returns {Promise<Object>} Parsed response data
 */
const handleResponse = async (response) => {
  const contentType = response.headers.get('content-type');
  const isJson = contentType?.includes('application/json');
  
  let data;
  
  if (isJson) {
    data = await response.json();
  } else {
    const text = await response.text();
    data = { message: text || response.statusText };
  }
  
  if (!response.ok) {
    const error = {
      message: data.message || 'An error occurred',
      status: response.status,
      errors: data.errors,
    };
    
    // Handle 401 Unauthorized - token expired or invalid
    if (response.status === 401) {
      removeToken();
      // Optionally redirect to login page
      if (typeof window !== 'undefined') {
        window.location.href = '/login';
      }
    }
    
    throw error;
  }
  
  return data;
};

/**
 * Make API request
 * @param {string} endpoint - API endpoint
 * @param {Object} config - Request configuration
 * @param {boolean} config.requireAuth - Whether authentication is required (default: true)
 * @param {Object} config.params - Query parameters
 * @param {Object} config.headers - Additional headers
 * @returns {Promise<Object>} API response
 */
const apiRequest = async (endpoint, config = {}) => {
  const {
    requireAuth = true,
    params,
    headers = {},
    ...restConfig
  } = config;
  
  // Build URL with query parameters
  const url = buildUrl(endpoint, params);
  
  // Prepare headers
  const requestHeaders = {
    'Content-Type': 'application/json',
    ...headers,
  };
  
  // Add authentication token if required
  if (requireAuth) {
    const token = getToken();
    if (token) {
      requestHeaders['Authorization'] = `Bearer ${token}`;
    }
  }
  
  try {
    const response = await fetch(url, {
      ...restConfig,
      headers: requestHeaders,
    });
    
    return await handleResponse(response);
  } catch (error) {
    // Handle network errors
    if (error instanceof TypeError && error.message === 'Failed to fetch') {
      throw {
        message: 'Network error. Please check your connection.',
        status: 0,
      };
    }
    
    // Re-throw API errors
    throw error;
  }
};

/**
 * GET request
 * @param {string} endpoint - API endpoint
 * @param {Object} config - Request configuration
 * @returns {Promise<Object>} API response
 */
export const get = (endpoint, config) => {
  return apiRequest(endpoint, {
    ...config,
    method: 'GET',
  });
};

/**
 * POST request
 * @param {string} endpoint - API endpoint
 * @param {*} data - Request body data
 * @param {Object} config - Request configuration
 * @returns {Promise<Object>} API response
 */
export const post = (endpoint, data, config) => {
  return apiRequest(endpoint, {
    ...config,
    method: 'POST',
    body: data ? JSON.stringify(data) : undefined,
  });
};

/**
 * PUT request
 * @param {string} endpoint - API endpoint
 * @param {*} data - Request body data
 * @param {Object} config - Request configuration
 * @returns {Promise<Object>} API response
 */
export const put = (endpoint, data, config) => {
  return apiRequest(endpoint, {
    ...config,
    method: 'PUT',
    body: data ? JSON.stringify(data) : undefined,
  });
};

/**
 * PATCH request
 * @param {string} endpoint - API endpoint
 * @param {*} data - Request body data
 * @param {Object} config - Request configuration
 * @returns {Promise<Object>} API response
 */
export const patch = (endpoint, data, config) => {
  return apiRequest(endpoint, {
    ...config,
    method: 'PATCH',
    body: data ? JSON.stringify(data) : undefined,
  });
};

/**
 * DELETE request
 * @param {string} endpoint - API endpoint
 * @param {Object} config - Request configuration
 * @returns {Promise<Object>} API response
 */
export const del = (endpoint, config) => {
  return apiRequest(endpoint, {
    ...config,
    method: 'DELETE',
  });
};

/**
 * API Service - Export default object with all methods
 */
const api = {
  get,
  post,
  put,
  patch,
  delete: del,
  setToken,
  removeToken,
  getToken,
};

export default api;


