import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  MapPin, 
  Navigation, 
  Phone, 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  Sparkles, 
  X,
  Truck,
  Bike
} from 'lucide-react';
import { OrderStatus } from '@nexcart/types';

interface LiveDeliveryTrackerProps {
  onClose: () => void;
}

export const LiveDeliveryTracker: React.FC<LiveDeliveryTrackerProps> = ({ onClose }) => {
  const [currentStep, setCurrentStep] = useState<OrderStatus>('ON_THE_WAY');
  const [secondsRemaining, setSecondsRemaining] = useState(462); // 7m 42s

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsRemaining((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const minutes = Math.floor(secondsRemaining / 60);
  const seconds = secondsRemaining % 60;
  const formattedETA = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  const steps: { key: OrderStatus; label: string; time: string }[] = [
    { key: 'ORDER_PLACED', label: 'Order Confirmed', time: '16:20' },
    { key: 'PACKING', label: 'Packed & Sealed', time: '16:22' },
    { key: 'DISPATCHED', label: 'Rider Assigned', time: '16:25' },
    { key: 'ON_THE_WAY', label: 'On The Way (Express)', time: '16:28' },
    { key: 'DELIVERED', label: 'Delivered', time: 'Est. 16:35' },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/80 backdrop-blur-md"
      />

      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative w-full max-w-2xl bg-[#0d0f17] border border-emerald-500/40 rounded-3xl overflow-hidden shadow-2xl z-10 flex flex-col max-h-[90vh]"
      >
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-emerald-950/80 via-slate-900 to-emerald-950/80 border-b border-emerald-500/30 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500 text-slate-950 flex items-center justify-center font-black shadow-emerald-glow">
              <Bike className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-base font-bold text-white font-heading">
                  Order #NEX-89021 Tracking
                </h3>
                <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-extrabold px-2 py-0.5 rounded-full border border-emerald-500/30">
                  Socket.IO Live
                </span>
              </div>
              <p className="text-xs text-slate-400">NexCart Darkstore #4 → Flat 402, Indiranagar</p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* ETA Countdown Header */}
        <div className="bg-gradient-to-r from-emerald-500/20 to-teal-500/20 p-4 border-b border-emerald-500/30 flex items-center justify-between">
          <div>
            <div className="text-xs text-emerald-300 font-semibold uppercase tracking-wider">
              Estimated Delivery Arrival
            </div>
            <div className="text-3xl font-extrabold text-white font-heading tracking-tight mt-0.5">
              {formattedETA} <span className="text-xs font-normal text-slate-400">mins remaining</span>
            </div>
          </div>

          <div className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 px-3 py-1.5 rounded-2xl text-xs font-bold flex items-center space-x-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span>Rider 1.2 km away</span>
          </div>
        </div>

        {/* Vector Interactive Animated Map Simulation */}
        <div className="relative h-56 bg-slate-950 overflow-hidden border-b border-slate-800 flex items-center justify-center">
          {/* Grid lines */}
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:16px_16px]" />

          {/* Animated Route Path Line */}
          <svg className="absolute inset-0 w-full h-full">
            <path
              d="M 80 160 Q 250 40 500 120"
              fill="none"
              stroke="#10b981"
              strokeWidth="4"
              strokeDasharray="6 6"
              className="animate-pulse"
            />
          </svg>

          {/* Store Pin */}
          <div className="absolute left-16 bottom-12 flex flex-col items-center">
            <div className="w-8 h-8 rounded-xl bg-slate-900 border border-slate-700 text-emerald-400 flex items-center justify-center shadow-lg">
              🏬
            </div>
            <span className="text-[10px] text-slate-400 font-bold mt-1 bg-slate-900/80 px-1.5 py-0.5 rounded">
              Darkstore #4
            </span>
          </div>

          {/* Customer Pin */}
          <div className="absolute right-16 top-16 flex flex-col items-center">
            <div className="w-8 h-8 rounded-xl bg-slate-900 border border-emerald-500 text-amber-400 flex items-center justify-center shadow-lg">
              🏠
            </div>
            <span className="text-[10px] text-slate-400 font-bold mt-1 bg-slate-900/80 px-1.5 py-0.5 rounded">
              Indiranagar
            </span>
          </div>

          {/* Animated Moving Rider Marker */}
          <motion.div
            animate={{ 
              x: [-120, 80, -120],
              y: [40, -30, 40]
            }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 p-2.5 rounded-full shadow-emerald-glow flex items-center justify-center z-10"
          >
            <Bike className="w-5 h-5 font-black" />
          </motion.div>
        </div>

        {/* Timeline Steps */}
        <div className="p-4 bg-slate-900/60 overflow-y-auto space-y-4">
          <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
            Live Order Status Timeline
          </h4>

          <div className="relative pl-6 space-y-4 border-l-2 border-slate-800">
            {steps.map((step, idx) => {
              const isDone = true;
              const isCurrent = step.key === currentStep;

              return (
                <div key={idx} className="relative flex items-center justify-between text-xs">
                  {/* Step Dot */}
                  <div
                    className={`absolute -left-[31px] w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                      isCurrent
                        ? 'bg-emerald-500 text-slate-950 shadow-emerald-glow animate-bounce'
                        : isDone
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
                        : 'bg-slate-800 text-slate-500'
                    }`}
                  >
                    ✓
                  </div>

                  <div>
                    <span className={`font-bold ${isCurrent ? 'text-emerald-400 text-sm' : 'text-slate-200'}`}>
                      {step.label}
                    </span>
                    {isCurrent && (
                      <p className="text-[10px] text-slate-400">Rider Vikas M. is navigating via GPS</p>
                    )}
                  </div>

                  <span className="text-[11px] text-slate-500 font-mono">{step.time}</span>
                </div>
              );
            })}
          </div>

          {/* Delivery Partner Contact Card */}
          <div className="mt-4 bg-slate-950 p-3 rounded-2xl border border-slate-800 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200"
                alt="Delivery Partner"
                className="w-10 h-10 rounded-2xl object-cover border border-emerald-500/40"
              />
              <div>
                <h5 className="text-xs font-bold text-slate-100">Vikas M.</h5>
                <div className="text-[10px] text-emerald-400 font-medium">⭐ 4.98 (1,420 Deliveries)</div>
              </div>
            </div>

            <a
              href="tel:+919876543210"
              className="p-2.5 rounded-2xl bg-emerald-500 text-slate-950 font-bold hover:bg-emerald-400 transition-all flex items-center space-x-1 text-xs"
            >
              <Phone className="w-3.5 h-3.5" />
              <span>Call Rider</span>
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
