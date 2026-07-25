import { create } from 'zustand';

export const useUIStore = create((set) => ({
  isSidebarOpen: false,
  isCartDrawerOpen: false,
  toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
  setSidebarOpen: (isOpen) => set({ isSidebarOpen: isOpen }),
  toggleCartDrawer: () => set((state) => ({ isCartDrawerOpen: !state.isCartDrawerOpen })),
  setCartDrawerOpen: (isOpen) => set({ isCartDrawerOpen: isOpen }),
}));
