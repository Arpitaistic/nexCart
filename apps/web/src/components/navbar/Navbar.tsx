import React, { useState } from 'react';
import { 
  Search, 
  ShoppingBag, 
  Heart, 
  MapPin, 
  Zap, 
  Mic, 
  Camera, 
  Sparkles, 
  User, 
  ChevronDown,
  Gift,
  Flame
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '../../store/useCartStore';
import { CATEGORIES } from '../../data/mockData';

interface NavbarProps {
  onSearchChange: (query: string) => void;
  selectedCategory: string | null;
  onSelectCategory: (categoryId: string | null) => void;
  onOpenAdmin: () => void;
  onOpenDashboard: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onSearchChange,
  selectedCategory,
  onSelectCategory,
  onOpenAdmin,
  onOpenDashboard,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isVoiceActive, setIsVoiceActive] = useState(false);
  const [isLocationModalOpen, setIsLocationModalOpen] = useState(false);
  
  const { items, wishlist, setCartOpen, setAiModalOpen, setGamificationOpen } = useCartStore();

  const totalCartCount = items.reduce((sum, i) => sum + i.quantity, 0);

  const handleSearchInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    onSearchChange(e.target.value);
  };

  const handleVoiceSearch = () => {
    setIsVoiceActive(true);
    setSearchQuery('High protein healthy breakfast');
    onSearchChange('High protein healthy breakfast');
    setTimeout(() => setIsVoiceActive(false), 2500);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0d0f17]/90 backdrop-blur-xl border-b border-slate-800/80">
      {/* Top Offer Ticker Bar */}
      <div className="bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-600 text-white text-xs font-semibold py-1.5 px-4 overflow-hidden flex items-center justify-between">
        <div className="flex items-center space-x-2 animate-pulse">
          <Zap className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
          <span>⚡ EXPRESS DELIVERY: 10 Mins Guaranteed in Indiranagar, Bengaluru</span>
        </div>
        <div className="hidden md:flex items-center space-x-4">
          <button 
            onClick={() => setGamificationOpen(true)}
            className="flex items-center space-x-1 hover:text-amber-200 transition-colors cursor-pointer"
          >
            <Gift className="w-3.5 h-3.5" />
            <span>Spin & Win Coupons</span>
          </button>
          <span>•</span>
          <button 
            onClick={onOpenAdmin}
            className="hover:underline text-emerald-100 font-bold"
          >
            Admin Radar →
          </button>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onSelectCategory(null)}>
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-300 flex items-center justify-center shadow-emerald-glow transform hover:scale-105 transition-transform">
            <ShoppingBag className="w-5 h-5 text-slate-950 font-black" />
          </div>
          <div>
            <div className="flex items-center space-x-1">
              <span className="font-extrabold text-2xl tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300 font-heading">
                NexCart
              </span>
              <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-emerald-500/30">
                AI 2.0
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-medium tracking-wide hidden sm:block">
              Shopping Smarter, Delivered Faster.
            </p>
          </div>
        </div>

        {/* Location Selector */}
        <div 
          onClick={() => setIsLocationModalOpen(true)}
          className="hidden lg:flex items-center space-x-2 bg-slate-900/80 hover:bg-slate-800/90 border border-slate-700/60 rounded-2xl px-3.5 py-2 cursor-pointer transition-all"
        >
          <div className="w-7 h-7 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-400">
            <MapPin className="w-4 h-4" />
          </div>
          <div className="text-left text-xs">
            <div className="text-slate-400 text-[10px] font-medium flex items-center space-x-1">
              <span>Delivery to</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </div>
            <div className="text-slate-200 font-bold truncate max-w-[140px]">
              Indiranagar 560038
            </div>
          </div>
        </div>

        {/* AI Natural Language Search Bar */}
        <div className="flex-1 max-w-xl relative">
          <div className="relative flex items-center">
            <Search className="absolute left-3.5 w-4 h-4 text-emerald-400 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchInput}
              placeholder='Try "Organic avocado oil under ₹700" or "Healthy breakfast"'
              className="w-full bg-slate-900/90 text-slate-100 placeholder-slate-400 text-xs sm:text-sm pl-10 pr-20 py-2.5 rounded-2xl border border-slate-700/80 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
            />

            {/* AI Action Buttons inside Search */}
            <div className="absolute right-2 flex items-center space-x-1">
              <button
                onClick={handleVoiceSearch}
                title="Voice AI Search"
                className={`p-1.5 rounded-xl transition-all ${
                  isVoiceActive
                    ? 'bg-rose-500 text-white animate-bounce'
                    : 'text-slate-400 hover:text-emerald-400 hover:bg-slate-800'
                }`}
              >
                <Mic className="w-4 h-4" />
              </button>
              <button
                onClick={() => setAiModalOpen(true)}
                title="AI Assistant & OCR Recipe Scan"
                className="p-1.5 text-amber-400 hover:text-amber-300 hover:bg-slate-800 rounded-xl transition-all flex items-center space-x-1"
              >
                <Sparkles className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Voice Search Animated Alert */}
          {isVoiceActive && (
            <motion.div 
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              className="absolute top-full left-0 right-0 mt-2 bg-emerald-950/90 border border-emerald-500/50 rounded-2xl p-3 text-xs text-emerald-200 flex items-center space-x-2 shadow-emerald-glow"
            >
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>Listening to voice query: <strong>"High protein healthy breakfast"</strong>...</span>
            </motion.div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Wishlist */}
          <button 
            onClick={onOpenDashboard}
            className="relative p-2.5 rounded-2xl bg-slate-900/80 border border-slate-700/60 text-slate-300 hover:text-rose-400 hover:border-rose-500/40 transition-all cursor-pointer"
          >
            <Heart className="w-4 h-4" />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                {wishlist.length}
              </span>
            )}
          </button>

          {/* Floating AI Assistant Trigger */}
          <button
            onClick={() => setAiModalOpen(true)}
            className="flex items-center space-x-1.5 px-3 py-2 rounded-2xl bg-gradient-to-r from-amber-500/20 to-orange-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold hover:from-amber-500/30 hover:to-orange-500/30 transition-all cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="hidden sm:inline">NexBot AI</span>
          </button>

          {/* Smart Cart Drawer Trigger */}
          <button
            onClick={() => setCartOpen(true)}
            className="relative flex items-center space-x-2 px-3.5 py-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-600 text-slate-950 font-bold text-xs shadow-emerald-glow hover:opacity-95 transition-all cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Cart</span>
            {totalCartCount > 0 && (
              <span className="bg-slate-950 text-emerald-400 font-extrabold text-[11px] px-2 py-0.5 rounded-full">
                {totalCartCount}
              </span>
            )}
          </button>

          {/* User Profile */}
          <button
            onClick={onOpenDashboard}
            className="p-2 rounded-2xl bg-slate-900 border border-slate-700 text-slate-300 hover:text-white transition-all cursor-pointer"
          >
            <User className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Category Chips Ribbon */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 overflow-x-auto no-scrollbar flex items-center space-x-2 border-t border-slate-800/40">
        <button
          onClick={() => onSelectCategory(null)}
          className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer flex items-center space-x-1.5 ${
            selectedCategory === null
              ? 'bg-emerald-500 text-slate-950 shadow-emerald-glow'
              : 'bg-slate-900/60 text-slate-300 hover:bg-slate-800'
          }`}
        >
          <Flame className="w-3.5 h-3.5" />
          <span>All Departments</span>
        </button>

        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer flex items-center space-x-1.5 ${
              selectedCategory === cat.id
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/50'
                : 'bg-slate-900/50 text-slate-400 hover:text-slate-200 hover:bg-slate-800/80 border border-slate-800'
            }`}
          >
            <span>{cat.icon}</span>
            <span>{cat.name}</span>
            {cat.badge && (
              <span className="text-[9px] bg-slate-800 text-amber-400 font-bold px-1.5 py-0.5 rounded-md">
                {cat.badge}
              </span>
            )}
          </button>
        ))}
      </div>
    </header>
  );
};
