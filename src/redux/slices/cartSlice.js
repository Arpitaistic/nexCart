/**
 * Cart Slice — NexCart
 * Manages shopping cart state: items, quantities, totals, and AI optimization.
 */

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// ─── Async Thunks ───────────────────────────────────────────

export const fetchCart = createAsyncThunk(
  'cart/fetchCart',
  async (_, { rejectWithValue }) => {
    try {
      // API call will be wired once backend is ready
      // const response = await cartService.getCart();
      // return response.data;
      return { items: [], total: 0 };
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || 'Failed to fetch cart'
      );
    }
  }
);

// ─── Helpers ────────────────────────────────────────────────

const recalculateTotals = (state) => {
  state.totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0);
  state.subtotal = state.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  state.total = state.subtotal - state.discount + state.tax;
};

// ─── Initial State ──────────────────────────────────────────

const initialState = {
  items: [],
  totalItems: 0,
  subtotal: 0,
  discount: 0,
  tax: 0,
  total: 0,
  isLoading: false,
  error: null,
  isCartOpen: false,
};

// ─── Slice ──────────────────────────────────────────────────

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const existingItem = state.items.find(
        (item) => item.id === action.payload.id
      );
      if (existingItem) {
        existingItem.quantity += action.payload.quantity || 1;
      } else {
        state.items.push({
          ...action.payload,
          quantity: action.payload.quantity || 1,
        });
      }
      recalculateTotals(state);
    },

    removeFromCart: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
      recalculateTotals(state);
    },

    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.items.find((item) => item.id === id);
      if (item && quantity > 0) {
        item.quantity = quantity;
      }
      recalculateTotals(state);
    },

    clearCart: (state) => {
      state.items = [];
      state.totalItems = 0;
      state.subtotal = 0;
      state.discount = 0;
      state.tax = 0;
      state.total = 0;
    },

    applyDiscount: (state, action) => {
      state.discount = action.payload;
      recalculateTotals(state);
    },

    toggleCartDrawer: (state) => {
      state.isCartOpen = !state.isCartOpen;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload.items;
        recalculateTotals(state);
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload;
      });
  },
});

export const {
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  applyDiscount,
  toggleCartDrawer,
} = cartSlice.actions;

export default cartSlice.reducer;
