import React from 'react';
import { Box, Typography, Button, Container, Grid, Card } from '@mui/material';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';

const Home = () => {
  return (
    <Box sx={{ width: '100%', overflowX: 'hidden' }}>
      {/* Hero Section */}
      <Box 
        sx={{ 
          minHeight: '100vh', 
          display: 'flex', 
          alignItems: 'center', 
          background: 'linear-gradient(135deg, #F8FAFC 0%, #F1F5F9 100%)',
          position: 'relative',
          overflow: 'hidden',
          pt: { xs: 15, md: 20 },
          pb: { xs: 10, md: 0 }
        }}
      >
        {/* Abstract Background Shapes */}
        <Box 
          component={motion.div}
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          sx={{
            position: 'absolute', top: '10%', right: '-5%',
            width: 500, height: 500, borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(225,29,72,0.1) 0%, rgba(255,255,255,0) 70%)',
            zIndex: 0
          }}
        />
        
        <Container maxWidth="xl" sx={{ position: 'relative', zIndex: 1 }}>
          <Grid container spacing={6} alignItems="center">
            <Grid item xs={12} md={6}>
              <motion.div 
                initial={{ opacity: 0, y: 50 }} 
                animate={{ opacity: 1, y: 0 }} 
                transition={{ duration: 0.8, ease: "easeOut" }}
              >
                <Typography 
                  variant="h1" 
                  sx={{ 
                    color: 'text.primary', 
                    mb: 3, 
                    fontSize: { xs: '3rem', sm: '4rem', md: '4.5rem', lg: '5.5rem' },
                    lineHeight: 1.1,
                    letterSpacing: '-0.03em'
                  }}
                >
                  Stand out <br/>
                  <Box component="span" sx={{ color: 'primary.main' }}>Without trying.</Box>
                </Typography>
                
                <Typography variant="h6" sx={{ color: 'text.secondary', mb: 5, fontWeight: 400, maxWidth: 480, lineHeight: 1.6 }}>
                  It's not just about staying warm. It's about stepping outside and instantly feeling confident, comfortable, and completely yourself.
                </Typography>
                
                <Box display="flex" gap={3}>
                  <Button 
                    component={Link} 
                    to="/shop" 
                    variant="contained" 
                    color="primary" 
                    size="large"
                    endIcon={<ArrowRight />}
                    sx={{ py: 2, px: 5, fontSize: '1.1rem' }}
                  >
                    Get the look
                  </Button>
                  
                  <Box display="flex" alignItems="center" gap={1}>
                    <Box display="flex" color="#EAB308">
                      {[1,2,3,4,5].map(i => <Star key={i} size={20} fill="currentColor" />)}
                    </Box>
                    <Typography variant="body2" fontWeight="bold">4.9/5 (2k+ Reviews)</Typography>
                  </Box>
                </Box>
              </motion.div>
            </Grid>
            
            <Grid item xs={12} md={6}>
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }} 
                animate={{ opacity: 1, scale: 1 }} 
                transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                style={{ position: 'relative' }}
              >
                <Box 
                  component="img"
                  src="https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=1000&auto=format&fit=crop"
                  alt="Premium Jacket"
                  sx={{ 
                    width: '100%', 
                    maxWidth: 550, 
                    borderRadius: '40px',
                    boxShadow: '0 30px 60px rgba(0,0,0,0.15)',
                    display: 'block',
                    margin: '0 auto',
                    objectFit: 'cover',
                    height: { xs: 400, sm: 500, md: 600, lg: 700 }
                  }}
                />
                
                {/* Floating Price Tag */}
                <Box 
                  component={motion.div}
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  sx={{
                    position: 'absolute',
                    top: '20%',
                    right: '-5%',
                    background: 'rgba(255,255,255,0.9)',
                    backdropFilter: 'blur(10px)',
                    p: 3,
                    borderRadius: '24px',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                    display: { xs: 'none', md: 'block' }
                  }}
                >
                  <Typography variant="subtitle2" color="text.secondary">Puffer Jacket</Typography>
                  <Typography variant="h4" fontWeight="900" color="primary.main">$149</Typography>
                </Box>
              </motion.div>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Featured Categories */}
      <Box sx={{ py: 15, background: '#ffffff' }}>
        <Container maxWidth="xl">
          <Typography variant="h2" align="center" mb={8}>Curated Collections</Typography>
          <Grid container spacing={4}>
            {[
              { title: 'Winter Essentials', img: 'https://images.unsplash.com/photo-1578587018452-892bacefd3f2?q=80&w=800&auto=format&fit=crop' },
              { title: 'Urban Streetwear', img: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=800&auto=format&fit=crop' },
              { title: 'Minimalist Basics', img: 'https://images.unsplash.com/photo-1434389678369-182cb136a596?q=80&w=800&auto=format&fit=crop' }
            ].map((cat, index) => (
              <Grid item xs={12} md={4} key={index}>
                <motion.div whileHover={{ y: -15 }} transition={{ duration: 0.3 }}>
                  <Card sx={{ height: 500, position: 'relative', overflow: 'hidden', borderRadius: '32px' }}>
                    <Box 
                      component="img"
                      src={cat.img}
                      sx={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    <Box 
                      sx={{ 
                        position: 'absolute', inset: 0, 
                        background: 'linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0) 50%)',
                        display: 'flex', alignItems: 'flex-end', p: 4
                      }}
                    >
                      <Typography variant="h4" color="white" fontWeight="700">{cat.title}</Typography>
                    </Box>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default Home;
