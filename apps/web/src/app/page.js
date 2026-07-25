'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ProductCard } from '@/components/product/ProductCard';
import { Button } from '@/components/ui/Button';
import { TiltCard } from '@/components/ui/TiltCard';
import { ArrowRight, Zap, ShieldCheck, Clock } from 'lucide-react';
import Link from 'next/link';
import { HeroScene } from '@/components/3d/HeroScene';
import { Badge } from '@/components/ui/Badge';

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
    <div className="flex flex-col gap-16 pb-16 overflow-hidden">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-nc-neutral-900 text-white min-h-[600px] flex items-center">
        {/* Background Decorative Elements (Glowing Gradients) */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div 
            animate={{ 
              y: [0, -30, 0],
              x: [0, 30, 0],
              rotate: [0, 10, 0]
            }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 left-1/4 w-[40rem] h-[40rem] bg-nc-ink-green rounded-full filter blur-[120px] opacity-40 mix-blend-screen"
          />
          <motion.div 
            animate={{ 
              y: [0, 40, 0],
              x: [0, -20, 0]
            }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute bottom-0 right-1/4 w-[35rem] h-[35rem] bg-nc-signal-coral rounded-full filter blur-[120px] opacity-20 mix-blend-screen"
          />
        </div>

        {/* Glassmorphism Overlay */}
        <div className="absolute inset-0 bg-nc-neutral-900/60 backdrop-blur-[2px] pointer-events-none" />

        <div className="container mx-auto px-4 relative z-10 flex flex-col lg:flex-row items-center gap-12 py-16">
          <div className="flex-1 text-center lg:text-left z-20">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, type: "spring", bounce: 0.4 }}
            >
              <Badge variant="success" className="mb-6 mx-auto lg:mx-0 inline-flex shadow-[0_0_15px_rgba(30,122,76,0.5)]">
                <Zap className="w-3 h-3 mr-1" /> 10-Minute Delivery
              </Badge>
              <h1 className="font-display text-5xl lg:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
                Groceries in minutes,<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-nc-success to-nc-signal-coral">
                  powered by AI.
                </span>
              </h1>
              <p className="text-lg lg:text-xl text-nc-neutral-300 mb-8 max-w-2xl mx-auto lg:mx-0 font-light">
                Experience the future of quick commerce. Fresh produce, everyday essentials, and your favorite snacks delivered faster than you can find your keys.
              </p>
              {/* Fix for overlapping buttons: flex-wrap and gap */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <Button size="lg" className="rounded-full bg-white text-nc-neutral-900 hover:bg-nc-neutral-100 px-8 shadow-[0_0_20px_rgba(255,255,255,0.3)] transform transition-all hover:scale-105">
                  Shop Now
                </Button>
                <Button size="lg" variant="outline" className="rounded-full text-white border-white/30 hover:bg-white/10 px-8 backdrop-blur-md transform transition-all hover:scale-105">
                  Download App
                </Button>
              </div>
            </motion.div>
          </div>
          
          {/* Real 3D Interactive Element */}
          <div className="flex-1 w-full h-[500px] relative hidden lg:block z-10 perspective-1000">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, delay: 0.2 }}
              className="absolute inset-0"
            >
              {/* React Three Fiber Canvas */}
              <HeroScene />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Category Carousel (Grid with Tilt Cards) */}
      <section className="container mx-auto px-4 relative z-20">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display text-3xl font-bold text-nc-ink-green tracking-tight">Shop by Category</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {MOCK_CATEGORIES.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <TiltCard tiltMaxAngleX={15} tiltMaxAngleY={15}>
                <Link 
                  href={`/category/${category.id}`} 
                  className="group flex flex-col items-center p-6 bg-white/80 backdrop-blur-md rounded-2xl border border-nc-neutral-200/50 shadow-sm hover:shadow-xl hover:border-nc-ink-green/50 transition-all duration-300"
                >
                  <span 
                    className="text-5xl mb-4 transform transition-transform duration-500 group-hover:scale-125 drop-shadow-md"
                    style={{ transform: "translateZ(30px)" }}
                  >
                    {category.icon}
                  </span>
                  <span 
                    className="text-sm font-semibold text-center text-nc-neutral-800"
                    style={{ transform: "translateZ(20px)" }}
                  >
                    {category.name}
                  </span>
                </Link>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features Banner */}
      <section className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-[2rem] p-8 lg:p-12 text-white shadow-2xl"
        >
          {/* Glassmorphic Background */}
          <div className="absolute inset-0 bg-nc-ink-green" />
          <div className="absolute inset-0 bg-gradient-to-br from-nc-success/20 to-nc-signal-coral/20 backdrop-blur-3xl mix-blend-overlay" />
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-nc-success rounded-full filter blur-[80px] opacity-50" />
          
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-10">
            <div className="flex items-start gap-5">
              <div className="p-4 bg-white/10 backdrop-blur-md rounded-xl text-nc-success shadow-[0_4px_30px_rgba(0,0,0,0.1)] border border-white/20">
                <Zap className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2">Superfast Delivery</h3>
                <p className="text-white/80 text-sm leading-relaxed">Order today, receive in 10 minutes flat. Powered by advanced routing AI.</p>
              </div>
            </div>
            <div className="flex items-start gap-5">
              <div className="p-4 bg-white/10 backdrop-blur-md rounded-xl text-white shadow-[0_4px_30px_rgba(0,0,0,0.1)] border border-white/20">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2">100% Quality Assured</h3>
                <p className="text-white/80 text-sm leading-relaxed">Freshness guaranteed or your money back. Sourced directly from local farms.</p>
              </div>
            </div>
            <div className="flex items-start gap-5">
              <div className="p-4 bg-white/10 backdrop-blur-md rounded-xl text-nc-signal-coral shadow-[0_4px_30px_rgba(0,0,0,0.1)] border border-white/20">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-xl mb-2">Open 6 AM to Midnight</h3>
                <p className="text-white/80 text-sm leading-relaxed">We are here when you need us the most, from early mornings to late nights.</p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display text-3xl font-bold text-nc-ink-green tracking-tight">Bestsellers</h2>
          <Button variant="ghost" className="text-nc-ink-green hover:bg-nc-ink-green/10">
            See All <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {MOCK_PRODUCTS.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="h-full"
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
