'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ProductCard } from '@/components/product/ProductCard';
import { Button } from '@/components/ui/Button';
import { ArrowRight, Zap, ShieldCheck, Clock } from 'lucide-react';
import Link from 'next/link';

// Mock Data
const MOCK_CATEGORIES = [
  { id: '1', name: 'Fruits & Vegetables', icon: '🍎' },
  { id: '2', name: 'Dairy & Bakery', icon: '🥛' },
  { id: '3', name: 'Snacks & Munchies', icon: '🍫' },
  { id: '4', name: 'Cold Drinks', icon: '🥤' },
  { id: '5', name: 'Meat & Seafood', icon: '🥩' },
  { id: '6', name: 'Personal Care', icon: '🧴' },
];

const MOCK_PRODUCTS = [
  {
    id: 'p1',
    name: 'Organic Bananas, Robusta',
    price: 54,
    mrp: 60,
    pack_size: '500g',
    image: 'https://images.unsplash.com/photo-1571501443899-ea0071359c11?w=400&q=80',
  },
  {
    id: 'p2',
    name: 'Farm Fresh Eggs (White)',
    price: 85,
    mrp: 90,
    pack_size: '6 pcs',
    image: 'https://images.unsplash.com/photo-1598965675045-45c5e72c7d05?w=400&q=80',
  },
  {
    id: 'p3',
    name: 'Classic Salted Potato Chips',
    price: 20,
    mrp: 20,
    pack_size: '52g',
    image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400&q=80',
  },
  {
    id: 'p4',
    name: 'Whole Wheat Bread',
    price: 45,
    mrp: 50,
    pack_size: '400g',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&q=80',
  },
];

export default function Home() {
  return (
    <div className="flex flex-col gap-12 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-nc-ink-green text-white py-20 lg:py-32">
        {/* Background Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div 
            animate={{ 
              y: [0, -20, 0],
              rotate: [0, 5, 0]
            }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-10 right-[10%] w-64 h-64 bg-nc-success rounded-full mix-blend-multiply filter blur-3xl opacity-50"
          />
          <motion.div 
            animate={{ 
              y: [0, 30, 0],
              x: [0, -20, 0]
            }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute bottom-10 left-[10%] w-72 h-72 bg-nc-signal-coral rounded-full mix-blend-multiply filter blur-3xl opacity-30"
          />
        </div>

        <div className="container mx-auto px-4 relative z-10 flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <Badge variant="success" className="mb-6 mx-auto lg:mx-0 inline-flex">
                <Zap className="w-3 h-3 mr-1" /> 10-Minute Delivery
              </Badge>
              <h1 className="font-display text-5xl lg:text-7xl font-bold tracking-tight mb-6">
                Groceries in minutes,<br/>
                <span className="text-nc-signal-coral">powered by AI.</span>
              </h1>
              <p className="text-lg lg:text-xl text-nc-neutral-200 mb-8 max-w-2xl mx-auto lg:mx-0">
                Fresh produce, everyday essentials, and your favorite snacks delivered faster than you can find your keys.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <Button size="lg" className="rounded-full bg-white text-nc-ink-green hover:bg-nc-neutral-50 px-8">
                  Shop Now
                </Button>
                <Button size="lg" variant="ghost" className="rounded-full text-white border border-white/20 hover:bg-white/10 px-8">
                  Download App
                </Button>
              </div>
            </motion.div>
          </div>
          
          {/* Floating 3D/Illustration element */}
          <div className="flex-1 w-full max-w-lg hidden lg:block">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="relative aspect-square bg-white/5 rounded-[3rem] border border-white/10 backdrop-blur-sm p-8 flex items-center justify-center"
            >
              <motion.div
                animate={{ y: [-15, 15, -15] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="w-full h-full relative"
              >
                <img 
                  src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80" 
                  alt="Fresh Groceries" 
                  className="w-full h-full object-cover rounded-2xl shadow-2xl"
                />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Category Carousel (Grid for now) */}
      <section className="container mx-auto px-4">
        <h2 className="font-display text-2xl font-bold mb-6 text-nc-ink-green">Shop by Category</h2>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
          {MOCK_CATEGORIES.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Link href={`/category/${category.id}`} className="group flex flex-col items-center p-4 bg-white rounded-xl border border-nc-neutral-200 hover:border-nc-ink-green transition-colors shadow-sm hover:shadow-md">
                <span className="text-4xl mb-3 transform group-hover:scale-110 transition-transform">{category.icon}</span>
                <span className="text-sm font-medium text-center text-nc-neutral-800">{category.name}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features Banner */}
      <section className="container mx-auto px-4">
        <div className="bg-nc-neutral-900 rounded-2xl p-8 lg:p-12 text-white grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-nc-neutral-800 rounded-lg text-nc-signal-coral">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg mb-1">Superfast Delivery</h3>
              <p className="text-nc-neutral-400 text-sm">Order today, receive in 10 minutes flat.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="p-3 bg-nc-neutral-800 rounded-lg text-nc-success">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg mb-1">100% Quality Assured</h3>
              <p className="text-nc-neutral-400 text-sm">Freshness guaranteed or your money back.</p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <div className="p-3 bg-nc-neutral-800 rounded-lg text-nc-info">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-bold text-lg mb-1">Open 6 AM to Midnight</h3>
              <p className="text-nc-neutral-400 text-sm">We are here when you need us the most.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-2xl font-bold text-nc-ink-green">Bestsellers</h2>
          <Button variant="ghost" className="text-nc-ink-green">See All <ArrowRight className="w-4 h-4 ml-2" /></Button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {MOCK_PRODUCTS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}

// Ensure Badge is available in this file for simplicity, 
// though we usually import it. I'll define it here if it wasn't exported correctly, but it is exported from components/ui/Badge.
import { Badge } from '@/components/ui/Badge';
