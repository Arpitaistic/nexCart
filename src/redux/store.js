/**
 * NexCart — Redux Store Configuration
 * ────────────────────────────────────
 * Centralized store with auth, cart, product, and recommendation slices.
 */

import { configureStore } from '@reduxjs/toolkit';
import authReducer from './slices/authSlice';
import cartReducer from './slices/cartSlice';
import productReducer from './slices/productSlice';
import recommendationReducer from './slices/recommendationSlice';

const store = configureStore({
  reducer: {
    auth: authReducer,
    cart: cartReducer,
    products: productReducer,
    recommendations: recommendationReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['auth/loginUser/fulfilled', 'auth/signupUser/fulfilled'],
      },
    }),
  devTools: import.meta.env.DEV,
});

export default store;
