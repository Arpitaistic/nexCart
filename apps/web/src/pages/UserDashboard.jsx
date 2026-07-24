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
import { MOCK_USER, MOCK_PANTRY_ITEMS, PRODUCTS } from '../data/mockData';
import { useCartStore } from '../store/useCartStore';

interface UserDashboardProps {
  onBackToShop: () => void;
  onOpenLiveTracker: () => void;
}

export const UserDashboard: React.FC<UserDashboardProps> = ({ onBackToShop, onOpenLiveTracker }) => {
  const [activeTab, setActiveTab] = useState<'pantry' | 'orders' | 'wallet' | 'household'>('pantry');
  const { addItem, setCartOpen } = useCartStore();
  const [restockedItemIds, setRestockedItemIds] = useState<string[]>([]);

  const handleRestock = (productId: string) => {
    const p = PRODUCTS.find((prod) => prod.id === productId) || PRODUCTS[0];
    addItem(p, 1);
    setRestockedItemIds((prev) => [...prev, productId]);
    setCartOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#0d0f17] text-slate-100 p-4 sm:p-8 space-y-8">
      {/* Top Header Card */}
      <div className="max-w-6xl mx-auto bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 rounded-3xl p-6 border border-slate-800 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center space-x-4">
          <img
            src={MOCK_USER.avatar}
            alt={MOCK_USER.name}
            className="w-16 h-16 rounded-3xl object-cover border-2 border-emerald-500 shadow-emerald-glow"
          />
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-extrabold text-white font-heading">{MOCK_USER.name}</h1>
              <span className="bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 text-[10px] font-black px-2.5 py-0.5 rounded-full">
                {MOCK_USER.membershipTier}
              </span>
            </div>
            <p className="text-xs text-slate-400">{MOCK_USER.email} • {MOCK_USER.phone}</p>
            <div className="flex items-center space-x-3 mt-2 text-xs">
              <span className="text-emerald-400 font-bold">🔥 {MOCK_USER.streakDays}-Day Healthy Streak</span>
              <span className="text-slate-500">•</span>
              <span className="text-amber-300 font-bold">⭐ {MOCK_USER.rewardPoints} Reward Points</span>
            </div>
          </div>
        </div>

        <button
          onClick={onBackToShop}
          className="px-5 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-xs font-bold transition-all cursor-pointer"
        >
          ← Back to Shop
        </button>
      </div>

      {/* Tabs Bar */}
      <div className="max-w-6xl mx-auto flex space-x-2 border-b border-slate-800 pb-2">
        {[
          { id: 'pantry', label: '🌱 AI Pantry Manager', badge: '3 Items' },
          { id: 'orders', label: '📦 Past Orders & Live Radar', badge: '1 Active' },
          { id: 'wallet', label: '👛 Wallet & Rewards', badge: `₹${MOCK_USER.walletBalance}` },
          { id: 'household', label: '👨‍👩‍👧 Family Shared Cart', badge: '2 Members' }
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer flex items-center space-x-2 ${
              activeTab === tab.id
                ? 'bg-emerald-500 text-slate-950 shadow-emerald-glow'
                : 'bg-slate-900 text-slate-400 hover:bg-slate-800'
            }`}
          >
            <span>{tab.label}</span>
            <span className="text-[10px] opacity-80 font-mono bg-slate-950/40 px-1.5 py-0.5 rounded">
              {tab.badge}
            </span>
          </button>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="max-w-6xl mx-auto">
        {/* Tab 1: AI Pantry & Expiry Reminders */}
        {activeTab === 'pantry' && (
          <div className="space-y-4">
            <div className="bg-emerald-950/40 border border-emerald-500/30 p-4 rounded-3xl flex items-center justify-between text-xs text-emerald-300">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>
                  <strong>AI Expiry Predictor:</strong> Your Desi Gir Cow Milk is reaching 80% consumption. Restock today for 10-Minute arrival!
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {MOCK_PANTRY_ITEMS.map((item) => (
                <div
                  key={item.id}
                  className="bg-slate-900/90 rounded-3xl p-4 border border-slate-800 space-y-3 shadow-organic-sm hover:border-emerald-500/40 transition-all"
                >
                  <div className="flex items-center space-x-3">
                    <img
                      src={item.productImage}
                      alt={item.productName}
                      className="w-12 h-12 rounded-2xl object-cover bg-slate-950"
                    />
                    <div className="flex-1 min-w-0">
                      <h4 className="text-xs font-bold text-slate-100 truncate">
                        {item.productName}
                      </h4>
                      <div className="text-[10px] text-slate-400">Purchased on {item.purchasedDate}</div>
                    </div>
                  </div>

                  {/* Expiry Bar */}
                  <div className="space-y-1 text-[11px]">
                    <div className="flex justify-between font-semibold">
                      <span className="text-slate-400">Shelf Life Expiry</span>
                      <span className={item.daysRemaining <= 1 ? 'text-rose-400 font-bold' : 'text-emerald-400'}>
                        {item.daysRemaining} Day Left
                      </span>
                    </div>
                    <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all ${
                          item.daysRemaining <= 1 ? 'bg-rose-500' : 'bg-emerald-500'
                        }`}
                        style={{ width: `${item.quantityRemainingPercentage}%` }}
                      />
                    </div>
                  </div>

                  <button
                    onClick={() => handleRestock(item.productId)}
                    className="w-full py-2 bg-slate-800 hover:bg-emerald-500 hover:text-slate-950 text-slate-200 text-xs font-bold rounded-xl transition-all flex items-center justify-center space-x-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>{restockedItemIds.includes(item.productId) ? 'Restocked!' : '1-Click Restock'}</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab 2: Orders & Live Delivery Radar */}
        {activeTab === 'orders' && (
          <div className="space-y-4">
            <div className="bg-slate-900 rounded-3xl p-5 border border-slate-800 flex items-center justify-between">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                  <h3 className="text-sm font-bold text-white">Active Order #NEX-89021</h3>
                </div>
                <p className="text-xs text-slate-400 mt-0.5">3 Items • Indiranagar 560038</p>
              </div>

              <button
                onClick={onOpenLiveTracker}
                className="px-4 py-2 bg-emerald-500 text-slate-950 text-xs font-black rounded-xl hover:bg-emerald-400 transition-all cursor-pointer shadow-emerald-glow"
              >
                Track Live Map →
              </button>
            </div>
          </div>
        )}

        {/* Tab 3: Wallet */}
        {activeTab === 'wallet' && (
          <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 space-y-4 max-w-md">
            <div className="flex justify-between items-center">
              <div>
                <div className="text-xs text-slate-400">NexCart Digital Wallet</div>
                <div className="text-2xl font-black text-emerald-400 font-heading">₹{MOCK_USER.walletBalance}</div>
              </div>
              <Wallet className="w-8 h-8 text-emerald-400" />
            </div>
            <button className="w-full py-2.5 bg-emerald-500 text-slate-950 text-xs font-bold rounded-xl cursor-pointer">
              + Top Up Wallet
            </button>
          </div>
        )}

        {/* Tab 4: Household Shared Cart */}
        {activeTab === 'household' && (
          <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center space-x-2">
              <Users className="w-4 h-4 text-emerald-400" />
              <span>Sharma Family Shared Household Cart</span>
            </h3>
            <p className="text-xs text-slate-400">
              Members can collaboratively add items into a single combined cart for bulk discount thresholds.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
