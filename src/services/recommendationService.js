/**
 * Recommendation Service — NexCart
 * API methods for AI-powered recommendations, frequently bought together,
 * cart optimization, and trending analytics.
 */

import api from './api';

const RECOMMENDATION_ENDPOINTS = {
  RECOMMENDATIONS: '/recommendations',
  FREQUENTLY_BOUGHT: '/recommendations/frequently-bought',
  CART_OPTIMIZATION: '/recommendations/cart-optimize',
  TRENDING: '/recommendations/trending',
  RELATIONSHIPS: '/recommendations/relationships',
};

const recommendationService = {
  /**
   * Get personalized recommendations for the current user.
   * @param {{ userId?: string, limit?: number, context?: string }} params
   */
  getRecommendations: (params) =>
    api.get(RECOMMENDATION_ENDPOINTS.RECOMMENDATIONS, { params }),

  /**
   * Get "frequently bought together" products for a given product.
   * @param {string} productId
   */
  getFrequentlyBoughtTogether: (productId) =>
    api.get(`${RECOMMENDATION_ENDPOINTS.FREQUENTLY_BOUGHT}/${productId}`),

  /**
   * Get AI-powered cart optimization suggestions.
   * @param {Array<{ id: string, quantity: number }>} cartItems
   */
  getCartOptimization: (cartItems) =>
    api.post(RECOMMENDATION_ENDPOINTS.CART_OPTIMIZATION, { items: cartItems }),

  /**
   * Get trending products.
   * @param {{ limit?: number, period?: string }} params
   */
  getTrending: (params) =>
    api.get(RECOMMENDATION_ENDPOINTS.TRENDING, { params }),

  /**
   * Get product relationship data (Admin).
   * @param {{ page?: number, limit?: number }} params
   */
  getRelationships: (params) =>
    api.get(RECOMMENDATION_ENDPOINTS.RELATIONSHIPS, { params }),

  /**
   * Update product relationships (Admin).
   * @param {object} relationshipData
   */
  updateRelationships: (relationshipData) =>
    api.put(RECOMMENDATION_ENDPOINTS.RELATIONSHIPS, relationshipData),
};

export default recommendationService;
