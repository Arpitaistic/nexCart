import React from 'react';
import Link from 'next/link';
import { Store, ShoppingBag, BarChart3, Settings, LogOut } from 'lucide-react';

export default function SellerLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-nc-neutral-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-nc-neutral-200 flex flex-col hidden lg:flex">
        <div className="p-6">
          <span className="font-display text-2xl font-bold tracking-tight text-nc-ink-green">Seller Hub</span>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          <Link href="/seller" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-nc-neutral-100 transition-colors text-nc-neutral-700">
            <BarChart3 className="h-5 w-5" />
            <span>Overview</span>
          </Link>
          <Link href="/seller/products" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-nc-neutral-100 transition-colors text-nc-neutral-700">
            <Store className="h-5 w-5" />
            <span>My Products</span>
          </Link>
          <Link href="/seller/orders" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-nc-neutral-100 transition-colors text-nc-neutral-700">
            <ShoppingBag className="h-5 w-5" />
            <span>Orders</span>
          </Link>
        </nav>
        <div className="p-4 border-t border-nc-neutral-200">
          <Link href="/seller/settings" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-nc-neutral-100 transition-colors text-nc-neutral-700 mb-2">
            <Settings className="h-5 w-5" />
            <span>Settings</span>
          </Link>
          <button className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-nc-signal-coral hover:text-white w-full transition-colors text-left text-nc-neutral-700">
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 bg-white border-b border-nc-neutral-200 flex items-center px-6 lg:hidden">
          <span className="font-display text-xl font-bold text-nc-ink-green tracking-tight">Seller Hub</span>
        </header>
        <div className="flex-1 overflow-y-auto p-6">
          {children}
        </div>
      </main>
    </div>
  );
}
