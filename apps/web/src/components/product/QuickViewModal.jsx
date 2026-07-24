import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  Star, 
  Leaf, 
  ShieldCheck, 
  Plus, 
  Minus, 
  Sparkles, 
  ShoppingBag, 
  RotateCw, 
  Info 
} from 'lucide-react';
import { Product } from '@nexcart/types';
import { useCartStore } from '../../store/useCartStore';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
}

export const QuickViewModal: React.FC<QuickViewModalProps> = ({ product, onClose }) => {
  const [rotationAngle, setRotationAngle] = useState(0);
  const { items, addItem, updateQuantity } = useCartStore();

  if (!product) return null;

  const cartItem = items.find((i) => i.product.id === product.id);
  const qty = cartItem ? cartItem.quantity : 0;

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
          className="relative w-full max-w-3xl bg-[#0d0f17] border border-slate-800 rounded-3xl overflow-hidden shadow-2xl z-10 grid grid-cols-1 md:grid-cols-2 max-h-[90vh] overflow-y-auto"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-3 right-3 p-2 rounded-2xl bg-slate-900/80 text-slate-400 hover:text-white transition-colors z-20 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left: 360 Image Viewer */}
          <div className="p-6 bg-slate-950 flex flex-col items-center justify-between border-b md:border-b-0 md:border-r border-slate-800">
            <div className="w-full flex items-center justify-between">
              <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-extrabold px-2.5 py-1 rounded-full border border-emerald-500/30">
                {product.freshnessScore}% Farm Fresh
              </span>
              <span className="text-slate-400 text-xs font-semibold">{product.unit}</span>
            </div>

            {/* 360 Rotatable Image */}
            <div className="relative w-full h-56 my-4 flex items-center justify-center">
              <motion.img
                key={rotationAngle}
                src={product.images[rotationAngle % product.images.length]}
                alt={product.name}
                className="max-h-full max-w-full object-contain filter drop-shadow-2xl transition-all"
                style={{ transform: `rotate(${rotationAngle * 10}deg)` }}
              />
            </div>

            {/* 360 Rotation Controls Slider */}
            <div className="w-full space-y-2 bg-slate-900 p-3 rounded-2xl border border-slate-800">
              <div className="flex items-center justify-between text-xs text-slate-300">
                <span className="flex items-center space-x-1">
                  <RotateCw className="w-3.5 h-3.5 text-amber-400 animate-spin" />
                  <span>360° Interactive Angle</span>
                </span>
                <span className="font-mono text-emerald-400">{rotationAngle * 30}°</span>
              </div>
              <input
                type="range"
                min="0"
                max="12"
                value={rotationAngle}
                onChange={(e) => setRotationAngle(Number(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer"
              />
            </div>
          </div>

          {/* Right: Nutrition & Product Specifications */}
          <div className="p-6 space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="text-xs text-emerald-400 font-bold uppercase tracking-wider">
                {product.brand} • {product.origin}
              </div>

              <h2 className="text-xl font-extrabold text-white font-heading">
                {product.name}
              </h2>

              {/* Price & Rating */}
              <div className="flex items-center space-x-3">
                <span className="text-2xl font-black text-white">₹{product.price}</span>
                {product.originalPrice > product.price && (
                  <span className="text-sm text-slate-500 line-through">₹{product.originalPrice}</span>
                )}
                <div className="flex items-center space-x-1 bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-lg text-xs font-bold">
                  <Star className="w-3.5 h-3.5 fill-amber-400" />
                  <span>{product.rating}</span>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                {product.description}
              </p>

              {/* Nutrition Facts Table */}
              <div className="bg-slate-900 p-3 rounded-2xl border border-slate-800 space-y-2">
                <h4 className="text-xs font-bold text-slate-200 flex items-center space-x-1">
                  <Info className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Nutrition Facts (Per 100g)</span>
                </h4>

                <div className="grid grid-cols-4 gap-2 text-center text-[11px]">
                  <div className="bg-slate-950 p-1.5 rounded-xl">
                    <div className="text-slate-400">Calories</div>
                    <div className="font-bold text-emerald-400">{product.nutrition.calories} kcal</div>
                  </div>
                  <div className="bg-slate-950 p-1.5 rounded-xl">
                    <div className="text-slate-400">Protein</div>
                    <div className="font-bold text-teal-400">{product.nutrition.protein}g</div>
                  </div>
                  <div className="bg-slate-950 p-1.5 rounded-xl">
                    <div className="text-slate-400">Carbs</div>
                    <div className="font-bold text-amber-400">{product.nutrition.carbs}g</div>
                  </div>
                  <div className="bg-slate-950 p-1.5 rounded-xl">
                    <div className="text-slate-400">Fats</div>
                    <div className="font-bold text-purple-400">{product.nutrition.fats}g</div>
                  </div>
                </div>
              </div>

              {/* Carbon Footprint & Storage Guide */}
              <div className="text-[11px] text-slate-400 space-y-1">
                <div>🌱 <strong>Carbon Footprint:</strong> {product.carbonFootprint} kg CO₂ eq (Low Impact)</div>
                <div>❄️ <strong>Storage:</strong> {product.storageGuide || 'Refrigerate after opening'}</div>
              </div>
            </div>

            {/* Bottom Add to Cart CTA */}
            <div className="pt-4 border-t border-slate-800">
              {qty === 0 ? (
                <button
                  onClick={() => addItem(product)}
                  className="w-full py-3 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 text-slate-950 font-black text-sm shadow-emerald-glow hover:scale-102 transition-all flex items-center justify-center space-x-2 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Cart (₹{product.price})</span>
                </button>
              ) : (
                <div className="flex items-center justify-between bg-slate-900 border border-emerald-500/50 rounded-2xl p-2">
                  <span className="text-xs text-emerald-400 font-bold px-2">In Your Smart Cart</span>
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => updateQuantity(product.id, qty - 1)}
                      className="w-8 h-8 rounded-xl bg-slate-800 text-slate-200 hover:bg-slate-700 flex items-center justify-center text-sm font-bold cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="text-sm font-extrabold text-white">{qty}</span>
                    <button
                      onClick={() => updateQuantity(product.id, qty + 1)}
                      className="w-8 h-8 rounded-xl bg-emerald-500 text-slate-950 hover:bg-emerald-400 flex items-center justify-center text-sm font-bold cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
