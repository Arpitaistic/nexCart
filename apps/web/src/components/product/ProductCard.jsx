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
  Clock 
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
      className="group relative bg-white rounded-3xl p-4 border border-slate-200/90 hover:border-[#0f4c3a]/50 shadow-editorial-card hover:shadow-editorial-hover transition-all flex flex-col justify-between"
    >
      {/* Top Badges Bar */}
      <div className="relative">
        <div className="flex items-center justify-between z-10 gap-1">
          {/* Discount Badge */}
          {product.discountPercentage > 0 ? (
            <span className="bg-gradient-to-r from-[#0f4c3a] to-[#059669] text-white font-black text-[10px] uppercase px-2.5 py-0.5 rounded-full shadow-sm">
              {product.discountPercentage}% OFF
            </span>
          ) : (
            <span className="bg-emerald-100 text-[#0f4c3a] font-extrabold text-[10px] px-2 py-0.5 rounded-full">
              ⚡ 10 MINS
            </span>
          )}

          {/* AI Badge */}
          {product.aiBadge && (
            <span className="bg-amber-100 text-amber-900 border border-amber-300 text-[10px] font-black px-2 py-0.5 rounded-full flex items-center space-x-1">
              <Sparkles className="w-3 h-3 text-amber-600 fill-amber-600" />
              <span>{product.aiBadge}</span>
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={() => toggleWishlist(product.id)}
          className={`absolute top-0 right-0 p-2 rounded-2xl border transition-all z-20 cursor-pointer ${
            isWishlisted
              ? 'bg-rose-50 border-rose-300 text-rose-600'
              : 'bg-slate-50 border-slate-200 text-slate-400 hover:text-rose-500 hover:border-rose-300'
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500' : ''}`} />
        </button>

        {/* Product Image & Hover Quick View Overlay */}
        <div className="relative w-full h-44 my-2.5 rounded-2xl overflow-hidden bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:scale-102 transition-transform">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
          />

          {/* Quick View Floating Trigger */}
          <button
            onClick={() => onQuickView(product)}
            className="absolute inset-0 bg-[#0f4c3a]/80 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-xs font-black space-x-1.5 cursor-pointer backdrop-blur-xs"
          >
            <Eye className="w-4 h-4 text-amber-300" />
            <span>360° Quick View</span>
          </button>
        </div>
      </div>

      {/* Product Content Details */}
      <div className="space-y-2 mt-1">
        {/* Category & Rating */}
        <div className="flex items-center justify-between text-[11px] text-slate-500">
          <span className="truncate max-w-[120px] font-bold text-slate-700">{product.brand}</span>
          <div className="flex items-center space-x-1 text-amber-600 font-black">
            <Star className="w-3.5 h-3.5 fill-amber-500" />
            <span>{product.rating}</span>
            <span className="text-slate-400 font-medium">({product.reviewsCount})</span>
          </div>
        </div>

        {/* Title */}
        <h3 
          onClick={() => onQuickView(product)}
          className="text-sm font-black text-slate-900 line-clamp-2 hover:text-[#0f4c3a] transition-colors cursor-pointer leading-snug"
        >
          {product.name}
        </h3>

        {/* Unit & Freshness Meter */}
        <div className="flex items-center justify-between text-xs text-slate-500 pt-0.5">
          <span className="font-bold text-slate-700">{product.unit}</span>

          <div className="flex items-center space-x-1 text-[10px] text-[#0f4c3a] font-black" title="Farm Freshness Rating">
            <Leaf className="w-3 h-3 text-[#0f4c3a]" />
            <span>{product.freshnessScore}% Fresh</span>
          </div>
        </div>

        {/* Pricing & Deep Forest Green ADD Button */}
        <div className="pt-2.5 flex items-center justify-between border-t border-slate-100 gap-2">
          <div>
            <div className="flex items-baseline space-x-1.5">
              <span className="text-lg font-black text-slate-900 font-heading">
                ₹{product.price}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-xs text-slate-400 line-through font-medium">
                  ₹{product.originalPrice}
                </span>
              )}
            </div>
            <p className="text-[9px] text-slate-400 font-medium">Incl. all taxes</p>
          </div>

          {/* Quantity Controls / Deep Forest Green ADD Button */}
          {quantityInCart === 0 ? (
            <button
              onClick={() => addItem(product)}
              className="px-4 py-2 rounded-2xl bg-[#0f4c3a] text-white font-black text-xs shadow-forest-btn hover:bg-[#0b3c2d] hover:scale-105 active:scale-95 transition-all flex items-center space-x-1 cursor-pointer"
            >
              <Plus className="w-4 h-4 font-black" />
              <span>ADD</span>
            </button>
          ) : (
            <div className="flex items-center space-x-2 bg-slate-100 border border-[#0f4c3a]/40 rounded-2xl px-2 py-1 shadow-sm">
              <button
                onClick={() => updateQuantity(product.id, quantityInCart - 1)}
                className="w-6 h-6 rounded-xl bg-white text-slate-800 hover:bg-slate-200 flex items-center justify-center text-xs font-black cursor-pointer shadow-xs"
              >
                <Minus className="w-3 h-3" />
              </button>
              <span className="text-xs font-black text-[#0f4c3a] px-1">
                {quantityInCart}
              </span>
              <button
                onClick={() => updateQuantity(product.id, quantityInCart + 1)}
                className="w-6 h-6 rounded-xl bg-[#0f4c3a] text-white hover:bg-[#0b3c2d] flex items-center justify-center text-xs font-black cursor-pointer shadow-xs"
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
