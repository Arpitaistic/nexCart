import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, Leaf, ShoppingBag, Plus, Minus, CheckCircle2, RotateCw } from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';

export const QuickViewModal = ({ product, onClose }) => {
  const { items, addItem, updateQuantity } = useCartStore();
  const [rotationAngle, setRotationAngle] = useState(0);

  if (!product) return null;

  const cartItem = items.find((item) => item.product.id === product.id);
  const quantityInCart = cartItem ? cartItem.quantity : 0;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
        />

        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl z-10 p-6 grid grid-cols-1 md:grid-cols-2 gap-6 text-slate-100"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer z-20"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Interactive 360 Rotation Viewer */}
          <div className="space-y-3 flex flex-col justify-between">
            <div className="relative w-full h-64 rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 flex items-center justify-center shadow-inner group">
              <motion.img
                src={product.images[0]}
                alt={product.name}
                style={{ transform: `rotateY(${rotationAngle}deg)` }}
                className="w-full h-full object-cover transition-transform duration-200"
              />

              <div className="absolute bottom-3 left-3 bg-slate-950/80 backdrop-blur-xs px-3 py-1 rounded-full border border-slate-800 text-[10px] text-amber-300 font-bold flex items-center space-x-1">
                <RotateCw className="w-3 h-3 animate-spin" />
                <span>360° Interactive View</span>
              </div>
            </div>

            {/* Rotation Slider */}
            <div className="space-y-1">
              <div className="flex justify-between text-[11px] text-slate-400 font-bold">
                <span>Drag to Rotate Product</span>
                <span className="font-mono">{rotationAngle}°</span>
              </div>
              <input
                type="range"
                min="0"
                max="360"
                value={rotationAngle}
                onChange={(e) => setRotationAngle(Number(e.target.value))}
                className="w-full accent-[#00e676] cursor-pointer"
              />
            </div>
          </div>

          {/* Product Info & Nutrition Panel */}
          <div className="space-y-4 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center space-x-2 text-xs text-amber-400 font-black">
                <Star className="w-4 h-4 fill-amber-400" />
                <span>{product.rating}</span>
                <span className="text-slate-400">({product.reviewsCount} reviews)</span>
              </div>

              <h2 className="text-xl font-black text-white font-heading leading-tight">
                {product.name}
              </h2>

              <p className="text-xs text-slate-400 font-medium leading-relaxed">
                {product.description}
              </p>

              {/* Nutrition Card */}
              {product.nutrition && (
                <div className="bg-slate-950 p-3 rounded-2xl border border-slate-800 text-xs space-y-1.5">
                  <div className="font-black text-emerald-400 uppercase text-[10px] tracking-wider">Nutrition Breakdown</div>
                  <div className="grid grid-cols-3 gap-2 text-center text-[11px] font-bold">
                    <div className="bg-slate-900 p-1.5 rounded-xl border border-slate-800">
                      <div className="text-slate-500 text-[9px]">Calories</div>
                      <div className="text-white">{product.nutrition.calories} kcal</div>
                    </div>
                    <div className="bg-slate-900 p-1.5 rounded-xl border border-slate-800">
                      <div className="text-slate-500 text-[9px]">Protein</div>
                      <div className="text-white">{product.nutrition.protein}g</div>
                    </div>
                    <div className="bg-slate-900 p-1.5 rounded-xl border border-slate-800">
                      <div className="text-slate-500 text-[9px]">Carbs</div>
                      <div className="text-white">{product.nutrition.carbs}g</div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Price & Add Action */}
            <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
              <div>
                <div className="text-2xl font-black text-white font-heading">₹{product.price}</div>
                <div className="text-[10px] text-slate-500 font-bold">{product.unit}</div>
              </div>

              {quantityInCart === 0 ? (
                <button
                  onClick={() => addItem(product)}
                  className="px-6 py-3 rounded-2xl bg-[#00e676] text-slate-950 font-black text-xs shadow-emerald-glow hover:scale-105 transition-all flex items-center space-x-1 cursor-pointer"
                >
                  <Plus className="w-4 h-4 font-black" />
                  <span>ADD TO CART</span>
                </button>
              ) : (
                <div className="flex items-center space-x-2 bg-slate-950 border border-slate-700 rounded-2xl px-3 py-1.5">
                  <button
                    onClick={() => updateQuantity(product.id, quantityInCart - 1)}
                    className="w-6 h-6 rounded-xl bg-slate-800 text-white hover:bg-slate-700 flex items-center justify-center text-xs font-black cursor-pointer"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <span className="text-xs font-black text-[#00e676] px-2">{quantityInCart}</span>
                  <button
                    onClick={() => updateQuantity(product.id, quantityInCart + 1)}
                    className="w-6 h-6 rounded-xl bg-[#00e676] text-slate-950 hover:bg-teal-400 flex items-center justify-center text-xs font-black cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
