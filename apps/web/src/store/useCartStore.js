import { create } from 'zustand';
import { PRODUCTS } from '../data/mockData';

export const useCartStore = create((set, get) => ({
  items: [],
  wishlist: ['prod-1', 'prod-3'],
  isCartOpen: false,
  isAiModalOpen: false,
  isGamificationOpen: false,

  isOptimizing: false,
  optimizationResult: null,

  setCartOpen: (isOpen) => set({ isCartOpen: isOpen }),
  setAiModalOpen: (isOpen) => set({ isAiModalOpen: isOpen }),
  setGamificationOpen: (isOpen) => set({ isGamificationOpen: isOpen }),

  addItem: (product, quantity = 1) => {
    const current = get().items;
    const existing = current.find((item) => item.product.id === product.id);

    if (existing) {
      set({
        items: current.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      });
    } else {
      set({ items: [...current, { product, quantity }] });
    }
  },

  updateQuantity: (productId, quantity) => {
    const current = get().items;
    if (quantity <= 0) {
      set({ items: current.filter((i) => i.product.id !== productId) });
    } else {
      set({
        items: current.map((i) =>
          i.product.id === productId ? { ...i, quantity } : i
        )
      });
    }
  },

  clearCart: () => set({ items: [], optimizationResult: null }),

  toggleWishlist: (productId) => {
    const current = get().wishlist;
    if (current.includes(productId)) {
      set({ wishlist: current.filter((id) => id !== productId) });
    } else {
      set({ wishlist: [...current, productId] });
    }
  }
}));
