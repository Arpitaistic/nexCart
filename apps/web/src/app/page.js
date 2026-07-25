'use client';

import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ProductCard } from '@/components/product/ProductCard';
import { Button } from '@/components/ui/Button';
import { TiltCard } from '@/components/ui/TiltCard';
import { ArrowRight, Zap, ShieldCheck, Clock, Star } from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/Badge';

// Mock Data
const MOCK_CATEGORIES = [
  { id: '1', name: 'Fresh Fruits', icon: '🍎', color: 'bg-red-50 text-red-600 border-red-200' },
  { id: '2', name: 'Dairy & Bakery', icon: '🥛', color: 'bg-blue-50 text-blue-600 border-blue-200' },
  { id: '3', name: 'Snacks', icon: '🍫', color: 'bg-orange-50 text-orange-600 border-orange-200' },
  { id: '4', name: 'Beverages', icon: '🥤', color: 'bg-purple-50 text-purple-600 border-purple-200' },
  { id: '5', name: 'Meat & Seafood', icon: '🥩', color: 'bg-rose-50 text-rose-600 border-rose-200' },
  { id: '6', name: 'Vegetables', icon: '🥦', color: 'bg-green-50 text-green-600 border-green-200' },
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
  {
    id: 'p5',
    name: 'Fresh Red Tomatoes',
    price: 32,
    mrp: 40,
    pack_size: '500g',
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&q=80',
  },
];

export default function Home() {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -150]);

  return (
    <div className="flex flex-col gap-16 pb-16 overflow-hidden bg-[#FDFCF8]">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#FDFCF8] min-h-[650px] flex items-center pt-8 pb-20">
        {/* Background Soft Blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-yellow-100 rounded-full blur-[100px] opacity-70" />
          <div className="absolute top-20 -left-20 w-[500px] h-[500px] bg-green-100 rounded-full blur-[100px] opacity-60" />
        </div>

        <div className="container mx-auto px-4 relative z-10 flex flex-col lg:flex-row items-center gap-12">
          {/* Hero Text */}
          <div className="flex-1 text-center lg:text-left z-20 pt-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="mb-6 inline-flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-sm border border-green-100">
                <span className="flex h-3 w-3 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-nc-success opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-nc-success"></span>
                </span>
                <span className="text-sm font-semibold text-nc-ink-green">Delivering to your doorstep in 10 mins</span>
              </div>
              
              <h1 className="font-display text-5xl lg:text-[5rem] font-extrabold tracking-tight mb-6 leading-[1.05] text-nc-neutral-900">
                The absolute <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-nc-success to-green-500">
                  freshest groceries.
                </span>
              </h1>
              
              <p className="text-lg lg:text-xl text-nc-neutral-600 mb-8 max-w-2xl mx-auto lg:mx-0 font-medium leading-relaxed">
                Skip the store. From farm-fresh veggies to midnight snacks, get everything you need delivered instantly with NexCart.
              </p>
              
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <Button size="lg" className="rounded-full bg-nc-ink-green text-white hover:bg-nc-ink-green/90 px-10 h-14 text-lg shadow-lg hover:shadow-xl transform transition-all hover:-translate-y-1">
                  Start Shopping
                </Button>
                <div className="flex items-center gap-3 ml-2 text-nc-neutral-500">
                  <div className="flex -space-x-3">
                    <img className="w-10 h-10 rounded-full border-2 border-white" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&q=80" alt="User" />
                    <img className="w-10 h-10 rounded-full border-2 border-white" src="https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&q=80" alt="User" />
                    <div className="w-10 h-10 rounded-full border-2 border-white bg-green-100 flex items-center justify-center text-xs font-bold text-nc-success">+1M</div>
                  </div>
                  <div className="flex flex-col text-sm">
                    <div className="flex text-yellow-400">
                      <Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" />
                    </div>
                    <span className="font-medium">Happy Customers</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
          
          {/* Animated Imagery */}
          <div className="flex-1 w-full h-[500px] lg:h-[600px] relative z-10 flex items-center justify-center">
            {/* Center Main Image (e.g., Grocery Bag) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, type: "spring", bounce: 0.4 }}
              className="relative w-[300px] lg:w-[400px] z-20"
            >
              <motion.img 
                animate={{ y: [-15, 15, -15] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                src="https://images.unsplash.com/photo-1583258292688-d0213dc5a3a8?w=800&q=80" 
                alt="Fresh Groceries in Bag" 
                className="w-full h-full object-cover rounded-3xl shadow-2xl border-4 border-white"
              />
            </motion.div>

            {/* Floating Element 1 (Avocado) */}
            <motion.div 
              style={{ y: y1 }}
              className="absolute top-[10%] right-[10%] w-32 h-32 z-30 hidden md:block"
            >
              <motion.img 
                animate={{ y: [-10, 10, -10], rotate: [-5, 5, -5] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                src="https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=400&q=80"
                className="w-full h-full object-cover rounded-full shadow-lg border-4 border-white"
                alt="Avocado"
              />
            </motion.div>

            {/* Floating Element 2 (Orange) */}
            <motion.div 
              style={{ y: y2 }}
              className="absolute bottom-[20%] left-[5%] w-24 h-24 z-30 hidden md:block"
            >
              <motion.img 
                animate={{ y: [-8, 8, -8], rotate: [5, -5, 5] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                src="https://images.unsplash.com/photo-1557800636-894a64c1696f?w=400&q=80"
                className="w-full h-full object-cover rounded-full shadow-lg border-4 border-white"
                alt="Orange"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Banner */}
      <section className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-3xl p-8 border border-nc-neutral-200 shadow-sm"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-nc-neutral-100">
            <div className="flex flex-col items-center text-center p-4">
              <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center text-nc-success mb-4">
                <Zap className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-lg mb-2 text-nc-neutral-900">10-Minute Delivery</h3>
              <p className="text-nc-neutral-500 text-sm">Lightning fast delivery straight to your door. No more waiting.</p>
            </div>
            <div className="flex flex-col items-center text-center p-4">
              <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-blue-500 mb-4">
                <ShieldCheck className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-lg mb-2 text-nc-neutral-900">100% Quality Assured</h3>
              <p className="text-nc-neutral-500 text-sm">Freshness guaranteed. We carefully inspect every single item.</p>
            </div>
            <div className="flex flex-col items-center text-center p-4">
              <div className="w-16 h-16 bg-orange-50 rounded-full flex items-center justify-center text-orange-500 mb-4">
                <Clock className="w-8 h-8" />
              </div>
              <h3 className="font-bold text-lg mb-2 text-nc-neutral-900">Open 6 AM to Midnight</h3>
              <p className="text-nc-neutral-500 text-sm">We are here for your early breakfasts and late night cravings.</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Category Grid with Tilt Cards */}
      <section className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display text-3xl font-bold text-nc-neutral-900 tracking-tight">Explore Categories</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {MOCK_CATEGORIES.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
            >
              <TiltCard tiltMaxAngleX={10} tiltMaxAngleY={10}>
                <Link 
                  href={`/category/${category.id}`} 
                  className={`group flex flex-col items-center p-6 bg-white rounded-2xl border ${category.color.split(' ')[2]} shadow-sm hover:shadow-md transition-all duration-300`}
                >
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center text-3xl mb-3 ${category.color.split(' ')[0]} ${category.color.split(' ')[1]}`}>
                    <span 
                      className="transform transition-transform duration-500 group-hover:scale-110"
                      style={{ transform: "translateZ(20px)" }}
                    >
                      {category.icon}
                    </span>
                  </div>
                  <span 
                    className="text-sm font-semibold text-center text-nc-neutral-800"
                    style={{ transform: "translateZ(10px)" }}
                  >
                    {category.name}
                  </span>
                </Link>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display text-3xl font-bold text-nc-neutral-900 tracking-tight">Daily Essentials</h2>
          <Button variant="ghost" className="text-nc-ink-green hover:bg-green-50 font-semibold">
            View All <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {MOCK_PRODUCTS.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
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
