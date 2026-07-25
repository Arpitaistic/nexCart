'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Plus, Minus, ArrowRight, CheckCircle2 } from 'lucide-react';
import { useCartStore } from '@/store/cartStore';
import { useUIStore } from '@/store/uiStore';
import { Button } from '@/components/ui/Button';
import confetti from 'canvas-confetti';

const FREE_DELIVERY_THRESHOLD = 500;

export function CartDrawer() {
  const { isCartDrawerOpen, setCartDrawerOpen } = useUIStore();
  const { items, subtotal, updateQuantity, removeItem, clearCart } = useCartStore();
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Hydration fix
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  const progress = Math.min((subtotal / FREE_DELIVERY_THRESHOLD) * 100, 100);
  const amountToFreeDelivery = FREE_DELIVERY_THRESHOLD - subtotal;

  const handleCheckout = () => {
    setIsCheckingOut(true);
    // Simulate API call
    setTimeout(() => {
      setIsCheckingOut(false);
      setIsSuccess(true);
      confetti({
        particleCount: 150,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#0B3D2E', '#FF5A3C', '#1E7A4C', '#F4F3EF']
      });
      setTimeout(() => {
        clearCart();
        setIsSuccess(false);
        setCartDrawerOpen(false);
      }, 3000);
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isCartDrawerOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartDrawerOpen(false)}
            className="fixed inset-0 bg-nc-neutral-900/50 backdrop-blur-sm z-[400]"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-y-0 right-0 w-full max-w-md bg-white shadow-nc-shadow-5 z-[500] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-nc-neutral-200">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-nc-ink-green" />
                <h2 className="font-display font-bold text-lg text-nc-ink-green">Your Cart</h2>
              </div>
              <button
                onClick={() => setCartDrawerOpen(false)}
                className="p-2 hover:bg-nc-neutral-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-nc-neutral-500" />
              </button>
            </div>

            {isSuccess ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", bounce: 0.5 }}
                >
                  <CheckCircle2 className="w-20 h-20 text-nc-success mb-4" />
                </motion.div>
                <h3 className="text-2xl font-display font-bold text-nc-ink-green mb-2">Order Placed!</h3>
                <p className="text-nc-neutral-500">Your groceries will be delivered in ~10 minutes.</p>
              </div>
            ) : items.length === 0 ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-nc-neutral-500">
                <ShoppingBag className="w-16 h-16 mb-4 opacity-20" />
                <p className="text-lg font-medium text-nc-neutral-700">Your cart is empty</p>
                <p className="text-sm mt-1">Add items to start building your order</p>
                <Button 
                  className="mt-6" 
                  onClick={() => setCartDrawerOpen(false)}
                >
                  Browse Products
                </Button>
              </div>
            ) : (
              <>
                {/* Gamification Bar */}
                <div className="p-4 bg-nc-neutral-50 border-b border-nc-neutral-200">
                  <div className="flex justify-between text-sm font-medium mb-2">
                    <span className="text-nc-neutral-700">Free Delivery</span>
                    <span className="text-nc-ink-green">
                      {progress >= 100 ? 'Unlocked!' : `₹${amountToFreeDelivery} away`}
                    </span>
                  </div>
                  <div className="h-2 w-full bg-nc-neutral-200 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      className={`h-full ${progress >= 100 ? 'bg-nc-success' : 'bg-nc-signal-coral'}`}
                    />
                  </div>
                </div>

                {/* Items List */}
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  <AnimatePresence>
                    {items.map((item) => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95, height: 0, marginTop: 0 }}
                        className="flex gap-4 p-3 bg-white border border-nc-neutral-200 rounded-lg"
                      >
                        <div className="w-16 h-16 bg-nc-neutral-50 rounded-md flex items-center justify-center overflow-hidden shrink-0">
                          {item.image ? (
                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                          ) : (
                            <ShoppingBag className="w-6 h-6 text-nc-neutral-300" />
                          )}
                        </div>
                        <div className="flex-1 flex flex-col justify-between min-w-0">
                          <div>
                            <h4 className="font-medium text-sm text-nc-neutral-900 truncate">{item.name}</h4>
                            <div className="text-xs text-nc-neutral-500">{item.pack_size}</div>
                          </div>
                          <div className="flex items-center justify-between mt-2">
                            <div className="font-bold text-sm">₹{item.price}</div>
                            <div className="flex items-center gap-3 bg-nc-neutral-50 border border-nc-neutral-200 rounded-md px-2 py-1">
                              <button 
                                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                className="text-nc-neutral-500 hover:text-nc-ink-green transition-colors"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="font-semibold text-sm w-4 text-center">{item.quantity}</span>
                              <button 
                                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                className="text-nc-neutral-500 hover:text-nc-ink-green transition-colors"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                {/* Footer / Checkout */}
                <div className="p-4 bg-white border-t border-nc-neutral-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between text-sm text-nc-neutral-600">
                      <span>Subtotal</span>
                      <span>₹{subtotal}</span>
                    </div>
                    <div className="flex justify-between text-sm text-nc-neutral-600">
                      <span>Delivery Fee</span>
                      <span>{progress >= 100 ? <span className="text-nc-success">Free</span> : '₹49'}</span>
                    </div>
                    <div className="flex justify-between font-bold text-lg pt-2 border-t border-nc-neutral-100">
                      <span>Total</span>
                      <span>₹{progress >= 100 ? subtotal : subtotal + 49}</span>
                    </div>
                  </div>
                  <Button 
                    className="w-full py-6 text-lg" 
                    onClick={handleCheckout}
                    isLoading={isCheckingOut}
                  >
                    {!isCheckingOut && (
                      <>
                        Checkout <ArrowRight className="w-5 h-5 ml-2" />
                      </>
                    )}
                  </Button>
                </div>
              </>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
