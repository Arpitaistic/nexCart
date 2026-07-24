import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, X, Award, CheckCircle2, Sparkles } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';
import { triggerConfetti } from '../../utils/confetti';

export const GamificationModal = () => {
  const { isGamificationOpen, setGamificationOpen } = useCartStore();
  const [isSpinning, setIsSpinning] = useState(false);
  const [wonPrize, setWonPrize] = useState(null);
  const [rotationAngle, setRotationAngle] = useState(0);

  if (!isGamificationOpen) return null;

  const prizes = [
    'Flat ₹100 OFF',
    'Free Delivery for 1 Month',
    '20% Cashback in Wallet',
    'Free Hydroponic Spinach Pack',
    'Flat ₹50 OFF',
    '100 Loyalty Reward Points'
  ];

  const handleSpinWheel = () => {
    if (isSpinning) return;
    setIsSpinning(true);

    const prizeIdx = Math.floor(Math.random() * prizes.length);
    const targetDegrees = 360 * 5 + prizeIdx * (360 / prizes.length);
    setRotationAngle(targetDegrees);

    setTimeout(() => {
      setIsSpinning(false);
      setWonPrize(prizes[prizeIdx]);
      triggerConfetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.5 }
      });
    }, 4000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setGamificationOpen(false)}
          className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
        />

        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl z-10 p-6 space-y-6 text-slate-100 text-center"
        >
          <button
            onClick={() => setGamificationOpen(false)}
            className="absolute top-4 right-4 p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="space-y-1">
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-black border border-amber-500/40">
              <Gift className="w-3.5 h-3.5" />
              <span>SPIN & WIN DAILY REWARDS</span>
            </div>
            <h3 className="text-xl font-black text-white font-heading">Spin the NexWheel!</h3>
            <p className="text-xs text-slate-400 font-semibold">Every spin wins guaranteed grocery discounts & wallet cash</p>
          </div>

          {/* Spin Wheel Canvas Render */}
          <div className="relative w-64 h-64 mx-auto flex items-center justify-center">
            {/* Pointer */}
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 w-0 h-0 border-l-[10px] border-l-transparent border-r-[10px] border-r-transparent border-t-[20px] border-t-amber-400 filter drop-shadow-md" />

            <motion.div
              animate={{ rotate: rotationAngle }}
              transition={{ duration: 4, ease: [0.15, 0.9, 0.3, 1] }}
              className="w-full h-full rounded-full border-4 border-amber-400 bg-slate-950 shadow-amber-glow flex items-center justify-center overflow-hidden relative"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-emerald-600 via-teal-700 to-amber-600 opacity-80" />
              <div className="text-xs font-black text-white z-10 space-y-1 p-4">
                <div>🎁 SPIN FOR PRIZE 🎁</div>
              </div>
            </motion.div>
          </div>

          {/* Won Prize Result */}
          {wonPrize && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="p-3 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 rounded-2xl text-xs font-black space-y-0.5"
            >
              <div className="text-[10px] uppercase text-emerald-400 tracking-wider">🎉 CONGRATULATIONS! YOU WON</div>
              <div className="text-sm font-black text-white">{wonPrize}</div>
            </motion.div>
          )}

          <button
            onClick={handleSpinWheel}
            disabled={isSpinning}
            className="w-full py-3.5 rounded-2xl bg-amber-400 text-slate-950 font-black text-sm shadow-amber-glow hover:scale-105 transition-all cursor-pointer disabled:opacity-50"
          >
            {isSpinning ? 'Spinning Wheel...' : '⚡ Spin Wheel Now'}
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
