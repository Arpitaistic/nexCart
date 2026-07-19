/**
 * Recommendation Slice — NexCart
 * Manages AI-powered recommendation state: personalized suggestions,
 * frequently bought together, and cart optimization hints.
 */

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import recommendationService from '../../services/recommendationService';

// ─── Async Thunks ───────────────────────────────────────────

export const fetchRecommendations = createAsyncThunk(
  'recommendations/fetchRecommendations',
  async (params, { rejectWithValue }) => {
    try {
      const response = await recommendationService.getRecommendations(params);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch recommendations'
      );
    }
  }
);

export const fetchFrequentlyBoughtTogether = createAsyncThunk(
  'recommendations/fetchFrequentlyBought',
  async (productId, { rejectWithValue }) => {
    try {
      const response =
        await recommendationService.getFrequentlyBoughtTogether(productId);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch related products'
      );
    }
  }
);

export const fetchCartOptimization = createAsyncThunk(
  'recommendations/fetchCartOptimization',
  async (cartItems, { rejectWithValue }) => {
    try {
      const response =
        await recommendationService.getCartOptimization(cartItems);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to optimize cart'
      );
    }
  }
);

// ─── Initial State ──────────────────────────────────────────

const initialState = {
  personalized: [],
  frequentlyBought: [],
  cartSuggestions: [],
  optimizationHints: null,
  isLoading: false,
  error: null,
};

// ─── Slice ──────────────────────────────────────────────────

const recommendationSlice = createSlice({
  name: 'recommendations',
  initialState,
  reducers: {
    clearRecommendations: (state) => {
      state.personalized = [];
      state.frequentlyBought = [];
      state.cartSuggestions = [];
      state.optimizationHints = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Personalized Recommendations
      .addCase(fetchRecommendations.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchRecommendations.fulfilled, (state, action) => {
        state.isLoading = false;
        state.personalized = action.payload;
      })
      .addCase(fetchRecommendations.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      })

      // Frequently Bought Together
      .addCase(fetchFrequentlyBoughtTogether.fulfilled, (state, action) => {
        state.frequentlyBought = action.payload;
      })

      // Cart Optimization
      .addCase(fetchCartOptimization.fulfilled, (state, action) => {
        state.cartSuggestions = action.payload.suggestions || [];
        state.optimizationHints = action.payload.hints || null;
      });
  },
});

export const { clearRecommendations } = recommendationSlice.actions;
export default recommendationSlice.reducer;
