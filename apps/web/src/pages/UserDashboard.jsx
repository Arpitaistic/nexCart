import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  Package, 
  Heart, 
  Wallet, 
  Award, 
  Clock, 
  Sparkles, 
  AlertCircle, 
  RotateCcw, 
  Users, 
  MapPin, 
  ChevronRight,
  CheckCircle2
} from 'lucide-react';
import { MOCK_USER_PROFILE, MOCK_PANTRY, PRODUCTS } from '../data/mockData';
import { useCartStore } from '../store/useCartStore';

export const UserDashboard = ({ onBackToShop, onOpenLiveTracker }) => {
  const [activeTab, setActiveTab] = useState('pantry');
  const { addItem, setCartOpen } = useCartStore();
  const [restockedItemIds, setRestockedItemIds] = useState([]);

  const handleRestock = (productId) => {
    const prod = PRODUCTS.find((p) => p.id === productId) || PRODUCTS[0];
    addItem(prod, 1);
    setRestockedItemIds((prev) => [...prev, productId]);
    setTimeout(() => {
      setRestockedItemIds((prev) => prev.filter((id) => id !== productId));
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-[#0a0d14] text-slate-100 p-4 sm:p-8 space-y-6">
      {/* Top Bar */}
      <div className="max-w-6xl mx-auto flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#00e676] to-teal-400 text-slate-950 flex items-center justify-center font-black text-xl shadow-emerald-glow">
            AS
          </div>
          <div>
            <h1 className="text-xl font-black text-white font-heading flex items-center space-x-2">
              <span>{MOCK_USER_PROFILE.name}</span>
              <span className="bg-amber-500/20 text-amber-300 text-[10px] px-2.5 py-0.5 rounded-full border border-amber-500/40 font-bold">
                {MOCK_USER_PROFILE.membershipTier}
              </span>
            </h1>
            <p className="text-xs text-slate-400 font-semibold">{MOCK_USER_PROFILE.email} • {MOCK_USER_PROFILE.streakDays} Day Shopping Streak 🔥</p>
          </div>
        </div>

        <button
          onClick={onBackToShop}
          className="px-4 py-2 rounded-2xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition-all text-xs font-bold cursor-pointer"
        >
          ← Back to Shop
        </button>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sidebar Nav */}
        <div className="lg:col-span-3 space-y-2">
          {[
            { id: 'pantry', label: 'AI Pantry Manager', icon: Sparkles },
            { id: 'orders', label: 'Order History & Live Tracking', icon: Package },
            { id: 'wallet', label: 'NexWallet Balance (₹450)', icon: Wallet },
            { id: 'household', label: 'Collaborative Household', icon: Users }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full p-3.5 rounded-2xl text-xs font-black text-left transition-all flex items-center space-x-2.5 cursor-pointer ${
                  activeTab === tab.id
                    ? 'bg-[#00e676] text-slate-950 shadow-emerald-glow'
                    : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content Area */}
        <div className="lg:col-span-9 bg-slate-900/90 rounded-3xl border border-slate-800 p-6 space-y-6">
          {activeTab === 'pantry' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <h3 className="text-base font-black text-white font-heading">AI Pantry & Shelf-Life Manager</h3>
                  <p className="text-xs text-slate-400 font-semibold">Tracks your household consumption rate and alerts when items expire</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {MOCK_PANTRY.map((item) => (
                  <div key={item.id} className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-white">{item.name}</span>
                      <span className={`text-[10px] font-black px-2 py-0.5 rounded-full ${item.status === 'EXPIRING_SOON' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'}`}>
                        {item.daysLeft} Days Left
                      </span>
                    </div>

                    <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                      <div 
                        className={`h-full ${item.status === 'EXPIRING_SOON' ? 'bg-rose-500' : 'bg-[#00e676]'}`}
                        style={{ width: `${(item.daysLeft / 5) * 100}%` }}
                      />
                    </div>

                    <button
                      onClick={() => handleRestock('prod-1')}
                      className="w-full py-2 bg-slate-900 border border-slate-800 hover:border-[#00e676] text-[#00e676] text-xs font-black rounded-xl transition-all flex items-center justify-center space-x-1 cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>{restockedItemIds.includes('prod-1') ? 'Restocked!' : '1-Click Reorder'}</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <h3 className="text-base font-black text-white font-heading">Recent Orders</h3>
                <button
                  onClick={onOpenLiveTracker}
                  className="px-3 py-1.5 bg-[#00e676] text-slate-950 font-black text-xs rounded-xl shadow-emerald-glow cursor-pointer"
                >
                  🛵 Track Active Delivery (#NEX-89021)
                </button>
              </div>

              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2 text-xs">
                <div className="flex justify-between font-bold text-white">
                  <span>Order #NEX-89021 (Indiranagar Darkstore)</span>
                  <span className="text-[#00e676]">ON THE WAY</span>
                </div>
                <div className="text-slate-400">2 Items • Total ₹325 • Express 10-Min Delivery</div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
