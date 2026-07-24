import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CreditCard, 
  Wallet, 
  MapPin, 
  Clock, 
  ShieldCheck, 
  CheckCircle2, 
  X, 
  Zap, 
  ArrowRight 
} from 'lucide-react';
import { useCartStore } from '../../store/useCartStore';
import { triggerConfetti } from '../../utils/confetti';

interface CheckoutModalProps {
  onClose: () => void;
  onOrderSuccess: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({ onClose, onOrderSuccess }) => {
  const { items, clearCart } = useCartStore();

  const [paymentMethod, setPaymentMethod] = useState<'RAZORPAY' | 'STRIPE' | 'NEX_WALLET'>('RAZORPAY');
  const [deliverySlot, setDeliverySlot] = useState('10-Minute Express (Instant)');
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const totalAmount = subtotal > 499 ? subtotal : subtotal + 35;

  const handlePayNow = () => {
    setIsProcessing(true);

    setTimeout(() => {
      setIsProcessing(false);
      clearCart();
      triggerConfetti({
        particleCount: 120,
        spread: 100,
        origin: { y: 0.5 }
      });
      onOrderSuccess();
    }, 1500);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 overflow-hidden flex items-center justify-center p-4">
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
          className="relative w-full max-w-xl bg-[#0d0f17] border border-emerald-500/40 rounded-3xl p-6 shadow-2xl z-10 space-y-5 max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-xl bg-emerald-500 text-slate-950 flex items-center justify-center font-black">
                <Zap className="w-4 h-4" />
              </div>
              <h3 className="text-lg font-bold text-white font-heading">
                Secure Express Checkout
              </h3>
            </div>

            <button
              onClick={onClose}
              className="p-1 rounded-xl bg-slate-900 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Delivery Slot Selection */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
              Choose Delivery Slot
            </label>
            <div className="grid grid-cols-2 gap-3">
              {[
                { slot: '10-Minute Express (Instant)', time: '⚡ ~8 Mins', tag: 'Fastest' },
                { slot: 'Today Evening (6 PM - 8 PM)', time: '🌆 Scheduled', tag: 'Eco Slot' }
              ].map((s, idx) => (
                <div
                  key={idx}
                  onClick={() => setDeliverySlot(s.slot)}
                  className={`p-3 rounded-2xl border text-xs cursor-pointer transition-all ${
                    deliverySlot === s.slot
                      ? 'bg-emerald-950/90 border-emerald-500 text-white'
                      : 'bg-slate-900 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div className="font-bold flex items-center justify-between">
                    <span>{s.time}</span>
                    <span className="text-[9px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded font-extrabold">
                      {s.tag}
                    </span>
                  </div>
                  <div className="text-[11px] mt-1">{s.slot}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Payment Method Selector */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
              Select Payment Gateway
            </label>
            <div className="space-y-2">
              {[
                { id: 'RAZORPAY', name: 'Razorpay UPI / Netbanking / QR', icon: '💳' },
                { id: 'STRIPE', name: 'Stripe International Cards (Visa / Mastercard)', icon: '🌐' },
                { id: 'NEX_WALLET', name: 'NexCart Digital Wallet (Balance: ₹450)', icon: '👛' }
              ].map((m) => (
                <div
                  key={m.id}
                  onClick={() => setPaymentMethod(m.id as any)}
                  className={`p-3.5 rounded-2xl border flex items-center justify-between text-xs cursor-pointer transition-all ${
                    paymentMethod === m.id
                      ? 'bg-slate-900 border-emerald-500 text-white'
                      : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center space-x-2.5 font-semibold">
                    <span className="text-lg">{m.icon}</span>
                    <span>{m.name}</span>
                  </div>
                  {paymentMethod === m.id && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                </div>
              ))}
            </div>
          </div>

          {/* Summary Breakdown */}
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 text-xs space-y-2">
            <div className="flex justify-between text-slate-400">
              <span>Items Total ({items.length} items)</span>
              <span className="font-bold text-slate-200">₹{subtotal}</span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>Express Delivery</span>
              <span className="text-emerald-400 font-bold">FREE</span>
            </div>
            <div className="flex justify-between text-sm font-extrabold text-white pt-2 border-t border-slate-800">
              <span>Amount Payable</span>
              <span className="text-emerald-400">₹{totalAmount}</span>
            </div>
          </div>

          <button
            onClick={handlePayNow}
            disabled={isProcessing}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-500 to-emerald-600 text-slate-950 font-black text-sm shadow-emerald-glow hover:scale-102 transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
          >
            {isProcessing ? (
              <span>Authorizing Payment via {paymentMethod}...</span>
            ) : (
              <>
                <span>Pay ₹{totalAmount} & Launch Delivery Radar</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
