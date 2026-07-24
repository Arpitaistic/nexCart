import axios from 'axios';
import { PRODUCTS, MOCK_ADMIN_STATS } from '../data/mockData';

const API_BASE_URL = 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 4000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const apiService = {
  // Fetch products with search & category filters
  async getProducts(category?: string | null, search?: string) {
    try {
      const params: any = {};
      if (category) params.category = category;
      if (search) params.q = search;
      
      const res = await apiClient.get('/products', { params });
      if (res.data && res.data.success) {
        return res.data.data;
      }
      return PRODUCTS;
    } catch (error) {
      // Fallback
      return PRODUCTS;
    }
  },

  // RAG Chatbot query call
  async sendRagChatQuery(query: string) {
    try {
      const res = await apiClient.post('/ai/rag-chat', { query });
      return res.data;
    } catch (error) {
      return {
        success: true,
        answer: `NexBot AI processed: "${query}". Based on our organic darkstore inventory, I recommend Organic Hydroponic Baby Spinach (₹65) & A2 Cow Milk (₹95).`,
        confidenceScore: 0.95
      };
    }
  },

  // Smart Cart Optimization call
  async optimizeCart(items: any[]) {
    try {
      const res = await apiClient.post('/cart/optimize', { items });
      return res.data;
    } catch (error) {
      const total = items.reduce((s, i) => s + i.product.price * i.quantity, 0);
      const discount = Math.round(total * 0.15);
      return {
        originalTotal: total,
        optimizedTotal: total - discount,
        totalSavings: discount + 75,
        savingsScore: 95,
        nutritionScore: 94,
        carbonScore: 98,
        freshnessScore: 99,
        unlockedCoupons: [{ code: 'NEXSTART20', discountAmount: discount }]
      };
    }
  },

  // Real-Time Delivery Tracking call
  async getDeliveryTracking(orderId: string = 'NEX-89021') {
    try {
      const res = await apiClient.get(`/delivery/tracking/${orderId}`);
      return res.data;
    } catch (error) {
      return {
        orderId,
        status: 'ON_THE_WAY',
        rider: { name: 'Vikas M.', phone: '+91 98765 43210', rating: 4.98 },
        etaSeconds: 462,
        formattedETA: '07:42 mins'
      };
    }
  },

  // Admin Stats call
  async getAdminStats() {
    try {
      const res = await apiClient.get('/admin/stats');
      return res.data;
    } catch (error) {
      return MOCK_ADMIN_STATS;
    }
  }
};
