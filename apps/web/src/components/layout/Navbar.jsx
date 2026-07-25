'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ShoppingBag, Search, User, Menu } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useCartStore } from '@/store/cartStore';
import { useUIStore } from '@/store/uiStore';

export function Navbar() {
  const [mounted, setMounted] = useState(false);
  const subtotal = useCartStore((state) => state.subtotal);
  const totalItems = useCartStore((state) => state.totalItems);
  const setCartDrawerOpen = useUIStore((state) => state.setCartDrawerOpen);

  useEffect(() => {
    setMounted(true);
  }, []);
  return (
    <header className="sticky top-0 z-header w-full border-b border-nc-neutral-200 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between gap-4">
        {/* Mobile Menu & Logo */}
        <div className="flex items-center gap-4 lg:w-1/4">
          <Button variant="ghost" size="icon" className="lg:hidden">
            <Menu className="h-5 w-5" />
          </Button>
          <Link href="/" className="flex items-center gap-2">
            <span className="font-display text-2xl font-bold text-nc-ink-green tracking-tight">NexCart</span>
          </Link>
        </div>

        {/* Search Bar - Hidden on mobile, visible on lg+ */}
        <div className="hidden lg:flex flex-1 max-w-xl">
          <div className="relative w-full group">
            <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-nc-neutral-400 group-focus-within:text-nc-ink-green transition-colors">
              <Search className="h-4 w-4" />
            </div>
            <Input 
              type="search" 
              placeholder="Search for groceries, veggies, electronics..." 
              className="pl-10 bg-nc-neutral-50 border-transparent focus:bg-white rounded-full h-11"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-2 lg:w-1/4">
          <Button variant="ghost" size="sm" className="hidden lg:flex text-sm font-semibold">
            Login
          </Button>
          <Button variant="ghost" size="icon" className="hidden lg:flex text-nc-neutral-600">
            <User className="h-5 w-5" />
          </Button>
          <Button 
            variant="primary" 
            className="rounded-full px-5 h-11 gap-2 shadow-nc-shadow-1 relative"
            onClick={() => setCartDrawerOpen(true)}
          >
            <ShoppingBag className="h-4 w-4" />
            <span className="font-bold hidden sm:inline">₹{mounted ? subtotal : 0}</span>
            {mounted && totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-nc-signal-coral text-white text-[10px] font-bold h-5 w-5 rounded-full flex items-center justify-center border-2 border-white">
                {totalItems}
              </span>
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
