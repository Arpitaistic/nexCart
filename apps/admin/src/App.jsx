import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { lightTheme, darkTheme } from '@nexcart/ui';
import { Box, Typography, Button } from '@mui/material';
import Login from './pages/auth/Login';

// Placeholder Pages
const AdminHome = () => (
  <Box sx={{ p: 4, backgroundColor: 'background.paper', minHeight: '100vh' }}>
    <Typography variant="h1" color="secondary">NexCart Admin</Typography>
    <Typography variant="body1" sx={{ mt: 2 }}>Admin Dashboard placeholder.</Typography>
    <Button variant="contained" color="secondary" sx={{ mt: 4 }}>Manage Products</Button>
  </Box>
);

const App = () => {
  return (
    <ThemeProvider theme={lightTheme}>
      <CssBaseline />
      <Router>
        <Routes>
          <Route path="/" element={<AdminHome />} />
          <Route path="/products" element={<div>Products Management</div>} />
          <Route path="/auth/login" element={<Login />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
};

export default App;
