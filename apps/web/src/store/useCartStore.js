import { create } from 'zustand';
import { Product, CartItem, SmartCartOptimization } from '@nexcart/types';
import { PRODUCTS } from '../data/mockData';

interface CartState {
  items: CartItem[];
  wishlist: string[]; // product IDs
  isCartOpen: boolean;
  isAiModalOpen: boolean;
  isGamificationOpen: boolean;
  isOptimizing: boolean;
  optimizationResult: SmartCartOptimization | null;
  
  // Actions
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  setCartOpen: (open: boolean) => void;
  setAiModalOpen: (open: boolean) => void;
  setGamificationOpen: (open: boolean) => void;
  
  // Signature AI Optimizer
  runSmartOptimization: () => void;
  applySwap: (swapFromId: string, swapToProduct: Product) => void;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [
    { product: PRODUCTS[0], quantity: 2, addedAt: new Date().toISOString() },
    { product: PRODUCTS[1], quantity: 1, addedAt: new Date().toISOString() },
    { product: PRODUCTS[3], quantity: 1, addedAt: new Date().toISOString() }
  ],
  wishlist: ['prod-3', 'prod-6'],
  isCartOpen: false,
  isAiModalOpen: false,
  isGamificationOpen: false,
  isOptimizing: false,
  optimizationResult: null,

  addItem: (product, quantity = 1) => {
    set((state) => {
      const existing = state.items.find((item) => item.product.id === product.id);
      if (existing) {
        return {
          items: state.items.map((item) =>
            item.product.id === product.id
              ? { ...item, quantity: item.quantity + quantity }
              : item
          ),
        };
      }
      return {
        items: [...state.items, { product, quantity, addedAt: new Date().toISOString() }],
      };
    });
  },

  removeItem: (productId) => {
    set((state) => ({
      items: state.items.filter((item) => item.product.id !== productId),
    }));
  },

  updateQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      get().removeItem(productId);
      return;
    }
    set((state) => ({
      items: state.items.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      ),
    }));
  },

  clearCart: () => set({ items: [] }),

  toggleWishlist: (productId) => {
    set((state) => {
      const exists = state.wishlist.includes(productId);
      return {
        wishlist: exists
          ? state.wishlist.filter((id) => id !== productId)
          : [...state.wishlist, productId],
      };
    });
  },

  setCartOpen: (open) => set({ isCartOpen: open }),
  setAiModalOpen: (open) => set({ isAiModalOpen: open }),
  setGamificationOpen: (open) => set({ isGamificationOpen: open }),

  runSmartOptimization: () => {
    set({ isOptimizing: true });
    
    // Simulate AI computation delay
    setTimeout(() => {
      const currentItems = get().items;
      const originalTotal = currentItems.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      );

      // Generate smart swaps & coupon savings
      const swaps = [
        {
          from: PRODUCTS[3], // Sourdough
          to: PRODUCTS[0], // Baby Spinach
          reason: 'Boost Iron & Fiber by 400% while cutting 150 Calories',
          savings: 75,
          healthGain: '+35 Health Points'
        }
      ];

      const discount = Math.round(originalTotal * 0.15); // 15% Smart Coupon
      const optimizedTotal = Math.max(0, originalTotal - discount);

      set({
        isOptimizing: false,
        optimizationResult: {
          originalTotal,
          optimizedTotal,
          totalSavings: discount + 75,
          savingsScore: 94,
          nutritionScore: 92,
          carbonScore: 96,
          freshnessScore: 98,
          suggestedSwaps: swaps,
          unlockedCoupons: [
            {
              code: 'NEXAI15',
              discountAmount: discount,
              description: 'AI Smart Bundle 15% Instant Savings'
            }
          ],
          bulkSavingsTip: 'Add 1 more Farm Milk to unlock free 10-Minute Express Delivery!',
          wasteReductionTip: 'Your spinach expires in 5 days. We auto-scheduled a smoothie recipe alert!'
        }
      });
    }, 800);
  },

  applySwap: (swapFromId, swapToProduct) => {
    set((state) => {
      const itemToSwap = state.items.find((i) => i.product.id === swapFromId);
      const qty = itemToSwap ? itemToSwap.quantity : 1;
      const filtered = state.items.filter((i) => i.product.id !== swapFromId);
      return {
        items: [...filtered, { product: swapToProduct, quantity: qty, addedAt: new Date().toISOString() }],
        optimizationResult: null
      };
    });
  }
}));
