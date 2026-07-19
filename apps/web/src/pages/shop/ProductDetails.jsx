import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProductById } from '../../store/productSlice';
import { addToCart } from '../../store/cartSlice';
import { Box, Typography, Grid, Button, CircularProgress, Divider, Paper } from '@mui/material';

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { selectedProduct, status } = useSelector((state) => state.products);

  useEffect(() => {
    if (id) {
      dispatch(fetchProductById(id));
    }
  }, [id, dispatch]);

  if (status === 'loading' || !selectedProduct) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ py: 6, px: { xs: 2, md: 8 }, maxWidth: '1200px', mx: 'auto' }}>
      <Button 
        onClick={() => navigate(-1)}
        sx={{ mb: 4 }}
      >
        &larr; Back to Shop
      </Button>

      <Paper sx={{ p: { xs: 2, md: 4 }, borderRadius: 4, elevation: 0 }}>
        <Grid container spacing={6}>
          <Grid item xs={12} md={6}>
            <Box
              component="img"
              src={selectedProduct.imageUrl || 'https://placehold.co/600x400'}
              alt={selectedProduct.name}
              sx={{ width: '100%', height: 'auto', borderRadius: 2, objectFit: 'cover' }}
            />
          </Grid>
          <Grid item xs={12} md={6} sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <Typography variant="overline" color="text.secondary" sx={{ letterSpacing: 1.5 }}>
              {selectedProduct.category?.name || 'Category'}
            </Typography>
            <Typography variant="h3" component="h1" sx={{ fontWeight: 'bold', mb: 2 }}>
              {selectedProduct.name}
            </Typography>
            <Typography variant="h4" color="primary.main" sx={{ mb: 3, fontWeight: 'bold' }}>
              ${selectedProduct.price.toFixed(2)}
            </Typography>
            
            <Divider sx={{ mb: 3 }} />
            
            <Typography variant="body1" sx={{ mb: 4, color: 'text.secondary', lineHeight: 1.8 }}>
              {selectedProduct.description}
            </Typography>
            
            <Typography variant="body2" sx={{ mb: 3, color: selectedProduct.stock > 0 ? 'success.main' : 'error.main' }}>
              {selectedProduct.stock > 0 ? `In Stock (${selectedProduct.stock} available)` : 'Out of Stock'}
            </Typography>

            <Button
              variant="contained"
              color="primary"
              size="large"
              sx={{ py: 2, fontSize: '1.1rem' }}
              onClick={() => dispatch(addToCart(selectedProduct))}
              disabled={selectedProduct.stock <= 0}
            >
              {selectedProduct.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
            </Button>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
};

export default ProductDetails;
