import React, { useState } from 'react';
import { 
  Search, 
  ShoppingBag, 
  Heart, 
  MapPin, 
  Zap, 
  Mic, 
  Sparkles, 
  User, 
  ChevronDown,
  Gift,
  Flame
} from 'lucide-react';
import { motion } from 'framer-motion';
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
    <header className="sticky top-0 z-40 bg-[#0a0d14]/90 backdrop-blur-xl border-b border-slate-800/80 text-white shadow-2xl">
      {/* Top Ticker Bar */}
      <div className="bg-gradient-to-r from-[#00e676] via-teal-500 to-[#00e676] text-slate-950 text-xs font-black py-1.5 px-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center space-x-2 animate-pulse">
          <Zap className="w-3.5 h-3.5 text-slate-950 fill-slate-950" />
          <span>⚡ 10-MINUTE EXPRESS DELIVERY: Guaranteed in Indiranagar, Bengaluru</span>
        </div>
        <div className="hidden md:flex items-center space-x-4">
          <button 
            onClick={() => setGamificationOpen(true)}
            className="flex items-center space-x-1.5 hover:text-white transition-colors cursor-pointer"
          >
            <Gift className="w-3.5 h-3.5" />
            <span>Spin & Win Coupons</span>
          </button>
          <span>•</span>
          <button 
            onClick={onOpenAdmin}
            className="hover:underline font-black text-slate-950"
          >
            Admin Radar →
          </button>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center space-x-3 cursor-pointer" onClick={() => onSelectCategory(null)}>
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#00e676] to-teal-400 text-slate-950 flex items-center justify-center shadow-emerald-glow transform hover:scale-105 transition-transform font-black">
            <ShoppingBag className="w-5 h-5 text-slate-950 stroke-[2.5]" />
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="font-black text-2xl tracking-tight text-white font-heading">
                NexCart
              </span>
              <span className="bg-[#00e676]/20 text-[#00e676] text-[10px] font-black px-2 py-0.5 rounded-full border border-[#00e676]/40">
                RAG AI 2.0
              </span>
            </div>
            <p className="text-[10px] text-slate-400 font-semibold tracking-wide hidden sm:block">
              Shopping Smarter, Delivered Faster.
            </p>
          </div>
        </div>

        {/* Location Selector */}
        <div 
          onClick={onOpenDashboard}
          className="hidden lg:flex items-center space-x-2.5 bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 rounded-2xl px-3.5 py-2 cursor-pointer transition-all shadow-inner"
        >
          <div className="w-7 h-7 rounded-xl bg-[#00e676]/10 flex items-center justify-center text-[#00e676]">
            <MapPin className="w-4 h-4" />
          </div>
          <div className="text-left text-xs">
            <div className="text-slate-400 text-[10px] font-bold flex items-center space-x-1">
              <span>Delivery to</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </div>
            <div className="text-white font-extrabold truncate max-w-[140px]">
              Indiranagar 560038
            </div>
          </div>
        </div>

        {/* AI Natural Language Search Bar */}
        <div className="flex-1 max-w-xl relative">
          <div className="relative flex items-center">
            <Search className="absolute left-3.5 w-4 h-4 text-[#00e676] pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={handleSearchInput}
              placeholder='Try "Organic avocado oil under ₹700" or "Healthy breakfast"'
              className="w-full bg-slate-900/90 text-white placeholder-slate-400 text-xs sm:text-sm pl-10 pr-20 py-2.5 rounded-2xl border border-slate-700/80 focus:outline-none focus:border-[#00e676] focus:bg-slate-900 transition-all font-medium"
            />

            {/* AI Action Buttons inside Search */}
            <div className="absolute right-2 flex items-center space-x-1">
              <button
                onClick={handleVoiceSearch}
                title="Voice AI Search"
                className={`p-1.5 rounded-xl transition-all ${
                  isVoiceActive
                    ? 'bg-rose-500 text-white animate-bounce'
                    : 'text-slate-400 hover:text-[#00e676] hover:bg-slate-800'
                }`}
              >
                <Mic className="w-4 h-4" />
              </button>
              <button
                onClick={() => setAiModalOpen(true)}
                title="AI Assistant & Recipe Generator"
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
              className="absolute top-full left-0 right-0 mt-2 bg-[#00e676] text-slate-950 rounded-2xl p-3 text-xs font-black flex items-center space-x-2 shadow-emerald-glow z-30"
            >
              <div className="w-2 h-2 rounded-full bg-slate-950 animate-ping" />
              <span>Listening to voice query: <strong>"High protein healthy breakfast"</strong>...</span>
            </motion.div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-2 sm:space-x-3">
          {/* Wishlist */}
          <button 
            onClick={onOpenDashboard}
            className="relative p-2.5 rounded-2xl bg-slate-900 border border-slate-700 text-slate-300 hover:text-rose-400 hover:border-rose-500/40 transition-all cursor-pointer"
          >
            <Heart className="w-4 h-4" />
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-extrabold w-4 h-4 rounded-full flex items-center justify-center shadow-sm">
                {wishlist.length}
              </span>
            )}
          </button>

          {/* Floating AI Assistant Trigger */}
          <button
            onClick={() => setAiModalOpen(true)}
            className="flex items-center space-x-1.5 px-3.5 py-2 rounded-2xl bg-amber-500/20 border border-amber-500/40 text-amber-300 font-extrabold text-xs hover:bg-amber-500/30 transition-all cursor-pointer shadow-amber-glow"
          >
            <Sparkles className="w-4 h-4 text-amber-400 fill-amber-400" />
            <span className="hidden sm:inline">NexBot RAG</span>
          </button>

          {/* Cyber Emerald Smart Cart Trigger */}
          <button
            onClick={() => setCartOpen(true)}
            className="relative flex items-center space-x-2 px-4 py-2 rounded-2xl bg-gradient-to-r from-[#00e676] to-teal-400 text-slate-950 font-black text-xs shadow-emerald-glow hover:scale-105 transition-all cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Cart</span>
            {totalCartCount > 0 && (
              <span className="bg-slate-950 text-[#00e676] font-black text-[11px] px-2 py-0.5 rounded-full ml-1">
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

      {/* Department Chips Ribbon */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 overflow-x-auto no-scrollbar flex items-center space-x-2 border-t border-slate-800/80 bg-slate-950/80">
        <button
          onClick={() => onSelectCategory(null)}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-black whitespace-nowrap transition-all cursor-pointer flex items-center space-x-1.5 ${
            selectedCategory === null
              ? 'bg-[#00e676] text-slate-950 shadow-emerald-glow'
              : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
          }`}
        >
          <Flame className="w-3.5 h-3.5 text-amber-300 fill-amber-300" />
          <span>All Departments</span>
        </button>

        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => onSelectCategory(cat.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer flex items-center space-x-1.5 ${
              selectedCategory === cat.id
                ? 'bg-[#00e676]/20 text-[#00e676] border border-[#00e676]/50'
                : 'bg-slate-900/60 text-slate-300 hover:text-white hover:bg-slate-800 border border-slate-800'
            }`}
          >
            <span>{cat.icon}</span>
            <span>{cat.name}</span>
            {cat.badge && (
              <span className="text-[9px] bg-slate-800 text-amber-400 font-extrabold px-1.5 py-0.5 rounded-md">
                {cat.badge}
              </span>
            )}
          </button>
        ))}
      </div>
    </header>
  );
};
