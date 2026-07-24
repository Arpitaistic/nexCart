import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Navigation, Phone, Star, ShieldCheck, Clock, CheckCircle2 } from 'lucide-react';
import { apiService } from '../../services/api';

export const LiveDeliveryTracker = ({ onClose }) => {
  const [trackingData, setTrackingData] = useState(null);

  useEffect(() => {
    apiService.getDeliveryTracking('NEX-89021').then((res) => {
      setTrackingData(res);
    });
  }, []);

  if (!trackingData) return null;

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
          className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl z-10 p-6 space-y-6 text-slate-100"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center space-x-2">
              <div className="w-9 h-9 rounded-2xl bg-[#00e676] text-slate-950 flex items-center justify-center font-black shadow-emerald-glow">
                <Navigation className="w-5 h-5 fill-slate-950" />
              </div>
              <div>
                <h3 className="text-base font-black font-heading text-white">Live Express Tracker</h3>
                <p className="text-xs text-slate-400 font-semibold">Order #{trackingData.orderId || 'NEX-89021'}</p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Interactive Map Visual */}
          <div className="relative w-full h-56 rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 shadow-inner group">
            <img
              src="/story_express_delivery.jpg"
              alt="NexCart Express Superbike"
              className="w-full h-full object-cover filter brightness-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />

            <div className="absolute top-3 left-3 bg-[#00e676] text-slate-950 text-xs font-black px-3 py-1 rounded-full shadow-emerald-glow flex items-center space-x-1">
              <span className="w-2 h-2 rounded-full bg-slate-950 animate-ping" />
              <span>Rider Moving • 1.2 km Away</span>
            </div>

            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs text-white font-bold bg-slate-950/80 backdrop-blur-xs p-2.5 rounded-xl border border-slate-800">
              <span>Rider Vikas M. (+91 98765 43210)</span>
              <span className="text-[#00e676] font-mono font-black">ETA: {trackingData.formattedETA || '07:42 mins'}</span>
            </div>
          </div>

          {/* Step Timeline */}
          <div className="space-y-3 pt-2">
            <h4 className="text-xs font-black text-slate-300 uppercase tracking-wider">Order Timeline</h4>
            <div className="space-y-2">
              {[
                { step: 'Confirmed', time: '20:30', done: true },
                { step: 'Packed & Sealed at Darkstore #4', time: '20:32', done: true },
                { step: 'Rider Assigned (Vikas M.)', time: '20:35', done: true },
                { step: 'Out for Delivery (10-Min Express)', time: '20:38', done: true },
                { step: 'Delivered to Doorstep', time: 'Est. 20:45', done: false }
              ].map((item, i) => (
                <div key={i} className="flex items-center space-x-3 text-xs">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center font-bold text-[10px] ${item.done ? 'bg-[#00e676] text-slate-950 shadow-emerald-glow' : 'bg-slate-800 text-slate-500'}`}>
                    {item.done ? '✓' : i + 1}
                  </div>
                  <div className="flex-1 flex justify-between font-bold">
                    <span className={item.done ? 'text-white' : 'text-slate-500'}>{item.step}</span>
                    <span className="text-slate-500 font-mono">{item.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
