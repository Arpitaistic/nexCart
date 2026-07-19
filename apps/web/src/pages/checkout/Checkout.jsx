import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Box, Typography, TextField, Button, Paper, Grid, Divider, CircularProgress } from '@mui/material';
import { createOrder } from '../../store/orderSlice';
import { clearCart } from '../../store/cartSlice';

const checkoutSchema = z.object({
  fullName: z.string().min(1, 'Full name is required'),
  addressLine1: z.string().min(1, 'Address is required'),
  addressLine2: z.string().optional(),
  city: z.string().min(1, 'City is required'),
  state: z.string().min(1, 'State is required'),
  postalCode: z.string().min(1, 'Postal Code is required'),
  country: z.string().min(1, 'Country is required'),
});

const Checkout = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, totalAmount } = useSelector((state) => state.cart);
  const { status, error, currentOrder } = useSelector((state) => state.orders);
  
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(checkoutSchema),
  });

  useEffect(() => {
    if (status === 'succeeded' && currentOrder) {
      dispatch(clearCart());
      navigate('/order-success');
    }
  }, [status, currentOrder, navigate, dispatch]);

  const onSubmit = (data) => {
    const orderData = {
      items: items.map(item => ({
        product: item._id,
        name: item.name,
        quantity: item.quantity,
        price: item.price
      })),
      shippingAddress: data,
      paymentMethod: 'COD', // Simulated payment for now
      totalAmount,
    };
    dispatch(createOrder(orderData));
  };

  if (items.length === 0 && status !== 'succeeded') {
    return (
      <Box sx={{ p: 6, textAlign: 'center' }}>
        <Typography variant="h5">Your cart is empty.</Typography>
        <Button variant="contained" sx={{ mt: 3 }} onClick={() => navigate('/shop')}>
          Go to Shop
        </Button>
      </Box>
    );
  }

  return (
    <Box sx={{ py: 6, px: { xs: 2, md: 8 }, maxWidth: '1200px', mx: 'auto' }}>
      <Typography variant="h4" fontWeight="bold" mb={4}>Checkout</Typography>
      
      <Grid container spacing={4}>
        <Grid item xs={12} md={7}>
          <Paper sx={{ p: 4, borderRadius: 3, elevation: 2 }}>
            <Typography variant="h6" mb={3}>Shipping Address</Typography>
            <form onSubmit={handleSubmit(onSubmit)}>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <TextField fullWidth label="Full Name" {...register('fullName')} error={!!errors.fullName} helperText={errors.fullName?.message} />
                </Grid>
                <Grid item xs={12}>
                  <TextField fullWidth label="Address Line 1" {...register('addressLine1')} error={!!errors.addressLine1} helperText={errors.addressLine1?.message} />
                </Grid>
                <Grid item xs={12}>
                  <TextField fullWidth label="Address Line 2 (Optional)" {...register('addressLine2')} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="City" {...register('city')} error={!!errors.city} helperText={errors.city?.message} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="State" {...register('state')} error={!!errors.state} helperText={errors.state?.message} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Postal Code" {...register('postalCode')} error={!!errors.postalCode} helperText={errors.postalCode?.message} />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Country" {...register('country')} error={!!errors.country} helperText={errors.country?.message} />
                </Grid>
                
                {error && (
                  <Grid item xs={12}>
                    <Typography color="error">{error}</Typography>
                  </Grid>
                )}

                <Grid item xs={12} sx={{ mt: 2 }}>
                  <Button 
                    type="submit" 
                    variant="contained" 
                    color="primary" 
                    fullWidth 
                    size="large"
                    disabled={status === 'loading'}
                  >
                    {status === 'loading' ? <CircularProgress size={24} /> : 'Place Order (Cash on Delivery)'}
                  </Button>
                </Grid>
              </Grid>
            </form>
          </Paper>
        </Grid>

        <Grid item xs={12} md={5}>
          <Paper sx={{ p: 4, borderRadius: 3, elevation: 2, bgcolor: 'background.default' }}>
            <Typography variant="h6" mb={3}>Order Summary</Typography>
            {items.map(item => (
              <Box key={item._id} sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                <Typography variant="body2">{item.name} (x{item.quantity})</Typography>
                <Typography variant="body2" fontWeight="bold">${(item.price * item.quantity).toFixed(2)}</Typography>
              </Box>
            ))}
            <Divider sx={{ my: 2 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="h6">Total</Typography>
              <Typography variant="h6" color="primary.main" fontWeight="bold">${totalAmount.toFixed(2)}</Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Checkout;
