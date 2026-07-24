import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, ShieldCheck, Leaf, Clock, Award, Zap, Tag, CheckCircle2 } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';

interface HeroSectionProps {
  onSearchQuery: (query: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onSearchQuery }) => {
  const { setAiModalOpen, setCartOpen } = useCartStore();

  // Real-time ticking ETA clock
  const [secondsETA, setSecondsETA] = useState(462);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsETA((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const mins = Math.floor(secondsETA / 60);
  const secs = secondsETA % 60;
  const formattedETA = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

  const handleChipClick = (query: string) => {
    onSearchQuery(query);
  };

  return (
    <section className="relative overflow-hidden bg-[#f5f2eb] py-8 border-b border-slate-300/60 text-slate-900">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Editorial Headline & RAG Search Chips */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Editorial Tag */}
            <div className="flex flex-wrap items-center gap-2">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#0f4c3a] text-white text-xs font-black shadow-forest-btn"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>FRESH PICKS, ANYTIME YOU NEED</span>
                <span className="bg-amber-400 text-slate-950 text-[10px] font-black px-2 py-0.5 rounded-full">
                  Series A
                </span>
              </motion.div>

              <div className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full bg-[#00a8e8]/15 border border-[#00a8e8]/40 text-[#00a8e8] text-xs font-black">
                <Zap className="w-3.5 h-3.5 fill-[#00a8e8]" />
                <span>10-Min Express Guarantee</span>
              </div>
            </div>

            {/* Main Editorial Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-[1.12] font-heading"
            >
              Groceries Home Delivery.{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#0f4c3a] via-[#059669] to-[#00a8e8]">
                Spend Smart, Save Smarter.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="text-slate-700 text-sm sm:text-base max-w-xl leading-relaxed font-semibold"
            >
              Experience <strong>NexCart AI</strong>—the hyper-fast grocery ecosystem combining organic dark-store freshness, real-time live delivery tracking, and 1-Click AI Cart Optimization.
            </motion.p>

            {/* Sky Blue Quality Card (Pinterest Pin Reference 2) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-gradient-to-r from-[#00a8e8] to-[#0077b6] text-white p-4 rounded-3xl shadow-sky-glow flex items-center justify-between gap-4"
            >
              <div className="flex items-center space-x-3">
                <div className="w-11 h-11 rounded-2xl bg-white text-[#00a8e8] flex items-center justify-center font-black shrink-0 shadow-md">
                  <ShieldCheck className="w-6 h-6 stroke-[2.5]" />
                </div>
                <div>
                  <div className="text-amber-300 text-xs font-black uppercase tracking-wider flex items-center space-x-1">
                    <span>TRUST & FRESHNESS PROMISE</span>
                  </div>
                  <div className="text-base font-black text-white mt-0.5">
                    Quality You Can Trust!
                  </div>
                  <div className="text-[11px] text-sky-100 font-medium">
                    Pesticide-free organic vegetables harvested daily at 4 AM
                  </div>
                </div>
              </div>

              <button
                onClick={() => setCartOpen(true)}
                className="hidden sm:flex px-4 py-2 bg-amber-400 hover:bg-amber-300 text-slate-950 font-black text-xs rounded-2xl transition-all shadow-amber-glow cursor-pointer shrink-0"
              >
                Claim Offer →
              </button>
            </motion.div>

            {/* Quick Natural Language Search Chips */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-2"
            >
              <p className="text-xs text-slate-600 font-extrabold uppercase tracking-wider flex items-center space-x-1">
                <span>💡 Popular RAG AI Searches:</span>
              </p>
              <div className="flex flex-wrap gap-2">
                {[
                  'Organic spinach under ₹70',
                  'A2 Gir cow milk',
                  'Cold pressed mango juice',
                  'Wood-fired sourdough loaf',
                  'High protein salad kit'
                ].map((prompt, i) => (
                  <button
                    key={i}
                    onClick={() => handleChipClick(prompt)}
                    className="px-3.5 py-1.5 rounded-xl bg-white border border-slate-300 text-slate-800 text-xs font-bold hover:border-[#0f4c3a] hover:text-[#0f4c3a] transition-all cursor-pointer shadow-xs hover:scale-105"
                  >
                    ✨ "{prompt}"
                  </button>
                ))}
              </div>
            </motion.div>

            {/* Main Action Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <button
                onClick={() => setCartOpen(true)}
                className="px-7 py-3.5 rounded-2xl bg-[#0f4c3a] hover:bg-[#0b3c2d] text-white font-black text-sm shadow-forest-btn hover:scale-105 transition-all flex items-center space-x-2 cursor-pointer"
              >
                <span>Start Shopping Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setAiModalOpen(true)}
                className="px-6 py-3.5 rounded-2xl bg-white border border-amber-400 text-amber-800 font-extrabold text-sm hover:bg-amber-50 transition-all flex items-center space-x-2 cursor-pointer shadow-xs"
              >
                <Sparkles className="w-4 h-4 text-amber-500 fill-amber-500" />
                <span>Launch NexBot RAG Assistant</span>
              </button>
            </motion.div>

          </div>

          {/* Right Column: Editorial Photography & Dispatch Radar */}
          <div className="lg:col-span-5 relative flex flex-col items-center justify-center">
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="relative w-full max-w-md bg-white rounded-3xl p-5 border border-slate-200/90 shadow-editorial-card space-y-4"
            >
              {/* Photorealistic Editorial Grocery Basket Image */}
              <div className="relative w-full h-64 rounded-2xl overflow-hidden bg-slate-100 border border-slate-200 shadow-md group">
                <img
                  src="/editorial_grocery_basket.jpg"
                  alt="NexCart Organic Editorial Basket"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />

                <div className="absolute top-3 left-3 bg-[#0f4c3a] text-white text-xs font-black px-3 py-1.5 rounded-2xl shadow-md flex items-center space-x-1">
                  <Leaf className="w-3.5 h-3.5 text-emerald-300" />
                  <span>99% Farm Fresh</span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white font-black bg-slate-950/80 backdrop-blur-xs p-2.5 rounded-xl border border-slate-700">
                  <span className="text-amber-300">🥬 Hydroponic Produce</span>
                  <span className="text-emerald-400 font-mono">10-Min Arrival</span>
                </div>
              </div>

              {/* Live Real-Time Dispatch Radar with Ticking Timer */}
              <div className="bg-[#f5f2eb] rounded-2xl p-4 border border-slate-200 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-800 font-black flex items-center space-x-1.5">
                    <span>🛵 Live Dispatch Radar</span>
                    <span className="text-[10px] bg-[#0f4c3a]/10 text-[#0f4c3a] px-1.5 py-0.5 rounded font-extrabold">REAL TIME</span>
                  </span>
                  <span className="text-[#0f4c3a] font-black flex items-center space-x-1">
                    <span className="w-2 h-2 rounded-full bg-[#0f4c3a] animate-ping" />
                    <span>ON THE WAY</span>
                  </span>
                </div>

                {/* Moving Bike Progress Bar */}
                <div className="relative w-full bg-slate-200 h-3.5 rounded-full overflow-hidden border border-slate-300">
                  <motion.div
                    animate={{ x: ['0%', '82%', '0%'] }}
                    transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute top-0 bottom-0 w-9 bg-gradient-to-r from-[#0f4c3a] to-[#00a8e8] rounded-full flex items-center justify-center text-xs shadow-md"
                  >
                    🛵
                  </motion.div>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-800 font-black">
                  <span>Indiranagar Darkstore #4</span>
                  <span className="text-[#0f4c3a] font-mono font-extrabold text-sm">
                    ETA: {formattedETA} mins
                  </span>
                </div>
              </div>

            </motion.div>
          </div>

        </div>
      </div>

      {/* Infinite Marquee Offer Ribbon */}
      <div className="mt-8 border-y border-slate-300/80 bg-white py-3 overflow-hidden">
        <div className="animate-marquee whitespace-nowrap flex space-x-8 text-xs font-black text-slate-800">
          <span className="flex items-center space-x-2 text-[#0f4c3a]">
            <Award className="w-4 h-4" />
            <span>FLAT ₹100 OFF & FREE DELIVERY WITH CODE: <strong className="text-[#00a8e8]">HELLOIM</strong></span>
          </span>
          <span>•</span>
          <span className="text-amber-700">🌱 CERTIFIED ORGANIC FARM FRESH VEGETABLES HARVESTED AT 4 AM</span>
          <span>•</span>
          <span className="text-[#00a8e8]">⚡ 10-MINUTE EXPRESS DELIVERY GUARANTEE IN INDIRANAGAR & HSR</span>
          <span>•</span>
          <span className="text-purple-700">🤖 AI CART OPTIMIZER SAVED CUSTOMERS ₹1.4L THIS WEEK</span>
          <span>•</span>
          <span className="flex items-center space-x-2 text-[#0f4c3a]">
            <Award className="w-4 h-4" />
            <span>FLAT ₹100 OFF & FREE DELIVERY WITH CODE: <strong className="text-[#00a8e8]">HELLOIM</strong></span>
          </span>
        </div>
      </div>
    </section>
  );
};
