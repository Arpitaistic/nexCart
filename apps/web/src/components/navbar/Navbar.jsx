import React, { useState } from 'react';
import { AppBar, Toolbar, Typography, IconButton, Badge, Box, Button } from '@mui/material';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import CartDrawer from '../cart/CartDrawer';
import { logout } from '../../store/authSlice';

const Navbar = () => {
  const [cartOpen, setCartOpen] = useState(false);
  const { totalQuantity } = useSelector((state) => state.cart);
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = () => {
    dispatch(logout());
    localStorage.removeItem('accessToken');
    navigate('/auth/login');
  };

  return (
    <>
      <AppBar position="static" color="transparent" elevation={0} sx={{ borderBottom: '1px solid', borderColor: 'divider' }}>
        <Toolbar>
          <Typography 
            variant="h5" 
            component="div" 
            sx={{ flexGrow: 1, fontWeight: 'bold', cursor: 'pointer', color: 'primary.main' }}
            onClick={() => navigate('/')}
          >
            NexCart
          </Typography>
          
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Button color="inherit" onClick={() => navigate('/shop')}>Shop</Button>
            
            {isAuthenticated ? (
              <>
                <Button color="inherit" onClick={() => navigate('/dashboard')}>Dashboard</Button>
                <Button color="inherit" onClick={handleLogout}>Logout</Button>
                <Typography variant="body2" sx={{ ml: 2, mr: 1, color: 'text.secondary' }}>
                  Hi, {user?.firstName}
                </Typography>
              </>
            ) : (
              <Button color="primary" variant="outlined" onClick={() => navigate('/auth/login')}>Login</Button>
            )}

            <Button color="inherit" onClick={() => setCartOpen(true)}>
              <Badge badgeContent={totalQuantity} color="error">
                Cart
              </Badge>
            </Button>
          </Box>
        </Toolbar>
      </AppBar>
      
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
};

export default Navbar;
