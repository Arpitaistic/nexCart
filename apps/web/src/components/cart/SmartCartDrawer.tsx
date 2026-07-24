import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Sparkles, 
  Trash2, 
  Plus, 
  Minus, 
  ArrowRight, 
  CheckCircle2, 
  Leaf, 
  ShieldAlert, 
  TrendingDown, 
  Zap, 
  Gift 
} from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';
import { triggerConfetti } from '../../utils/confetti';

interface SmartCartDrawerProps {
  onProceedToCheckout: () => void;
}

export const SmartCartDrawer: React.FC<SmartCartDrawerProps> = ({ onProceedToCheckout }) => {
  const { 
    items, 
    isCartOpen, 
    setCartOpen, 
    removeItem, 
    updateQuantity, 
    clearCart,
    isOptimizing,
    optimizationResult,
    runSmartOptimization,
    applySwap
  } = useCartStore();

  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const deliveryFee = subtotal > 499 || subtotal === 0 ? 0 : 35;
  const couponDiscount = appliedCoupon === 'NEXAI15' ? Math.round(subtotal * 0.15) : 0;
  const finalTotal = Math.max(0, subtotal - couponDiscount + deliveryFee);

  const handleRunOptimizer = () => {
    runSmartOptimization();
    triggerConfetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.6 }
    });
  };

  const handleApplyCouponCode = (code: string) => {
    setAppliedCoupon(code);
    triggerConfetti({
      particleCount: 70,
      spread: 80,
      origin: { y: 0.7 }
    });
  };

  if (!isCartOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setCartOpen(false)}
          className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
        />

        <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="w-screen max-w-md bg-[#0d0f17] border-l border-slate-800 text-slate-100 flex flex-col shadow-2xl relative z-10"
          >
            {/* Drawer Header */}
            <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900/60">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="text-base font-bold font-heading">Smart Cart</h2>
                  <p className="text-[10px] text-slate-400">10-Minute Express Delivery</p>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                {items.length > 0 && (
                  <button
                    onClick={clearCart}
                    className="text-xs text-slate-400 hover:text-rose-400 flex items-center space-x-1 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Clear</span>
                  </button>
                )}
                <button
                  onClick={() => setCartOpen(false)}
                  className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Free Delivery Threshold Meter */}
            <div className="bg-slate-900/90 px-4 py-2.5 border-b border-slate-800/60 text-xs">
              {subtotal >= 500 ? (
                <div className="text-emerald-400 font-bold flex items-center space-x-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>🎉 UNLOCKED FREE 10-MINUTE EXPRESS DELIVERY!</span>
                </div>
              ) : (
                <div className="space-y-1">
                  <div className="flex justify-between text-slate-300">
                    <span>Add ₹{500 - subtotal} more for Free Delivery</span>
                    <span>₹{subtotal}/₹500</span>
                  </div>
                  <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                    <div 
                      className="bg-gradient-to-r from-emerald-500 to-teal-400 h-full transition-all duration-300"
                      style={{ width: `${Math.min(100, (subtotal / 500) * 100)}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Signature Feature Banner: 1-Click AI Cart Optimizer */}
            <div className="p-4 bg-gradient-to-r from-amber-950/40 via-orange-950/20 to-amber-950/40 border-b border-amber-500/30">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-1.5 text-amber-300 font-bold text-xs">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>AI Smart Cart Optimization Engine</span>
                </div>
                {optimizationResult && (
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-300 font-bold px-2 py-0.5 rounded-full border border-emerald-500/30">
                    Score: {optimizationResult.savingsScore}/100
                  </span>
                )}
              </div>

              <button
                onClick={handleRunOptimizer}
                disabled={isOptimizing || items.length === 0}
                className="w-full py-2.5 px-4 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-slate-950 font-black text-xs shadow-amber-glow hover:scale-102 transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
              >
                <Sparkles className="w-4 h-4" />
                <span>
                  {isOptimizing ? 'Analyzing Cart Swaps...' : '⚡ 1-Click AI Optimize Cart'}
                </span>
              </button>

              {/* Optimization Results Panel */}
              {optimizationResult && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  className="mt-3 bg-slate-900/90 rounded-2xl p-3 border border-amber-500/30 text-xs space-y-2"
                >
                  <div className="grid grid-cols-3 gap-2 text-center border-b border-slate-800 pb-2">
                    <div>
                      <div className="text-[10px] text-slate-400">Savings</div>
                      <div className="text-emerald-400 font-black">₹{optimizationResult.totalSavings}</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400">Health</div>
                      <div className="text-teal-400 font-black">{optimizationResult.nutritionScore}%</div>
                    </div>
                    <div>
                      <div className="text-[10px] text-slate-400">Eco Score</div>
                      <div className="text-amber-400 font-black">{optimizationResult.carbonScore}%</div>
                    </div>
                  </div>

                  {/* Swaps */}
                  {optimizationResult.suggestedSwaps.map((swap, idx) => (
                    <div key={idx} className="flex items-center justify-between bg-slate-950 p-2 rounded-xl text-[11px]">
                      <div>
                        <div className="font-bold text-slate-200">{swap.reason}</div>
                        <div className="text-emerald-400 font-semibold">Save ₹{swap.savings}</div>
                      </div>
                      <button
                        onClick={() => applySwap(swap.from.id, swap.to)}
                        className="px-2 py-1 bg-emerald-500 text-slate-950 font-extrabold text-[10px] rounded-lg hover:bg-emerald-400 cursor-pointer"
                      >
                        Swap
                      </button>
                    </div>
                  ))}

                  {/* Coupon tip */}
                  {optimizationResult.unlockedCoupons.length > 0 && (
                    <div className="flex items-center justify-between text-amber-300 font-bold bg-amber-500/10 p-2 rounded-xl">
                      <span>🎟️ Auto-Apply Coupon {optimizationResult.unlockedCoupons[0].code}</span>
                      <button
                        onClick={() => handleApplyCouponCode(optimizationResult.unlockedCoupons[0].code)}
                        className="px-2 py-1 bg-amber-500 text-slate-950 text-[10px] rounded-lg cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                  )}
                </motion.div>
              )}
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {items.length === 0 ? (
                <div className="text-center py-12 space-y-3">
                  <div className="w-16 h-16 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center mx-auto text-slate-500 text-2xl">
                    🛒
                  </div>
                  <h3 className="text-sm font-bold text-slate-300">Your Smart Cart is Empty</h3>
                  <p className="text-xs text-slate-500">Add fresh organic produce or ask NexBot AI for recipe bundles!</p>
                </div>
              ) : (
                items.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex items-center space-x-3 bg-slate-900/80 p-3 rounded-2xl border border-slate-800 hover:border-slate-700 transition-all"
                  >
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-14 h-14 object-cover rounded-xl bg-slate-950"
                    />

                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-slate-100 truncate">
                        {item.product.name}
                      </h4>
                      <div className="text-[10px] text-slate-400">{item.product.unit}</div>
                      <div className="text-xs font-black text-emerald-400 mt-1">
                        ₹{item.product.price * item.quantity}
                      </div>
                    </div>

                    {/* Quantity Selector */}
                    <div className="flex items-center space-x-1.5 bg-slate-950 border border-slate-800 rounded-xl px-2 py-1">
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        className="w-5 h-5 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 flex items-center justify-center text-xs font-bold cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-bold text-slate-100 px-1">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        className="w-5 h-5 rounded-lg bg-emerald-500 text-slate-950 hover:bg-emerald-400 flex items-center justify-center text-xs font-bold cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Pricing & Checkout */}
            {items.length > 0 && (
              <div className="p-4 border-t border-slate-800 bg-slate-900/90 space-y-3">
                <div className="space-y-1.5 text-xs text-slate-300">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="font-semibold">₹{subtotal}</span>
                  </div>
                  {appliedCoupon && (
                    <div className="flex justify-between text-emerald-400 font-bold">
                      <span>Discount (NEXAI15)</span>
                      <span>-₹{couponDiscount}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span>Express Delivery Fee</span>
                    <span className="font-semibold">
                      {deliveryFee === 0 ? <span className="text-emerald-400">FREE</span> : `₹${deliveryFee}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-extrabold text-white pt-2 border-t border-slate-800">
                    <span>Total Amount</span>
                    <span className="text-emerald-400">₹{finalTotal}</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setCartOpen(false);
                    onProceedToCheckout();
                  }}
                  className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 text-slate-950 font-black text-sm shadow-emerald-glow hover:scale-102 transition-all flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <span>Proceed to Pay ₹{finalTotal}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </AnimatePresence>
  );
};
