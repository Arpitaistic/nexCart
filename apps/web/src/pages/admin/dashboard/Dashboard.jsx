import React from 'react';
import { Box, Typography, Grid, Paper, Card, CardContent } from '@mui/material';

const StatCard = ({ title, value, subtitle, color }) => (
  <Card sx={{ height: '100%', borderRadius: 3, elevation: 1 }}>
    <CardContent>
      <Typography color="text.secondary" gutterBottom variant="subtitle2">
        {title}
      </Typography>
      <Typography variant="h4" component="div" fontWeight="bold" color={color}>
        {value}
      </Typography>
      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 1 }}>
        {subtitle}
      </Typography>
    </CardContent>
  </Card>
);

const Dashboard = () => {
  return (
    <Box sx={{ p: 4, maxWidth: 1200, mx: 'auto' }}>
      <Typography variant="h4" fontWeight="bold" mb={4}>Dashboard Overview</Typography>

      <Grid container spacing={4} mb={6}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="TOTAL REVENUE" value="$124,500.00" subtitle="+14% from last month" color="primary.main" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="ACTIVE ORDERS" value="342" subtitle="89 pending fulfillment" color="warning.main" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="TOTAL CUSTOMERS" value="1,204" subtitle="+42 new this week" color="success.main" />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard title="PRODUCTS IN STOCK" value="1,452" subtitle="12 low stock alerts" color="info.main" />
        </Grid>
      </Grid>

      <Paper sx={{ p: 4, borderRadius: 3, elevation: 1, height: 400, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'background.default' }}>
        <Typography variant="h6" color="text.secondary">Sales Analytics Chart (Coming Soon)</Typography>
      </Paper>
    </Box>
  );
};

export default Dashboard;
