import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, ShieldCheck, Leaf, Clock, Award, Zap, Tag } from 'lucide-react';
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
    <section className="relative overflow-hidden bg-[#0a0d14] text-white pt-8 pb-14 border-b border-slate-800">
      {/* Cinematic Background Image & Vignette */}
      <div className="absolute inset-0 z-0 opacity-40">
        <img
          src="/story_farm_harvest.jpg"
          alt="NexCart Cinematic Farm Story"
          className="w-full h-full object-cover filter brightness-90"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0a0d14] via-[#0a0d14]/85 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Cinematic Story Headline & RAG Search Prompt Chips */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Chapter I Tag */}
            <div className="flex flex-wrap items-center gap-2">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-[#00e676]/20 border border-[#00e676]/50 text-[#00e676] text-xs font-black backdrop-blur-md shadow-emerald-glow"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>CHAPTER I: THE 4 AM HARVEST STORY</span>
                <span className="bg-[#00e676] text-slate-950 text-[10px] font-black px-2 py-0.5 rounded-full">
                  Series A
                </span>
              </motion.div>

              <div className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold backdrop-blur-md">
                <Zap className="w-3.5 h-3.5 text-amber-400 fill-amber-400 animate-pulse" />
                <span>10-Minute Guaranteed Delivery</span>
              </div>
            </div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.12] font-heading drop-shadow-md"
            >
              Shopping Smarter.{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#00e676] via-teal-300 to-amber-300">
                Delivered in 10 Mins.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="text-slate-200 text-sm sm:text-base max-w-xl leading-relaxed font-medium drop-shadow-xs"
            >
              Experience <strong>NexCart AI</strong>—the hyper-fast grocery ecosystem combining organic dark-store freshness, real-time live delivery tracking, and 1-Click AI Cart Optimization.
            </motion.p>

            {/* Instamart-Style Promo Banner Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="bg-slate-900/90 backdrop-blur-md p-4 rounded-3xl border border-amber-500/50 shadow-organic-lg flex items-center justify-between gap-4"
            >
              <div className="flex items-center space-x-3">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-400 text-slate-950 flex items-center justify-center font-black shrink-0 shadow-amber-glow">
                  <Tag className="w-6 h-6" />
                </div>
                <div>
                  <div className="text-amber-300 text-xs font-black uppercase tracking-wider flex items-center space-x-1">
                    <span>FIRST ORDER SPECIAL</span>
                    <span className="bg-amber-400 text-slate-950 text-[9px] font-extrabold px-1.5 py-0.5 rounded">HOT</span>
                  </div>
                  <div className="text-sm font-black text-white mt-0.5">
                    Get Flat ₹100 OFF & Free 10-Min Delivery
                  </div>
                  <div className="text-[11px] text-slate-300 mt-0.5">
                    Use Code: <strong className="text-[#00e676] font-mono">HELLOIM</strong> on checkout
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
              <p className="text-xs text-slate-300 font-bold uppercase tracking-wider flex items-center space-x-1">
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
                    className="px-3.5 py-1.5 rounded-xl bg-slate-900/90 border border-slate-700 text-slate-200 text-xs font-bold hover:border-[#00e676] hover:text-[#00e676] transition-all cursor-pointer shadow-sm hover:scale-105"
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
                className="px-7 py-3.5 rounded-2xl bg-[#00e676] hover:bg-teal-400 text-slate-950 font-black text-sm shadow-emerald-glow hover:scale-105 transition-all flex items-center space-x-2 cursor-pointer"
              >
                <span>Start Shopping Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setAiModalOpen(true)}
                className="px-6 py-3.5 rounded-2xl bg-slate-900 border border-amber-500/50 text-amber-300 font-extrabold text-sm hover:bg-slate-800 hover:border-amber-400 transition-all flex items-center space-x-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-amber-400 fill-amber-400" />
                <span>Launch NexBot RAG Assistant</span>
              </button>
            </motion.div>

          </div>

          {/* Right Column: Cinematic Express Delivery Superbike Motion Card */}
          <div className="lg:col-span-5 relative flex flex-col items-center justify-center">
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="relative w-full max-w-md bg-slate-900/95 rounded-3xl p-5 border border-slate-800 shadow-2xl space-y-4"
            >
              {/* Generated Cinematic Express Delivery Motion Image */}
              <div className="relative w-full h-64 rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 shadow-lg group">
                <img
                  src="/story_express_delivery.jpg"
                  alt="NexCart Express Delivery Motion"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

                <div className="absolute top-3 left-3 bg-[#00e676] text-slate-950 text-xs font-black px-3 py-1.5 rounded-2xl shadow-lg flex items-center space-x-1">
                  <Zap className="w-3.5 h-3.5 fill-slate-950" />
                  <span>10-Minute Dispatch</span>
                </div>

                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white font-bold bg-slate-950/80 backdrop-blur-xs p-2.5 rounded-xl border border-slate-800">
                  <span className="text-amber-300">⚡ Rider Vikas M. (KA-01-EX)</span>
                  <span className="text-emerald-400 font-mono">1.2 km away</span>
                </div>
              </div>

              {/* Live Real-Time Dispatch Radar with Ticking Timer */}
              <div className="bg-slate-950 rounded-2xl p-4 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-300 font-bold flex items-center space-x-1.5">
                    <span>🛵 Live Dispatch Radar</span>
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded font-extrabold">REAL TIME</span>
                  </span>
                  <span className="text-[#00e676] font-extrabold flex items-center space-x-1">
                    <span className="w-2 h-2 rounded-full bg-[#00e676] animate-ping" />
                    <span>ON THE WAY</span>
                  </span>
                </div>

                {/* Moving Bike Progress Bar */}
                <div className="relative w-full bg-slate-900 h-3.5 rounded-full overflow-hidden border border-slate-800">
                  <motion.div
                    animate={{ x: ['0%', '82%', '0%'] }}
                    transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute top-0 bottom-0 w-9 bg-gradient-to-r from-[#00e676] to-teal-400 rounded-full flex items-center justify-center text-xs shadow-emerald-glow"
                  >
                    🛵
                  </motion.div>
                </div>

                <div className="flex items-center justify-between text-xs text-slate-300 font-bold">
                  <span>Indiranagar Darkstore #4</span>
                  <span className="text-[#00e676] font-mono font-extrabold text-sm">
                    ETA: {formattedETA} mins
                  </span>
                </div>
              </div>

            </motion.div>
          </div>

        </div>
      </div>

      {/* Infinite Marquee Offer Ribbon */}
      <div className="mt-8 border-y border-slate-800 bg-slate-950 py-3 overflow-hidden">
        <div className="animate-marquee whitespace-nowrap flex space-x-8 text-xs font-extrabold text-slate-200">
          <span className="flex items-center space-x-2 text-[#00e676]">
            <Award className="w-4 h-4" />
            <span>FLAT ₹100 OFF & FREE DELIVERY WITH CODE: <strong className="text-white">HELLOIM</strong></span>
          </span>
          <span>•</span>
          <span className="text-amber-400">🌱 CERTIFIED ORGANIC FARM FRESH VEGETABLES HARVESTED AT 4 AM</span>
          <span>•</span>
          <span className="text-teal-400">⚡ 10-MINUTE EXPRESS DELIVERY GUARANTEE IN INDIRANAGAR & HSR</span>
          <span>•</span>
          <span className="text-purple-400">🤖 AI CART OPTIMIZER SAVED CUSTOMERS ₹1.4L THIS WEEK</span>
          <span>•</span>
          <span className="flex items-center space-x-2 text-[#00e676]">
            <Award className="w-4 h-4" />
            <span>FLAT ₹100 OFF & FREE DELIVERY WITH CODE: <strong className="text-white">HELLOIM</strong></span>
          </span>
        </div>
      </div>
    </section>
  );
};
