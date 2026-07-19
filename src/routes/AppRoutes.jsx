/**
 * NexCart — Application Routes
 * ─────────────────────────────
 * Defines all public, customer, and admin routes.
 */

import { Routes, Route, Navigate } from 'react-router-dom';

// Auth Pages
import Login from '../pages/auth/Login';
import Signup from '../pages/auth/Signup';
import ForgotPassword from '../pages/auth/ForgotPassword';

// Customer Pages
import Home from '../pages/customer/Home';
import Shop from '../pages/customer/Shop';
import ProductDetails from '../pages/customer/ProductDetails';
import Cart from '../pages/customer/Cart';
import Wishlist from '../pages/customer/Wishlist';
import OrderHistory from '../pages/customer/OrderHistory';

// Admin Pages
import Dashboard from '../pages/admin/Dashboard';
import Products from '../pages/admin/Products';
import Categories from '../pages/admin/Categories';
import Relationships from '../pages/admin/Relationships';
import Analytics from '../pages/admin/Analytics';

// Route Guard
import ProtectedRoute from './ProtectedRoute';

// ─── 404 Fallback ───────────────────────────────────────────
const NotFound = () => (
  <div
    style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      fontFamily: '"Poppins", sans-serif',
      color: '#111827',
      textAlign: 'center',
      padding: '24px',
    }}
  >
    <h1 style={{ fontSize: 'clamp(4rem, 10vw, 8rem)', fontWeight: 800, margin: 0, lineHeight: 1 }}>
      404
    </h1>
    <p style={{ fontSize: '1.25rem', color: '#6B7280', marginTop: '12px' }}>
      Page not found
    </p>
    <a
      href="/"
      style={{
        marginTop: '24px',
        padding: '12px 32px',
        backgroundColor: '#2563EB',
        color: '#FFFFFF',
        borderRadius: '50px',
        textDecoration: 'none',
        fontWeight: 600,
        fontSize: '0.875rem',
        transition: 'background-color 0.2s',
      }}
    >
      Back to Home
    </a>
  </div>
);

// ─── Route Definitions ──────────────────────────────────────

const AppRoutes = () => {
  return (
    <Routes>
      {/* ── Customer Routes ─────────────────────────────────── */}
      <Route path="/" element={<Home />} />
      <Route path="/shop" element={<Shop />} />
      <Route path="/product/:id" element={<ProductDetails />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/wishlist" element={<Wishlist />} />
      <Route path="/orders" element={<OrderHistory />} />

      {/* ── Auth Routes ─────────────────────────────────────── */}
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />

      {/* ── Admin Routes (Protected) ────────────────────────── */}
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <Dashboard />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/products"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <Products />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/categories"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <Categories />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/relationships"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <Relationships />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/analytics"
        element={
          <ProtectedRoute allowedRoles={['admin']}>
            <Analytics />
          </ProtectedRoute>
        }
      />

      {/* ── Admin Index Redirect ────────────────────────────── */}
      <Route path="/admin" element={<Navigate to="/admin/dashboard" replace />} />

      {/* ── 404 Fallback ────────────────────────────────────── */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
