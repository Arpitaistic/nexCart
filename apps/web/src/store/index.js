import { configureStore } from '@reduxjs/toolkit';
import authReducer from './authSlice';
import productReducer from './productSlice';
import cartReducer from './cartSlice';
import orderReducer from './orderSlice';
import adminProductReducer from './adminProductSlice';
import categoryReducer from './categorySlice';
import adminOrderReducer from './adminOrderSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    products: productReducer,
    cart: cartReducer,
    orders: orderReducer,
    adminProducts: adminProductReducer,
    categories: categoryReducer,
    adminOrders: adminOrderReducer,
  },
});
