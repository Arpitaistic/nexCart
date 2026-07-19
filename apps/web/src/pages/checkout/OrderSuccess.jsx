import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Box, Typography, Button, Paper } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { clearCurrentOrder } from '../../store/orderSlice';

const OrderSuccess = () => {
  const { currentOrder } = useSelector((state) => state.orders);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  useEffect(() => {
    if (!currentOrder) {
      navigate('/');
    }
  }, [currentOrder, navigate]);

  if (!currentOrder) return null;

  const handleContinueShopping = () => {
    dispatch(clearCurrentOrder());
    navigate('/shop');
  };

  return (
    <Box sx={{ py: 10, px: 2, display: 'flex', justifyContent: 'center' }}>
      <Paper sx={{ p: 6, maxWidth: 600, width: '100%', textAlign: 'center', borderRadius: 4 }}>
        <Typography variant="h3" color="success.main" mb={2}>🎉</Typography>
        <Typography variant="h4" fontWeight="bold" mb={2}>Order Successful!</Typography>
        <Typography variant="body1" color="text.secondary" mb={4}>
          Thank you for your purchase. Your order has been placed successfully.
        </Typography>
        
        <Box sx={{ bgcolor: 'background.default', p: 3, borderRadius: 2, mb: 4 }}>
          <Typography variant="subtitle2" color="text.secondary">ORDER ID</Typography>
          <Typography variant="h6" fontWeight="bold">{currentOrder._id}</Typography>
        </Box>

        <Button variant="contained" size="large" onClick={handleContinueShopping}>
          Continue Shopping
        </Button>
      </Paper>
    </Box>
  );
};

export default OrderSuccess;
