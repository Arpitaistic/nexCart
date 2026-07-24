import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, ShieldCheck, Leaf, Clock, Award } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';

interface HeroSectionProps {
  onSearchQuery: (query: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onSearchQuery }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { setAiModalOpen, setCartOpen } = useCartStore();

  // Pure HTML5 Canvas 60FPS Floating Organic 3D Particle Sphere
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let angle = 0;

    const numParticles = 32;
    const particles: { x: number; y: number; z: number; radius: number; color: string }[] = [];

    for (let i = 0; i < numParticles; i++) {
      const phi = Math.acos(-1 + (2 * i) / numParticles);
      const theta = Math.sqrt(numParticles * Math.PI) * phi;
      const radius = 70;

      particles.push({
        x: radius * Math.cos(theta) * Math.sin(phi),
        y: radius * Math.sin(theta) * Math.sin(phi),
        z: radius * Math.cos(phi),
        radius: 3 + Math.random() * 3,
        color: i % 2 === 0 ? '#10b981' : '#f59e0b'
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;

      angle += 0.015;
      const cosA = Math.cos(angle);
      const sinA = Math.sin(angle);

      // Connect lines for organic sphere mesh
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(16, 185, 129, 0.15)';
      ctx.lineWidth = 1;

      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        const rotX1 = p1.x * cosA - p1.z * sinA;
        const rotZ1 = p1.z * cosA + p1.x * sinA;

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const rotX2 = p2.x * cosA - p2.z * sinA;
          const dist = Math.hypot(rotX1 - rotX2, p1.y - p2.y);
          if (dist < 45) {
            ctx.moveTo(centerX + rotX1, centerY + p1.y);
            ctx.lineTo(centerX + rotX2, centerY + p2.y);
          }
        }
      }
      ctx.stroke();

      // Render glowing nodes
      particles.forEach((p) => {
        const rotX = p.x * cosA - p.z * sinA;
        const rotZ = p.z * cosA + p.x * sinA;
        const scale = (rotZ + 120) / 200;

        ctx.beginPath();
        ctx.arc(centerX + rotX, centerY + p.y, Math.max(1, p.radius * scale), 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 10;
        ctx.shadowColor = p.color;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  const handleChipClick = (query: string) => {
    onSearchQuery(query);
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#0d0f17] via-[#111625] to-[#0d0f17] pt-8 pb-12 border-b border-slate-800/60">
      {/* Background Animated Blobs */}
      <div className="absolute top-10 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Heading & CTAs */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* Startup Series-A Badge */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-bold"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Next-Gen Smart Grocery Intelligence Platform</span>
              <span className="bg-emerald-500 text-slate-950 text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                Series A
              </span>
            </motion.div>

            {/* Main Hero Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-[1.15] font-heading"
            >
              Shopping Smarter.{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-400">
                Delivered in 10 Mins.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-slate-300 text-sm sm:text-base max-w-2xl leading-relaxed"
            >
              Experience <strong>NexCart AI</strong>—the hyper-fast grocery ecosystem combining organic dark-store freshness, real-time delivery tracking, and 1-Click AI Cart Optimization for budget, health & waste reduction.
            </motion.p>

            {/* Quick Natural Language Query Prompt Chips */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="space-y-2"
            >
              <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                💡 Try Smart AI Searches:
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
                    className="px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-700/70 text-slate-300 text-xs font-medium hover:border-emerald-400 hover:text-emerald-300 transition-all cursor-pointer shadow-sm hover:scale-105"
                  >
                    ✨ "{prompt}"
                  </button>
                ))}
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <button
                onClick={() => setCartOpen(true)}
                className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 text-slate-950 font-black text-sm shadow-emerald-glow hover:scale-105 transition-all flex items-center space-x-2 cursor-pointer"
              >
                <span>Start Shopping Now</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => setAiModalOpen(true)}
                className="px-6 py-3.5 rounded-2xl bg-slate-900 border border-amber-500/40 text-amber-300 font-bold text-sm hover:bg-slate-800 hover:border-amber-400 transition-all flex items-center space-x-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>Launch NexBot Assistant</span>
              </button>
            </motion.div>

            {/* Trust Badges */}
            <div className="pt-4 grid grid-cols-3 gap-4 border-t border-slate-800/80">
              <div className="flex items-center space-x-2 text-xs text-slate-300">
                <Clock className="w-4 h-4 text-emerald-400" />
                <span><strong>10-Min</strong> Express</span>
              </div>
              <div className="flex items-center space-x-2 text-xs text-slate-300">
                <Leaf className="w-4 h-4 text-teal-400" />
                <span><strong>100%</strong> Organic Farm</span>
              </div>
              <div className="flex items-center space-x-2 text-xs text-slate-300">
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                <span><strong>99.8%</strong> Freshness Guarantee</span>
              </div>
            </div>

          </div>

          {/* Right Column: HTML5 60FPS Organic Canvas & Animated Delivery Bike Card */}
          <div className="lg:col-span-5 relative flex justify-center items-center">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="relative w-full max-w-md bg-gradient-to-b from-slate-900/90 to-slate-950/90 rounded-3xl p-6 border border-slate-800 shadow-organic-lg"
            >
              {/* HTML5 Canvas Particle Sphere */}
              <div className="flex justify-center items-center relative">
                <canvas ref={canvasRef} width={260} height={200} className="cursor-pointer" />
                
                {/* Floating Food Badges */}
                <div className="absolute top-2 left-4 bg-emerald-950/90 border border-emerald-500/40 text-emerald-300 text-xs font-bold px-3 py-1.5 rounded-2xl animate-float-slow shadow-organic-sm">
                  🥗 99% Farm Fresh
                </div>
                <div className="absolute bottom-4 right-2 bg-amber-950/90 border border-amber-500/40 text-amber-300 text-xs font-bold px-3 py-1.5 rounded-2xl animate-float-slow shadow-organic-sm" style={{ animationDelay: '1.5s' }}>
                  ⚡ 8 Mins Away
                </div>
              </div>

              {/* Animated Delivery Bike Progress Card */}
              <div className="mt-4 bg-slate-900 rounded-2xl p-4 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400 font-medium">Live Order Dispatch Radar</span>
                  <span className="text-emerald-400 font-extrabold flex items-center space-x-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span>ACTIVE</span>
                  </span>
                </div>

                {/* Bike Sprite Track */}
                <div className="relative w-full bg-slate-950 h-3 rounded-full overflow-hidden border border-slate-800">
                  <motion.div
                    animate={{ x: ['0%', '80%', '0%'] }}
                    transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute top-0 bottom-0 w-8 bg-gradient-to-r from-emerald-500 to-teal-400 rounded-full flex items-center justify-center text-[10px]"
                  >
                    🛵
                  </motion.div>
                </div>

                <div className="flex items-center justify-between text-[11px] text-slate-300 font-semibold">
                  <span>Darkstore #4</span>
                  <span className="text-emerald-400">ETA: 07:42 Mins</span>
                </div>
              </div>

            </motion.div>
          </div>

        </div>
      </div>

      {/* Infinite Marquee Offer Ribbon */}
      <div className="mt-10 border-y border-slate-800/80 bg-slate-950/80 py-3 overflow-hidden">
        <div className="animate-marquee whitespace-nowrap flex space-x-8 text-xs font-bold text-slate-300">
          <span className="flex items-center space-x-2 text-emerald-400">
            <Award className="w-4 h-4" />
            <span>FLAT 20% OFF FIRST ORDER WITH CODE: <strong>NEXSTART20</strong></span>
          </span>
          <span>•</span>
          <span className="text-amber-400">🌱 CERTIFIED ORGANIC FARM FRESH VEGETABLES HARVESTED AT 4 AM</span>
          <span>•</span>
          <span className="text-teal-400">⚡ 10-MINUTE EXPRESS DELIVERY GUARANTEE</span>
          <span>•</span>
          <span className="text-purple-400">🤖 AI CART OPTIMIZER SAVED CUSTOMERS ₹1.4L THIS WEEK</span>
          <span>•</span>
          <span className="flex items-center space-x-2 text-emerald-400">
            <Award className="w-4 h-4" />
            <span>FLAT 20% OFF FIRST ORDER WITH CODE: <strong>NEXSTART20</strong></span>
          </span>
        </div>
      </div>
    </section>
  );
};
