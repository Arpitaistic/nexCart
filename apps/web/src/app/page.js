'use client';

import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ProductCard } from '@/components/product/ProductCard';
import { Button } from '@/components/ui/Button';
import { TiltCard } from '@/components/ui/TiltCard';
import { ArrowRight, Zap, ShieldCheck, Clock, Star, Play } from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/Badge';

// Mock Data
const MOCK_CATEGORIES = [
  { id: '1', name: 'Fresh Fruits', icon: '🍎', color: 'bg-red-50 text-red-600 border-red-200' },
  { id: '2', name: 'Dairy & Bakery', icon: '🥛', color: 'bg-blue-50 text-blue-600 border-blue-200' },
  { id: '3', name: 'Snacks', icon: '🍫', color: 'bg-orange-50 text-orange-600 border-orange-200' },
  { id: '4', name: 'Beverages', icon: '🥤', color: 'bg-purple-50 text-purple-600 border-purple-200' },
  { id: '5', name: 'Meat & Seafood', icon: '🥩', color: 'bg-rose-50 text-rose-600 border-rose-200' },
  { id: '6', name: 'Vegetables', icon: '🥦', color: 'bg-emerald-50 text-emerald-600 border-emerald-200' },
];

const MOCK_PRODUCTS = [
  { id: 'p1', name: 'Organic Bananas, Robusta', price: 54, mrp: 60, pack_size: '500g', image: 'https://images.unsplash.com/photo-1571501443899-ea0071359c11?w=400&q=80' },
  { id: 'p2', name: 'Farm Fresh Eggs (White)', price: 85, mrp: 90, pack_size: '6 pcs', image: 'https://images.unsplash.com/photo-1598965675045-45c5e72c7d05?w=400&q=80' },
  { id: 'p3', name: 'Classic Salted Potato Chips', price: 20, mrp: 20, pack_size: '52g', image: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=400&q=80' },
  { id: 'p4', name: 'Whole Wheat Bread', price: 45, mrp: 50, pack_size: '400g', image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&q=80' },
  { id: 'p5', name: 'Fresh Red Tomatoes', price: 32, mrp: 40, pack_size: '500g', image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=400&q=80' },
];

// Marquee images for visual abundance
const MARQUEE_IMAGES = [
  'https://images.unsplash.com/photo-1519999482648-25049ddd37b1?w=400&q=80',
  'https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&q=80',
  'https://images.unsplash.com/photo-1573246123716-6b1782bfc492?w=400&q=80',
  'https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?w=400&q=80',
  'https://images.unsplash.com/photo-1606923829579-0cb981a83e2e?w=400&q=80',
  'https://images.unsplash.com/photo-1596647464069-42b46231bd7f?w=400&q=80',
];

export default function Home() {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 250]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, 150]);

  return (
    <div className="flex flex-col gap-20 pb-16 overflow-hidden bg-[#FAF9F5]">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#FAF9F5] min-h-[750px] flex items-center pt-16 pb-24">
        {/* VIBEY Bright Blobs */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <motion.div 
            animate={{ scale: [1, 1.1, 1], rotate: [0, 90, 0] }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute -top-40 -right-20 w-[600px] h-[600px] bg-fuchsia-300 rounded-full blur-[120px] opacity-40 mix-blend-multiply" 
          />
          <motion.div 
            animate={{ scale: [1, 1.2, 1], rotate: [0, -90, 0] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-20 -left-20 w-[500px] h-[500px] bg-cyan-300 rounded-full blur-[100px] opacity-40 mix-blend-multiply" 
          />
          <motion.div 
            animate={{ scale: [1, 1.3, 1], y: [0, 50, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-0 right-1/4 w-[700px] h-[400px] bg-yellow-300 rounded-full blur-[120px] opacity-30 mix-blend-multiply" 
          />
        </div>

        <div className="container mx-auto px-4 relative z-10 flex flex-col lg:flex-row items-center gap-12">
          {/* Hero Text */}
          <div className="flex-1 text-center lg:text-left z-20 pt-10">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
            >
              <div className="mb-6 inline-flex items-center gap-3 bg-white/60 backdrop-blur-md px-5 py-2.5 rounded-full shadow-sm border border-white">
                <span className="flex h-3 w-3 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-nc-success opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-nc-success"></span>
                </span>
                <span className="text-sm font-bold tracking-wide uppercase text-nc-ink-green">Delivering in 10 mins</span>
              </div>
              
              <h1 className="font-display text-6xl lg:text-[5.5rem] font-extrabold tracking-tight mb-6 leading-[1.05] text-nc-neutral-900 drop-shadow-sm">
                Vibrant <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-br from-fuchsia-600 via-rose-500 to-orange-500">
                  groceries
                </span> <br/>
                to your door.
              </h1>
              
              <p className="text-lg lg:text-2xl text-nc-neutral-700 mb-10 max-w-2xl mx-auto lg:mx-0 font-medium leading-relaxed">
                Skip the lines. Experience the most aesthetic and lightning-fast grocery shopping platform.
              </p>
              
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                <Button size="lg" className="rounded-full bg-nc-neutral-900 text-white hover:bg-nc-neutral-800 px-10 h-16 text-lg shadow-xl hover:shadow-2xl transform transition-all hover:-translate-y-1">
                  Start Shopping
                </Button>
                <Button size="lg" variant="outline" className="rounded-full bg-white/50 backdrop-blur-sm border-2 border-white text-nc-neutral-900 hover:bg-white px-8 h-16 text-lg font-bold shadow-lg transform transition-all hover:-translate-y-1 group">
                  <Play className="w-5 h-5 mr-2 group-hover:text-fuchsia-600 transition-colors" /> Watch Video
                </Button>
              </div>

              {/* Trust markers */}
              <div className="mt-10 flex items-center justify-center lg:justify-start gap-4">
                <div className="flex -space-x-4">
                  {[1,2,3,4].map((i) => (
                    <img key={i} className={`w-12 h-12 rounded-full border-4 border-[#FAF9F5] shadow-sm z-[${10-i}]`} src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                  ))}
                  <div className="w-12 h-12 rounded-full border-4 border-[#FAF9F5] bg-fuchsia-100 flex items-center justify-center text-xs font-black text-fuchsia-600 z-0">+2M</div>
                </div>
                <div className="flex flex-col text-sm">
                  <div className="flex text-orange-400 mb-1">
                    <Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" /><Star className="w-4 h-4 fill-current" />
                  </div>
                  <span className="font-bold text-nc-neutral-600">Loved by millions</span>
                </div>
              </div>
            </motion.div>
          </div>
          
          {/* Dense Animated Imagery Collage */}
          <div className="flex-1 w-full h-[600px] lg:h-[700px] relative z-10 flex items-center justify-center">
            
            {/* Center Massive Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1, delay: 0.2, type: "spring", bounce: 0.5 }}
              className="relative w-[350px] lg:w-[450px] z-20"
            >
              <motion.img 
                animate={{ y: [-15, 15, -15] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&q=80" 
                alt="Vibrant Produce" 
                className="w-full h-full object-cover rounded-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.15)] border-8 border-white"
              />
            </motion.div>

            {/* Floating Element 1 */}
            <motion.div style={{ y: y1 }} className="absolute top-[5%] right-[5%] w-40 h-40 z-30 hidden md:block">
              <motion.img 
                animate={{ y: [-12, 12, -12], rotate: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.2 }}
                src="https://images.unsplash.com/photo-1601004890684-d8cbf643f5f2?w=400&q=80"
                className="w-full h-full object-cover rounded-full shadow-xl border-4 border-white"
              />
            </motion.div>

            {/* Floating Element 2 */}
            <motion.div style={{ y: y2 }} className="absolute bottom-[10%] left-[0%] w-48 h-48 z-30 hidden md:block">
              <motion.img 
                animate={{ y: [-8, 8, -8], rotate: [5, -15, 5] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                src="https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400&q=80"
                className="w-full h-full object-cover rounded-3xl shadow-xl border-4 border-white transform -rotate-12"
              />
            </motion.div>

            {/* Floating Element 3 */}
            <motion.div style={{ y: y3 }} className="absolute top-[40%] -left-[10%] w-32 h-32 z-10 hidden md:block">
              <motion.img 
                animate={{ y: [-10, 10, -10], rotate: [0, 20, 0] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                src="https://images.unsplash.com/photo-1550547660-d9450f859349?w=400&q=80"
                className="w-full h-full object-cover rounded-full shadow-lg border-4 border-white"
              />
            </motion.div>
            
            {/* Floating Element 4 */}
            <motion.div style={{ y: y1 }} className="absolute bottom-[30%] -right-[5%] w-36 h-36 z-30 hidden lg:block">
              <motion.img 
                animate={{ y: [-15, 10, -15], rotate: [-5, 5, -5] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                src="https://images.unsplash.com/photo-1582284540020-8acbe03f4924?w=400&q=80"
                className="w-full h-full object-cover rounded-[2rem] shadow-xl border-4 border-white transform rotate-6"
              />
            </motion.div>

          </div>
        </div>
      </section>

      {/* Infinite Scrolling Picture Marquee */}
      <section className="w-full overflow-hidden py-10 bg-white border-y border-nc-neutral-100 flex relative">
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
        
        <motion.div 
          className="flex gap-6 items-center whitespace-nowrap px-6"
          animate={{ x: ["0%", "-50%"] }}
          transition={{ ease: "linear", duration: 30, repeat: Infinity }}
        >
          {/* Double the array for seamless looping */}
          {[...MARQUEE_IMAGES, ...MARQUEE_IMAGES, ...MARQUEE_IMAGES].map((img, i) => (
            <div key={i} className="w-64 h-48 rounded-3xl overflow-hidden shrink-0 shadow-md">
              <img src={img} alt="Gallery" className="w-full h-full object-cover hover:scale-110 transition-transform duration-700" />
            </div>
          ))}
        </motion.div>
      </section>

      {/* Features Banner */}
      <section className="container mx-auto px-4 mt-8">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-white rounded-[2.5rem] p-10 border border-nc-neutral-100 shadow-xl shadow-nc-neutral-200/40 relative overflow-hidden"
        >
          {/* Decorative Corner Blobs */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-50 rounded-full blur-3xl -mr-20 -mt-20" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-fuchsia-50 rounded-full blur-3xl -ml-20 -mb-20" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
            <div className="flex flex-col items-center text-center p-4">
              <div className="w-20 h-20 bg-gradient-to-br from-green-100 to-green-200 rounded-[1.5rem] shadow-sm flex items-center justify-center text-green-600 mb-6 transform rotate-3">
                <Zap className="w-10 h-10" />
              </div>
              <h3 className="font-display font-bold text-2xl mb-3 text-nc-neutral-900">Flash Delivery</h3>
              <p className="text-nc-neutral-600 font-medium">Lightning fast delivery straight to your door. No more waiting in lines.</p>
            </div>
            <div className="flex flex-col items-center text-center p-4">
              <div className="w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-200 rounded-[1.5rem] shadow-sm flex items-center justify-center text-blue-600 mb-6 transform -rotate-3">
                <ShieldCheck className="w-10 h-10" />
              </div>
              <h3 className="font-display font-bold text-2xl mb-3 text-nc-neutral-900">Prime Quality</h3>
              <p className="text-nc-neutral-600 font-medium">Farm fresh guarantee. We hand-pick and inspect every single item.</p>
            </div>
            <div className="flex flex-col items-center text-center p-4">
              <div className="w-20 h-20 bg-gradient-to-br from-orange-100 to-orange-200 rounded-[1.5rem] shadow-sm flex items-center justify-center text-orange-600 mb-6 transform rotate-3">
                <Clock className="w-10 h-10" />
              </div>
              <h3 className="font-display font-bold text-2xl mb-3 text-nc-neutral-900">Always Open</h3>
              <p className="text-nc-neutral-600 font-medium">Here for your early breakfasts and late night snack runs. 24/7 service.</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Category Grid with Tilt Cards */}
      <section className="container mx-auto px-4 mt-10">
        <div className="flex items-center justify-between mb-10">
          <h2 className="font-display text-4xl font-extrabold text-nc-neutral-900 tracking-tight">Explore Aisles</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {MOCK_CATEGORIES.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
            >
              <TiltCard tiltMaxAngleX={12} tiltMaxAngleY={12}>
                <Link 
                  href={`/category/${category.id}`} 
                  className={`group flex flex-col items-center p-8 bg-white rounded-[2rem] border-2 ${category.color.split(' ')[2]} shadow-md hover:shadow-xl transition-all duration-300`}
                >
                  <div className={`w-20 h-20 rounded-full flex items-center justify-center text-4xl mb-4 shadow-inner ${category.color.split(' ')[0]} ${category.color.split(' ')[1]}`}>
                    <span 
                      className="transform transition-transform duration-500 group-hover:scale-125 group-hover:rotate-6"
                      style={{ transform: "translateZ(30px)" }}
                    >
                      {category.icon}
                    </span>
                  </div>
                  <span 
                    className="text-base font-bold text-center text-nc-neutral-800"
                    style={{ transform: "translateZ(15px)" }}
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
      <section className="container mx-auto px-4 mt-10">
        <div className="flex items-center justify-between mb-10">
          <h2 className="font-display text-4xl font-extrabold text-nc-neutral-900 tracking-tight">Daily Staples</h2>
          <Button variant="ghost" className="text-nc-ink-green font-bold text-lg hover:bg-green-100 rounded-full px-6">
            View All <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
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
