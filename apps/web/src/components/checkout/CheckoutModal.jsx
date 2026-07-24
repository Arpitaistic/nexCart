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

export const CheckoutModal = ({ onClose, onOrderSuccess }) => {
  const { items, clearCart } = useCartStore();

  const [paymentMethod, setPaymentMethod] = useState('RAZORPAY');
  const [deliverySlot, setDeliverySlot] = useState('10-Minute Express (Instant)');
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const totalAmount = subtotal > 499 ? subtotal : subtotal + 35;

  const handleCompletePayment = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      clearCart();
      triggerConfetti({
        particleCount: 120,
        spread: 90,
        origin: { y: 0.5 }
      });
      onOrderSuccess();
    }, 1800);
  };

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
                <Zap className="w-5 h-5 fill-slate-950" />
              </div>
              <div>
                <h3 className="text-base font-black font-heading text-white">Express Checkout</h3>
                <p className="text-xs text-slate-400 font-semibold">Real-Time Payment Gateway & Delivery Slot</p>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-1.5 rounded-xl bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Delivery Address Review */}
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400 font-bold">
              <span className="flex items-center space-x-1.5 text-[#00e676]">
                <MapPin className="w-4 h-4" />
                <span>Delivery Address</span>
              </span>
              <span className="text-emerald-400">Default Home</span>
            </div>
            <div className="text-xs font-bold text-white">
              Flat 402, Green Glen Layout, Indiranagar, Bengaluru - 560038
            </div>
          </div>

          {/* Delivery Slot Selection */}
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-300 uppercase tracking-wider">
              Select Express Slot
            </label>
            <div className="grid grid-cols-2 gap-3 text-xs font-bold">
              {[
                '10-Minute Express (Instant)',
                'Today Evening (6 PM - 7 PM)',
                'Tomorrow Morning (8 AM - 9 AM)'
              ].map((slot) => (
                <button
                  key={slot}
                  onClick={() => setDeliverySlot(slot)}
                  className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                    deliverySlot === slot
                      ? 'bg-[#00e676]/20 border-[#00e676] text-[#00e676]'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center space-x-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span className="truncate">{slot}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Payment Method Selector */}
          <div className="space-y-2">
            <label className="text-xs font-black text-slate-300 uppercase tracking-wider">
              Select Payment Gateway
            </label>
            <div className="grid grid-cols-3 gap-3 text-xs font-bold">
              {[
                { id: 'RAZORPAY', label: 'Razorpay UPI / Cards' },
                { id: 'STRIPE', label: 'Stripe Global' },
                { id: 'NEX_WALLET', label: 'NexWallet (₹450)' }
              ].map((pm) => (
                <button
                  key={pm.id}
                  onClick={() => setPaymentMethod(pm.id)}
                  className={`p-3 rounded-2xl border text-center transition-all cursor-pointer ${
                    paymentMethod === pm.id
                      ? 'bg-[#00e676]/20 border-[#00e676] text-[#00e676]'
                      : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                  }`}
                >
                  <CreditCard className="w-4 h-4 mx-auto mb-1" />
                  <span>{pm.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Complete Payment Button */}
          <div className="pt-2">
            <button
              onClick={handleCompletePayment}
              disabled={isProcessing}
              className="w-full py-4 rounded-2xl bg-[#00e676] text-slate-950 font-black text-sm shadow-emerald-glow hover:scale-102 transition-all flex items-center justify-center space-x-2 cursor-pointer disabled:opacity-50"
            >
              {isProcessing ? (
                <span>Processing Transaction on {paymentMethod}...</span>
              ) : (
                <>
                  <span>Pay ₹{totalAmount} & Place Order</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
