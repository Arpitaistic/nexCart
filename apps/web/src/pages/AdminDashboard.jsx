import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  ShoppingBag, 
  Users, 
  ShieldAlert, 
  BarChart3, 
  ArrowLeft, 
  Clock, 
  Sparkles,
  Zap,
  MapPin,
  CheckCircle2
} from 'lucide-react';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  Tooltip, 
  BarChart, 
  Bar 
} from 'recharts';
import { MOCK_ADMIN_STATS } from '../data/mockData';

interface AdminDashboardProps {
  onBackToShop: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({ onBackToShop }) => {
  return (
    <div className="min-h-screen bg-[#0d0f17] text-slate-100 p-4 sm:p-8 space-y-6">
      {/* Top Admin Header */}
      <div className="max-w-7xl mx-auto flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center font-black text-slate-950 shadow-emerald-glow">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h1 className="text-xl font-extrabold text-white font-heading">
                NexCart Enterprise Admin Radar
              </h1>
              <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-extrabold px-2 py-0.5 rounded-full border border-emerald-500/30">
                LIVE TELEMETRY
              </span>
            </div>
            <p className="text-xs text-slate-400">Darkstore Analytics • AI Fraud Detection • Inventory</p>
          </div>
        </div>

        <button
          onClick={onBackToShop}
          className="px-4 py-2 rounded-2xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-xs font-bold transition-all flex items-center space-x-1 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Exit Admin</span>
        </button>
      </div>

      {/* Metric Cards Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-slate-900/90 p-4 rounded-3xl border border-slate-800 space-y-2 shadow-organic-sm">
          <div className="flex justify-between items-center text-xs text-slate-400">
            <span>Today Revenue</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-white font-heading">
            ₹{MOCK_ADMIN_STATS.todayRevenue.toLocaleString()}
          </div>
          <div className="text-[11px] text-emerald-400 font-bold">+18.4% vs yesterday</div>
        </div>

        <div className="bg-slate-900/90 p-4 rounded-3xl border border-slate-800 space-y-2 shadow-organic-sm">
          <div className="flex justify-between items-center text-xs text-slate-400">
            <span>Active Orders</span>
            <ShoppingBag className="w-4 h-4 text-teal-400" />
          </div>
          <div className="text-2xl font-black text-teal-300 font-heading">
            {MOCK_ADMIN_STATS.activeOrders}
          </div>
          <div className="text-[11px] text-slate-400">Avg ETA: 8.4 Mins</div>
        </div>

        <div className="bg-slate-900/90 p-4 rounded-3xl border border-slate-800 space-y-2 shadow-organic-sm">
          <div className="flex justify-between items-center text-xs text-slate-400">
            <span>Total Customers</span>
            <Users className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl font-black text-amber-300 font-heading">
            {MOCK_ADMIN_STATS.totalCustomers.toLocaleString()}
          </div>
          <div className="text-[11px] text-amber-400 font-bold">94.2% Repeat Rate</div>
        </div>

        <div className="bg-slate-900/90 p-4 rounded-3xl border border-slate-800 space-y-2 shadow-organic-sm">
          <div className="flex justify-between items-center text-xs text-slate-400">
            <span>AI Fraud Radar</span>
            <ShieldAlert className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl font-black text-emerald-400 font-heading">
            0 Alerts
          </div>
          <div className="text-[11px] text-emerald-400 font-bold">All 184 Orders Verified</div>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Hourly Revenue Area Chart */}
        <div className="lg:col-span-8 bg-slate-900/90 p-5 rounded-3xl border border-slate-800 space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h3 className="text-sm font-bold text-white font-heading">Hourly Revenue Telemetry</h3>
              <p className="text-xs text-slate-400">Real-time darkstore demand spikes</p>
            </div>
            <span className="text-xs text-emerald-400 font-mono font-bold bg-emerald-500/10 px-2 py-1 rounded-lg">
              Live Stream
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_ADMIN_STATS.revenueTrend}>
                <defs>
                  <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <XAxis dataKey="hour" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }}
                />
                <Area type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Top Selling Categories Bar Chart */}
        <div className="lg:col-span-4 bg-slate-900/90 p-5 rounded-3xl border border-slate-800 space-y-4">
          <div>
            <h3 className="text-sm font-bold text-white font-heading">Category Demand Share</h3>
            <p className="text-xs text-slate-400">Farm produce leading sales</p>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={MOCK_ADMIN_STATS.topSellingCategories} layout="vertical">
                <XAxis type="number" stroke="#64748b" fontSize={10} />
                <YAxis dataKey="category" type="category" stroke="#64748b" fontSize={10} width={90} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }} />
                <Bar dataKey="percentage" fill="#f59e0b" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
