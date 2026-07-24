import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Gift, X, Sparkles, Trophy, Flame, CheckCircle2 } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';
import { triggerConfetti } from '../../utils/confetti';

export const GamificationModal: React.FC = () => {
  const { isGamificationOpen, setGamificationOpen } = useCartStore();
  const [spinning, setSpinning] = useState(false);
  const [wonPrize, setWonPrize] = useState<string | null>(null);

  if (!isGamificationOpen) return null;

  const handleSpinWheel = () => {
    if (spinning) return;
    setSpinning(true);
    setWonPrize(null);

    setTimeout(() => {
      setSpinning(false);
      const prizes = [
        '🎟️ FLAT ₹150 OFF (Code: NEXAI150)',
        '🥦 FREE Organic Hydroponic Spinach',
        '⚡ FREE 10-Minute Express Delivery for 1 Month',
        '⭐ 500 NexVIP Reward Points'
      ];
      const selected = prizes[Math.floor(Math.random() * prizes.length)];
      setWonPrize(selected);
      triggerConfetti({
        particleCount: 100,
        spread: 90,
        origin: { y: 0.5 }
      });
    }, 2000);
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
          className="absolute inset-0 bg-slate-950/85 backdrop-blur-md"
        />

        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="relative w-full max-w-md bg-[#0d0f17] border border-amber-500/40 rounded-3xl p-6 shadow-2xl z-10 text-center space-y-5"
        >
          <button
            onClick={() => setGamificationOpen(false)}
            className="absolute top-4 right-4 p-1.5 rounded-xl bg-slate-900 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="w-14 h-14 rounded-3xl bg-gradient-to-tr from-amber-500 to-orange-400 text-slate-950 flex items-center justify-center mx-auto shadow-amber-glow">
            <Gift className="w-7 h-7 font-black" />
          </div>

          <div>
            <h3 className="text-xl font-black text-white font-heading">
              NexCart Spin & Win Rewards
            </h3>
            <p className="text-xs text-amber-200/80 mt-1">
              Spin the daily AI wheel to win instant grocery discounts & free express delivery!
            </p>
          </div>

          {/* Wheel Graphic */}
          <div className="relative w-48 h-48 mx-auto flex items-center justify-center">
            <motion.div
              animate={{ rotate: spinning ? 1440 : 0 }}
              transition={{ duration: 2, ease: 'easeOut' }}
              className="w-full h-full rounded-full border-4 border-amber-400 bg-gradient-to-tr from-emerald-600 via-amber-500 to-teal-500 flex items-center justify-center shadow-lg overflow-hidden"
            >
              <div className="text-center font-black text-slate-950 text-xs px-4">
                {spinning ? 'SPINNING...' : '🎯 TAP SPIN'}
              </div>
            </motion.div>
          </div>

          {wonPrize && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-emerald-950/90 border border-emerald-500/50 p-3 rounded-2xl text-emerald-200 text-xs font-bold space-y-1 shadow-emerald-glow"
            >
              <div className="text-amber-300">🎉 CONGRATULATIONS!</div>
              <div>{wonPrize}</div>
            </motion.div>
          )}

          <button
            onClick={handleSpinWheel}
            disabled={spinning}
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-slate-950 font-black text-sm shadow-amber-glow hover:scale-102 transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4" />
            <span>{spinning ? 'Spinning Wheel...' : 'Spin Daily Rewards Wheel'}</span>
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
