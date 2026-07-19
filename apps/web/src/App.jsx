import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { lightTheme, darkTheme } from '@nexcart/ui';
import { Box, Typography, Button } from '@mui/material';
import Login from './pages/auth/Login';
import Signup from './pages/auth/Signup';
import Shop from './pages/shop/Shop';
import ProductDetails from './pages/shop/ProductDetails';
import Checkout from './pages/checkout/Checkout';
import OrderSuccess from './pages/checkout/OrderSuccess';
import Navbar from './components/navbar/Navbar';

// Placeholder Pages
const Home = () => (
  <Box sx={{ p: 4 }}>
    <Typography variant="h1" color="primary">NexCart</Typography>
    <Typography variant="body1" sx={{ mt: 2 }}>Welcome to the AI Powered Smart Cart Optimization Engine (Web App).</Typography>
    <Button variant="contained" sx={{ mt: 4 }}>Start Shopping</Button>
  </Box>
);

const App = () => {
  // Hardcoding light theme for now. Phase 2 will implement system/user preference switching.
  return (
    <ThemeProvider theme={lightTheme}>
      <CssBaseline />
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/auth/login" element={<Login />} />
          <Route path="/auth/signup" element={<Signup />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order-success" element={<OrderSuccess />} />
          <Route path="/dashboard" element={<div>User Dashboard</div>} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
};

export default App;
