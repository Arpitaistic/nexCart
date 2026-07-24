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

export const AdminDashboard = ({ onBackToShop }) => {
  return (
    <div className="min-h-screen bg-[#0d0f17] text-slate-100 p-4 sm:p-8 space-y-6">
      {/* Top Admin Header */}
      <div className="max-w-7xl mx-auto flex items-center justify-between border-b border-slate-800 pb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-500 to-teal-400 flex items-center justify-center font-black text-slate-950 shadow-emerald-glow">
            <BarChart3 className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl font-black font-heading text-white flex items-center space-x-2">
              <span>NexCart Enterprise Telemetry</span>
              <span className="bg-emerald-500/20 text-emerald-300 text-[10px] px-2 py-0.5 rounded-full border border-emerald-500/30 font-mono">
                LIVE POD #4
              </span>
            </h1>
            <p className="text-xs text-slate-400 font-semibold">Darkstore Operations & AI Fraud Detection Radar</p>
          </div>
        </div>

        <button
          onClick={onBackToShop}
          className="px-4 py-2 rounded-2xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-700 transition-all text-xs font-bold flex items-center space-x-2 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Storefront</span>
        </button>
      </div>

      <div className="max-w-7xl mx-auto space-y-6">
        {/* KPI Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-slate-900/90 p-5 rounded-3xl border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400 font-bold">
              <span>Today's Real GMV</span>
              <TrendingUp className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-black text-white font-mono">
              ₹{MOCK_ADMIN_STATS.todayRevenue.toLocaleString()}
            </div>
            <div className="text-[11px] text-emerald-400 font-bold">+18.4% vs yesterday</div>
          </div>

          <div className="bg-slate-900/90 p-5 rounded-3xl border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400 font-bold">
              <span>Active Orders Moving</span>
              <ShoppingBag className="w-4 h-4 text-amber-400" />
            </div>
            <div className="text-2xl font-black text-white font-mono">
              {MOCK_ADMIN_STATS.activeOrders}
            </div>
            <div className="text-[11px] text-amber-400 font-bold">Avg Pack Time: 1m 42s</div>
          </div>

          <div className="bg-slate-900/90 p-5 rounded-3xl border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400 font-bold">
              <span>Total Active Customers</span>
              <Users className="w-4 h-4 text-teal-400" />
            </div>
            <div className="text-2xl font-black text-white font-mono">
              {MOCK_ADMIN_STATS.totalCustomers.toLocaleString()}
            </div>
            <div className="text-[11px] text-teal-400 font-bold">4.92 / 5 CSAT Score</div>
          </div>

          <div className="bg-slate-900/90 p-5 rounded-3xl border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400 font-bold">
              <span>AI Fraud Detection Radar</span>
              <ShieldAlert className="w-4 h-4 text-emerald-400" />
            </div>
            <div className="text-2xl font-black text-emerald-400 font-mono">
              SECURE (0 Flagged)
            </div>
            <div className="text-[11px] text-slate-400 font-bold">100% Transactions Verified</div>
          </div>
        </div>

        {/* Charts & Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 bg-slate-900/90 p-6 rounded-3xl border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-black text-white font-heading">Real-Time Hourly Revenue Trend</h3>
                <p className="text-xs text-slate-400 font-semibold">Live telemetry from 14 darkstores across Bengaluru</p>
              </div>
              <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-mono">
                REFRESHED JUST NOW
              </span>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MOCK_ADMIN_STATS.revenueTrend}>
                  <defs>
                    <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="hour" stroke="#64748b" fontSize={11} />
                  <YAxis stroke="#64748b" fontSize={11} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '16px', color: '#fff' }}
                  />
                  <Area type="monotone" dataKey="revenue" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorRev)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="lg:col-span-4 bg-slate-900/90 p-6 rounded-3xl border border-slate-800 space-y-4">
            <h3 className="text-sm font-black text-white font-heading">Darkstore Live Capacity</h3>
            <div className="space-y-4 text-xs">
              {[
                { name: 'Indiranagar Pod #4', load: 84, status: 'HIGH_VOLUME' },
                { name: 'Koramangala Pod #2', load: 62, status: 'OPTIMAL' },
                { name: 'HSR Layout Pod #7', load: 45, status: 'OPTIMAL' },
                { name: 'Bellandur Pod #1', load: 91, status: 'PEAK' }
              ].map((pod, i) => (
                <div key={i} className="space-y-1">
                  <div className="flex justify-between text-slate-300 font-bold">
                    <span>{pod.name}</span>
                    <span className="text-emerald-400 font-mono">{pod.load}% Capacity</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-300 ${pod.load > 85 ? 'bg-amber-400' : 'bg-emerald-400'}`}
                      style={{ width: `${pod.load}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
