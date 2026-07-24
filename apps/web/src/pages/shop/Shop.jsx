import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts } from '../../store/productSlice';
import { fetchCategories } from '../../store/categorySlice';
import { addToCart } from '../../store/cartSlice';
import { Box, Typography, Button, Container, Grid, Card, CardContent, CardMedia, Chip, IconButton } from '@mui/material';
import { motion } from 'framer-motion';
import { ShoppingCart, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const Shop = () => {
  const dispatch = useDispatch();
  const { items: products, status } = useSelector((state) => state.products);
  const { items: categories } = useSelector((state) => state.categories);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(fetchProducts());
      dispatch(fetchCategories());
    }
  }, [status, dispatch]);

  const handleAddToCart = (product) => {
    dispatch(addToCart({ ...product, quantity: 1 }));
  };

  // Some beautiful placeholder images if DB product doesn't have one
  const getFallbackImage = (index) => {
    const images = [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=800&auto=format&fit=crop'
    ];
    return images[index % images.length];
  };

  return (
    <Box sx={{ pt: 15, pb: 10, minHeight: '100vh', background: '#F8FAFC' }}>
      <Container maxWidth="xl">
        <Box display="flex" justifyContent="space-between" alignItems="flex-end" mb={6}>
          <Box>
            <Typography variant="h2" fontWeight="900" mb={1}>The Collection</Typography>
            <Typography variant="h6" color="text.secondary" fontWeight="400">Discover our latest arrivals and seasonal essentials.</Typography>
          </Box>
          <Box display="flex" gap={1}>
            {categories.slice(0,4).map(cat => (
              <Chip key={cat._id} label={cat.name} sx={{ borderRadius: '12px', fontSize: '1rem', py: 2.5, px: 2, background: 'white', fontWeight: 500, boxShadow: '0 2px 10px rgba(0,0,0,0.02)' }} />
            ))}
          </Box>
        </Box>

        <Grid container spacing={4}>
          {products.map((product, index) => (
            <Grid item key={product._id} xs={12} sm={6} md={4} lg={3}>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
                  <IconButton sx={{ position: 'absolute', top: 16, right: 16, background: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(4px)', '&:hover': { background: 'white', color: 'primary.main' } }}>
                    <Heart size={20} />
                  </IconButton>
                  
                  <CardMedia
                    component="img"
                    height="350"
                    image={product.imageUrl || getFallbackImage(index)}
                    alt={product.name}
                    sx={{ objectFit: 'cover' }}
                  />
                  
                  <CardContent sx={{ flexGrow: 1, p: 3 }}>
                    <Typography variant="overline" color="text.secondary" fontWeight="700" letterSpacing={1}>
                      {product.category?.name || 'Essentials'}
                    </Typography>
                    <Typography variant="h5" fontWeight="700" gutterBottom component={Link} to={`/product/${product._id}`} sx={{ textDecoration: 'none', color: 'text.primary', display: 'block', '&:hover': { color: 'primary.main' } }}>
                      {product.name}
                    </Typography>
                    
                    <Box display="flex" justifyContent="space-between" alignItems="center" mt={3}>
                      <Typography variant="h4" fontWeight="900" color="primary.main">
                        ${product.price?.toFixed(2)}
                      </Typography>
                      <Button 
                        variant="contained" 
                        color="secondary" 
                        onClick={() => handleAddToCart(product)}
                        sx={{ borderRadius: '12px', minWidth: '48px', width: '48px', height: '48px', p: 0 }}
                      >
                        <ShoppingCart size={20} />
                      </Button>
                    </Box>
                  </CardContent>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Shop;
