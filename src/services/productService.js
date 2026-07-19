/**
 * Product Service — NexCart
 * API methods for products: listing, detail, categories, search, and admin CRUD.
 */

import api from './api';

const PRODUCT_ENDPOINTS = {
  PRODUCTS: '/products',
  CATEGORIES: '/categories',
  SEARCH: '/products/search',
};

const productService = {
  /**
   * Get paginated product listing with optional filters.
   * @param {{ page?: number, limit?: number, category?: string, sort?: string, search?: string }} params
   */
  getProducts: (params) => api.get(PRODUCT_ENDPOINTS.PRODUCTS, { params }),

  /**
   * Get a single product by ID.
   * @param {string} productId
   */
  getProductById: (productId) =>
    api.get(`${PRODUCT_ENDPOINTS.PRODUCTS}/${productId}`),

  /**
   * Search products by query string.
   * @param {string} query
   */
  searchProducts: (query) =>
    api.get(PRODUCT_ENDPOINTS.SEARCH, { params: { q: query } }),

  /**
   * Get all product categories.
   */
  getCategories: () => api.get(PRODUCT_ENDPOINTS.CATEGORIES),

  // ─── Admin CRUD ─────────────────────────────────────────

  /**
   * Create a new product (Admin).
   * @param {object} productData
   */
  createProduct: (productData) =>
    api.post(PRODUCT_ENDPOINTS.PRODUCTS, productData),

  /**
   * Update an existing product (Admin).
   * @param {string} productId
   * @param {object} productData
   */
  updateProduct: (productId, productData) =>
    api.put(`${PRODUCT_ENDPOINTS.PRODUCTS}/${productId}`, productData),

  /**
   * Delete a product (Admin).
   * @param {string} productId
   */
  deleteProduct: (productId) =>
    api.delete(`${PRODUCT_ENDPOINTS.PRODUCTS}/${productId}`),
};

export default productService;
