'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingCart, Plus, Minus } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { useCartStore } from '@/store/cartStore';

export function QuickViewModal({ product, isOpen, onClose }) {
  const addItem = useCartStore((state) => state.addItem);
  const cartItems = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  
  if (!product) return null;

  const cartItem = cartItems.find((item) => item.id === product.id);
  const quantityInCart = cartItem ? cartItem.quantity : 0;

  const handleAdd = () => {
    if (quantityInCart === 0) {
      addItem(product, 1);
    } else {
      updateQuantity(product.id, quantityInCart + 1);
    }
  };

  const handleRemove = () => {
    if (quantityInCart > 0) {
      updateQuantity(product.id, quantityInCart - 1);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-modal flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-nc-neutral-900/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative bg-white rounded-xl shadow-nc-shadow-4 w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col md:flex-row z-10"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 bg-white/80 hover:bg-nc-neutral-100 rounded-full z-20 transition-colors"
            >
              <X className="w-5 h-5 text-nc-neutral-700" />
            </button>

            {/* Product Image */}
            <div className="w-full md:w-1/2 bg-nc-neutral-50 flex items-center justify-center relative min-h-[300px]">
              {product.mrp > product.price && (
                <div className="absolute top-4 left-4 z-10">
                  <Badge variant="danger">
                    {Math.round(((product.mrp - product.price) / product.mrp) * 100)}% OFF
                  </Badge>
                </div>
              )}
              {product.image ? (
                <img src={product.image} alt={product.name} className="object-cover w-full h-full absolute inset-0" />
              ) : (
                <span className="text-nc-neutral-300 font-display text-5xl">NexCart</span>
              )}
            </div>

            {/* Product Details */}
            <div className="w-full md:w-1/2 p-8 overflow-y-auto flex flex-col">
              <div className="mb-2">
                <span className="text-sm font-semibold text-nc-ink-green uppercase tracking-wider">{product.brand || 'NexCart Fresh'}</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-display font-bold text-nc-neutral-900 mb-4 leading-tight">
                {product.name}
              </h2>
              <div className="text-nc-neutral-500 mb-6">
                {product.description || 'Premium quality product sourced directly from verified sellers and farms. Guaranteed freshness.'}
              </div>

              <div className="flex items-center gap-4 mb-8">
                <div className="text-3xl font-bold text-nc-neutral-900">₹{product.price}</div>
                {product.mrp > product.price && (
                  <div className="text-lg text-nc-neutral-400 line-through">₹{product.mrp}</div>
                )}
                <div className="ml-auto text-sm bg-nc-neutral-100 px-3 py-1 rounded-md text-nc-neutral-600 font-medium">
                  {product.pack_size}
                </div>
              </div>

              <div className="mt-auto pt-6 border-t border-nc-neutral-200">
                {quantityInCart > 0 ? (
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 bg-nc-neutral-100 rounded-lg p-2 w-1/2">
                      <button onClick={handleRemove} className="p-2 hover:bg-white rounded-md transition-colors text-nc-neutral-600 shadow-sm">
                        <Minus className="w-5 h-5" />
                      </button>
                      <span className="font-bold text-lg flex-1 text-center">{quantityInCart}</span>
                      <button onClick={handleAdd} className="p-2 hover:bg-white rounded-md transition-colors text-nc-neutral-600 shadow-sm">
                        <Plus className="w-5 h-5" />
                      </button>
                    </div>
                    <Button variant="ghost" className="text-nc-neutral-500 hover:text-nc-ink-green" onClick={() => window.location.href='/cart'}>
                      View Cart
                    </Button>
                  </div>
                ) : (
                  <Button size="lg" className="w-full text-lg gap-2" onClick={handleAdd}>
                    <ShoppingCart className="w-5 h-5" /> Add to Cart
                  </Button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
