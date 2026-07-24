import React from 'react';
import { motion } from 'framer-motion';
import { 
  Heart, 
  Plus, 
  Minus, 
  Star, 
  Sparkles, 
  Eye, 
  Leaf, 
  Clock, 
  ShieldCheck 
} from 'lucide-react';
import { Product } from '@nexcart/types';
import { useCartStore } from '../../store/useCartStore';

interface ProductCardProps {
  product: Product;
  onQuickView: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product, onQuickView }) => {
  const { items, addItem, updateQuantity, wishlist, toggleWishlist } = useCartStore();

  const cartItem = items.find((item) => item.product.id === product.id);
  const quantityInCart = cartItem ? cartItem.quantity : 0;
  const isWishlisted = wishlist.includes(product.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      className="group relative bg-gradient-to-b from-slate-900 via-slate-900/95 to-slate-950 rounded-3xl p-4 border border-slate-800/80 hover:border-emerald-500/60 shadow-organic-sm hover:shadow-organic-lg transition-all flex flex-col justify-between"
    >
      {/* Top Badges Bar */}
      <div className="relative">
        <div className="flex items-center justify-between z-10 gap-1">
          {/* Discount Badge */}
          {product.discountPercentage > 0 ? (
            <span className="bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-black text-[10px] uppercase px-2.5 py-0.5 rounded-full shadow-emerald-glow">
              {product.discountPercentage}% OFF
            </span>
          ) : (
            <span className="bg-slate-800 text-emerald-400 font-bold text-[10px] px-2 py-0.5 rounded-full">
              ⚡ 10 MINS
            </span>
          )}

          {/* AI Badge */}
          {product.aiBadge && (
            <span className="bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center space-x-1">
              <Sparkles className="w-3 h-3 text-amber-400" />
              <span>{product.aiBadge}</span>
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={() => toggleWishlist(product.id)}
          className={`absolute top-0 right-0 p-2 rounded-2xl border transition-all z-20 cursor-pointer ${
            isWishlisted
              ? 'bg-rose-500/20 border-rose-500/50 text-rose-400'
              : 'bg-slate-900/80 border-slate-800 text-slate-400 hover:text-rose-400 hover:border-rose-500/40'
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500' : ''}`} />
        </button>

        {/* Product Image & Hover Quick View Overlay */}
        <div className="relative w-full h-44 my-2.5 rounded-2xl overflow-hidden bg-slate-950 flex items-center justify-center group-hover:scale-102 transition-transform">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
          />

          {/* Quick View Floating Trigger */}
          <button
            onClick={() => onQuickView(product)}
            className="absolute inset-0 bg-slate-950/70 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-black space-x-1.5 cursor-pointer backdrop-blur-xs"
          >
            <Eye className="w-4 h-4 text-emerald-400" />
            <span>360° Quick View</span>
          </button>
        </div>
      </div>

      {/* Product Content Details */}
      <div className="space-y-2 mt-1">
        {/* Category & Rating */}
        <div className="flex items-center justify-between text-[11px] text-slate-400">
          <span className="truncate max-w-[120px] font-semibold text-slate-300">{product.brand}</span>
          <div className="flex items-center space-x-1 text-amber-400 font-extrabold">
            <Star className="w-3.5 h-3.5 fill-amber-400" />
            <span>{product.rating}</span>
            <span className="text-slate-500">({product.reviewsCount})</span>
          </div>
        </div>

        {/* Title */}
        <h3 
          onClick={() => onQuickView(product)}
          className="text-sm font-bold text-slate-100 line-clamp-2 hover:text-emerald-400 transition-colors cursor-pointer leading-snug"
        >
          {product.name}
        </h3>

        {/* Unit & Freshness Meter */}
        <div className="flex items-center justify-between text-xs text-slate-400 pt-0.5">
          <span className="font-semibold text-slate-300">{product.unit}</span>

          <div className="flex items-center space-x-1 text-[10px] text-emerald-400 font-bold" title="Farm Freshness Rating">
            <Leaf className="w-3 h-3" />
            <span>{product.freshnessScore}% Fresh</span>
          </div>
        </div>

        {/* Pricing & Blinkit-Style Green ADD Button */}
        <div className="pt-2.5 flex items-center justify-between border-t border-slate-800/80 gap-2">
          <div>
            <div className="flex items-baseline space-x-1.5">
              <span className="text-lg font-black text-white font-heading">
                ₹{product.price}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-xs text-slate-500 line-through">
                  ₹{product.originalPrice}
                </span>
              )}
            </div>
            <p className="text-[9px] text-slate-400">Incl. all taxes</p>
          </div>

          {/* Quantity Controls / Blinkit Style ADD Button */}
          {quantityInCart === 0 ? (
            <button
              onClick={() => addItem(product)}
              className="px-4 py-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-slate-950 font-black text-xs shadow-blinkit-btn hover:scale-105 active:scale-95 transition-all flex items-center space-x-1 cursor-pointer"
            >
              <Plus className="w-4 h-4 font-black" />
              <span>ADD</span>
            </button>
          ) : (
            <div className="flex items-center space-x-2 bg-slate-950 border border-emerald-500/60 rounded-2xl px-2 py-1 shadow-emerald-glow">
              <button
                onClick={() => updateQuantity(product.id, quantityInCart - 1)}
                className="w-6 h-6 rounded-xl bg-slate-800 text-slate-200 hover:bg-slate-700 flex items-center justify-center text-xs font-extrabold cursor-pointer"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="text-xs font-black text-emerald-400 px-1">
                {quantityInCart}
              </span>
              <button
                onClick={() => updateQuantity(product.id, quantityInCart + 1)}
                className="w-6 h-6 rounded-xl bg-emerald-500 text-slate-950 hover:bg-emerald-400 flex items-center justify-center text-xs font-extrabold cursor-pointer"
              >
                <Plus className="w-3 h-3" />
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};
