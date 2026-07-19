import React from 'react';
import { Box, Typography, Button, Container, Grid, Paper } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  return (
    <Box sx={{ overflowX: 'hidden' }}>
      {/* HERO SECTION */}
      <Box 
        sx={{ 
          pt: { xs: 12, md: 20 }, 
          pb: { xs: 10, md: 16 },
          px: 2,
          textAlign: 'center',
          background: 'linear-gradient(135deg, #f8fafc 0%, #e0e7ff 100%)',
          position: 'relative'
        }}
      >
        <Container maxWidth="md">
          <Typography 
            variant="h1" 
            sx={{ 
              fontWeight: 900, 
              fontSize: { xs: '3rem', md: '5rem' },
              lineHeight: 1.1,
              mb: 3,
              background: 'linear-gradient(to right, #4f46e5, #ec4899)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}
          >
            The Future of Commerce.
          </Typography>
          <Typography variant="h5" color="text.secondary" sx={{ mb: 5, lineHeight: 1.6, maxWidth: '80%', mx: 'auto' }}>
            NexCart is the world's most advanced AI-Powered Smart Cart Optimization Engine. Scale your SaaS instantly.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
            <Button 
              variant="contained" 
              size="large" 
              sx={{ px: 4, py: 1.5, fontSize: '1.1rem', borderRadius: 8 }}
              onClick={() => navigate('/shop')}
            >
              Start Shopping
            </Button>
            <Button 
              variant="outlined" 
              size="large" 
              sx={{ px: 4, py: 1.5, fontSize: '1.1rem', borderRadius: 8 }}
              onClick={() => navigate('/auth/signup')}
            >
              Create Account
            </Button>
          </Box>
        </Container>
      </Box>

      {/* FEATURES SECTION */}
      <Container maxWidth="lg" sx={{ py: { xs: 10, md: 16 } }}>
        <Typography variant="h3" align="center" fontWeight="bold" mb={8}>
          Why Choose NexCart?
        </Typography>
        <Grid container spacing={4}>
          {[
            { title: 'Lightning Fast', desc: 'Built on Turborepo and Vite for unparalleled speed and developer experience.' },
            { title: 'Secure by Default', desc: 'Enterprise-grade JWT authentication with strict role-based access control.' },
            { title: 'Smart Cart', desc: 'Real-time state management powered by Redux Toolkit for a flawless checkout.' },
          ].map((feature, i) => (
            <Grid item xs={12} md={4} key={i}>
              <Paper 
                sx={{ 
                  p: 4, 
                  height: '100%',
                  borderRadius: 4,
                  textAlign: 'center',
                  background: 'rgba(255,255,255,0.7)',
                  backdropFilter: 'blur(10px)',
                }}
              >
                <Typography variant="h5" fontWeight="bold" mb={2} color="primary.main">
                  {feature.title}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  {feature.desc}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
};

export default Home;
