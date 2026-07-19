import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { darkTheme } from '@nexcart/ui';
import { Box, Typography, Button, AppBar, Toolbar } from '@mui/material';
import Login from './pages/auth/Login';
import ProductsList from './pages/products/ProductsList';
import CategoriesList from './pages/categories/CategoriesList';
import OrdersList from './pages/orders/OrdersList';

const AdminHome = () => (
  <Box sx={{ p: 4 }}>
    <Typography variant="h4">Admin Dashboard</Typography>
    <Box sx={{ display: 'flex', gap: 2, mt: 4 }}>
      <Button component={Link} to="/products" variant="contained">Manage Products</Button>
      <Button component={Link} to="/categories" variant="outlined">Manage Categories</Button>
      <Button component={Link} to="/orders" variant="outlined" color="secondary">Manage Orders</Button>
    </Box>
  </Box>
);

function App() {
  return (
    <ThemeProvider theme={darkTheme}>
      <CssBaseline />
      <Router>
        <AppBar position="static" color="primary">
          <Toolbar>
            <Typography variant="h6" sx={{ flexGrow: 1 }}>NexCart Admin</Typography>
            <Button color="inherit" component={Link} to="/">Dashboard</Button>
            <Button color="inherit" component={Link} to="/products">Products</Button>
            <Button color="inherit" component={Link} to="/categories">Categories</Button>
            <Button color="inherit" component={Link} to="/orders">Orders</Button>
            <Button color="inherit" component={Link} to="/auth/login">Logout</Button>
          </Toolbar>
        </AppBar>
        <Routes>
          <Route path="/" element={<AdminHome />} />
          <Route path="/products" element={<ProductsList />} />
          <Route path="/categories" element={<CategoriesList />} />
          <Route path="/orders" element={<OrdersList />} />
          <Route path="/auth/login" element={<Login />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
