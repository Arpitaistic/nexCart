# NexCart — AI-Powered Smart Grocery Commerce Platform

> **"Shopping Smarter, Delivered Faster."**

NexCart is a Series A startup-grade AI-powered smart grocery commerce platform that combines the 10-minute speed of **Blinkit & Zepto**, the deep inventory selection of **BigBasket**, and the luxury organic quality of **Amazon Fresh**—wrapped in an original, lively, modern luxury design language with micro-interactions, motion everywhere, and zero plain corporate UI.

---

## 🌟 Key Startup Features

### 🤖 1. Signature Feature: 1-Click AI Smart Cart Optimization Engine
- **Budget Optimization**: Replaces branded products with equal-quality organic alternatives to save money.
- **Health & Nutrition Score**: Evaluates cart items and calculates a 0–100 Health Score, providing high-protein/low-sugar swap suggestions.
- **Eco & Carbon Score**: Computes the carbon footprint (-CO₂ eq) of farm produce.
- **Freshness & Expiry Guard**: Predicts darkstore harvest freshness (98%+ Farm Fresh).
- **Auto Coupon Engine**: Automatically unlocks coupons (`NEXAI15`, `NEXSTART20`).

### 🛵 2. Real-Time Socket.IO Live Delivery Tracking Radar
- Vector map simulation with animated delivery rider bike along store-to-home route coordinates.
- ETA countdown clock (`07:42` mins remaining).
- Status timeline steps (`ORDER_PLACED` → `PACKING` → `DISPATCHED` → `ON_THE_WAY` → `DELIVERED`).
- Delivery partner contact card with rating & phone action.

### 🤖 3. Floating NexBot AI Shopping & Recipe Assistant
- Conversational GPT-4o powered helper for natural language queries (*"Organic spinach under ₹70"*).
- **1-Click Recipe-to-Cart Converter**: Automatically adds exact ingredients for recipes like *Superfood Power Spinach Salad* into the cart.
- Voice search simulation & diet planning.

### 🌱 4. AI Pantry Manager & Expiry Alerts
- Tracks purchased items (A2 Milk, Sourdough, Hydroponic Spinach) with live shelf-life expiry bars.
- Predicts consumption rates and offers 1-Click Repeat Restock.

### 🎯 5. Gamification & Loyalty Rewards
- Daily Spin-the-Wheel for instant coupons & reward points.
- 5-Day Healthy Streak badges.
- Family Household Shared Carts for bulk savings thresholds.

### 📊 6. Enterprise Admin Radar & Analytics
- Live telemetry stats (Today Revenue, Active Orders, Revenue Trends).
- Recharts interactive Area & Bar charts for hourly demand and category shares.
- AI Fraud Detection Radar & Inventory alerts.

---

## 🛠️ Architecture & Tech Stack

- **Frontend**: Next.js 15 / React 19, TypeScript, Tailwind CSS, Framer Motion, Three.js 3D canvas, Recharts, Zustand state management, Lucide Icons.
- **Backend / Services**: Express / NestJS TypeScript API with REST routes (`/api/cart/optimize`, `/api/ai/chat`, `/api/delivery/tracking`), Socket.IO real-time event pipeline, Prisma ORM schema models.
- **Shared Packages**: `@nexcart/types` for TypeScript contract synchronization across frontend and backend.

---

## 🚀 Quick Setup & Local Execution

### 1. Installation
Run from the repository root:
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

### 3. Build Production Bundle
```bash
npm run build
```

---

## 📄 License
Created for **NexCart Inc.** — All rights reserved.
