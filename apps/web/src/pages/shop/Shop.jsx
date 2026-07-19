import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../../store/productSlice';
import { addToCart } from '../../store/cartSlice';
import { Box, Typography, Grid, Card, CardMedia, CardContent, CardActions, Button, CircularProgress } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const Shop = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, status, error } = useSelector((state) => state.products);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
    }
  }, [status, dispatch]);

  if (status === 'loading') {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (status === 'failed') {
    return (
      <Typography color="error" align="center" sx={{ mt: 10 }}>
        Error: {error}
      </Typography>
    );
  }

  return (
    <Box sx={{ py: 6, px: { xs: 2, md: 8 } }}>
      <Typography variant="h3" sx={{ mb: 4, fontWeight: 'bold' }}>
        New Arrivals
      </Typography>
      
      <Grid container spacing={4}>
        {items.map((product) => (
          <Grid item key={product._id} xs={12} sm={6} md={4} lg={3}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', borderRadius: 3, elevation: 1 }}>
              <CardMedia
                component="img"
                height="250"
                image={product.imageUrl || 'https://placehold.co/600x400'}
                alt={product.name}
                sx={{ objectFit: 'cover', cursor: 'pointer' }}
                onClick={() => navigate(`/product/${product._id}`)}
              />
              <CardContent sx={{ flexGrow: 1 }}>
                <Typography gutterBottom variant="h6" component="h2" noWrap>
                  {product.name}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }} noWrap>
                  {product.description}
                </Typography>
                <Typography variant="h6" color="primary.main" fontWeight="bold">
                  ${product.price.toFixed(2)}
                </Typography>
              </CardContent>
              <CardActions sx={{ px: 2, pb: 2 }}>
                <Button 
                  fullWidth 
                  variant="contained" 
                  color="primary"
                  onClick={() => dispatch(addToCart(product))}
                >
                  Add to Cart
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
        {items.length === 0 && (
          <Typography variant="body1" sx={{ mt: 4, width: '100%', textAlign: 'center' }}>
            No products found.
          </Typography>
        )}
      </Grid>
    </Box>
  );
};

export default Shop;
