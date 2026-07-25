'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus, ShoppingCart } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { TiltCard } from '@/components/ui/TiltCard';
import { useCartStore } from '@/store/cartStore';

export function ProductCard({ product }) {
  const [isHovered, setIsHovered] = useState(false);
  const addItem = useCartStore((state) => state.addItem);
  const cartItems = useCartStore((state) => state.items);
  const updateQuantity = useCartStore((state) => state.updateQuantity);
  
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
    <TiltCard tiltMaxAngleX={8} tiltMaxAngleY={8} className="h-full">
      <motion.div
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        className="h-full"
      >
        <Card className="h-full flex flex-col relative overflow-hidden group shadow-sm hover:shadow-xl transition-shadow duration-300 border-nc-neutral-200">
          {/* Discount Badge */}
          {product.mrp > product.price && (
            <div className="absolute top-2 left-2 z-10" style={{ transform: "translateZ(30px)" }}>
              <Badge variant="danger" className="shadow-lg">
                {Math.round(((product.mrp - product.price) / product.mrp) * 100)}% OFF
              </Badge>
            </div>
          )}

          <CardContent className="p-4 flex-1 flex flex-col">
            {/* Image Placeholder */}
            <div 
              className="w-full aspect-square bg-nc-neutral-50 rounded-md mb-4 relative overflow-hidden flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
              style={{ transform: "translateZ(20px)" }}
            >
              {product.image ? (
                <img src={product.image} alt={product.name} className="object-cover w-full h-full" />
              ) : (
                <span className="text-nc-neutral-300 font-display text-4xl">NexCart</span>
              )}
              
              <AnimatePresence>
                {isHovered && quantityInCart === 0 && (
                  <motion.button
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    onClick={handleAdd}
                    className="absolute bottom-2 left-2 right-2 bg-nc-ink-green text-white py-2 rounded-sm font-semibold flex items-center justify-center gap-2 shadow-nc-shadow-2"
                  >
                    <ShoppingCart className="w-4 h-4" /> Quick Add
                  </motion.button>
                )}
              </AnimatePresence>
            </div>

            <div className="text-xs text-nc-neutral-500 mb-1" style={{ transform: "translateZ(10px)" }}>{product.pack_size}</div>
            <h3 className="font-semibold text-nc-neutral-900 leading-tight mb-2 line-clamp-2 flex-1" style={{ transform: "translateZ(25px)" }}>
              {product.name}
            </h3>

            <div className="flex items-center justify-between mt-auto pt-2" style={{ transform: "translateZ(15px)" }}>
              <div>
                <div className="font-bold text-lg">₹{product.price}</div>
                {product.mrp > product.price && (
                  <div className="text-xs text-nc-neutral-400 line-through">₹{product.mrp}</div>
                )}
              </div>

              {/* Quantity Controls */}
              {quantityInCart > 0 ? (
                <div className="flex items-center gap-3 bg-nc-ink-green text-white rounded-md px-2 py-1 shadow-sm">
                  <button onClick={handleRemove} className="p-1 hover:bg-white/20 rounded-full transition-colors">
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-bold w-4 text-center">{quantityInCart}</span>
                  <button onClick={handleAdd} className="p-1 hover:bg-white/20 rounded-full transition-colors">
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <button 
                  onClick={handleAdd}
                  className="w-8 h-8 rounded-full border border-nc-ink-green text-nc-ink-green flex items-center justify-center hover:bg-nc-ink-green hover:text-white transition-colors"
                >
                  <Plus className="w-5 h-5" />
                </button>
              )}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </TiltCard>
  );
}
