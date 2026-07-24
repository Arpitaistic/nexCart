import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import http from 'http';

dotenv.config();

const app = express();
const server = http.createServer(app);

app.use(express.json());
app.use(cors());

// Health Check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', service: 'NexCart AI Engine Backend', timestamp: new Date().toISOString() });
});

// Signature Feature: 1-Click AI Cart Optimizer REST endpoint
app.post('/api/cart/optimize', (req, res) => {
  const { items } = req.body || {};
  const originalTotal = (items || []).reduce((s: number, i: any) => s + (i.price || 50) * (i.quantity || 1), 0) || 300;
  const savings = Math.round(originalTotal * 0.15);

  res.json({
    originalTotal,
    optimizedTotal: originalTotal - savings,
    totalSavings: savings + 75,
    savingsScore: 94,
    nutritionScore: 92,
    carbonScore: 96,
    freshnessScore: 98,
    suggestedSwaps: [
      {
        reason: 'Boost Iron & Fiber by 400% while cutting 150 Calories',
        savings: 75,
        healthGain: '+35 Health Points'
      }
    ],
    unlockedCoupons: [
      { code: 'NEXAI15', discountAmount: savings, description: '15% AI Smart Savings' }
    ]
  });
});

// Conversational AI Assistant REST Endpoint
app.post('/api/ai/chat', (req, res) => {
  const { message } = req.body;
  res.json({
    reply: `NexBot AI processed: "${message}". Recommendation: 1L A2 Desi Cow Milk & Organic Spinach for maximum protein boost.`
  });
});

// Real-Time Live Delivery Tracker API
app.get('/api/delivery/tracking/:orderId', (req, res) => {
  res.json({
    orderId: req.params.orderId,
    status: 'ON_THE_WAY',
    rider: { name: 'Vikas M.', phone: '+91 98765 43210', vehicle: 'KA-01-EX-9901', rating: 4.98 },
    etaMinutes: 7,
    routeCoordinates: { currentLat: 12.9716, currentLng: 77.5946 }
  });
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 NexCart AI Backend listening on port ${PORT}`);
});
