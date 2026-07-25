import React from 'react';
import Link from 'next/link';
import { LayoutDashboard, ShoppingCart, Users, Package, Settings, LogOut } from 'lucide-react';

export default function AdminLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-nc-neutral-50">
      {/* Sidebar */}
      <aside className="w-64 bg-nc-neutral-900 text-white flex flex-col hidden lg:flex">
        <div className="p-6">
          <span className="font-display text-2xl font-bold tracking-tight">NexCart Admin</span>
        </div>
        <nav className="flex-1 px-4 space-y-2">
          <Link href="/admin" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-nc-neutral-800 transition-colors">
            <LayoutDashboard className="h-5 w-5 text-nc-neutral-400" />
            <span>Dashboard</span>
          </Link>
          <Link href="/admin/orders" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-nc-neutral-800 transition-colors">
            <ShoppingCart className="h-5 w-5 text-nc-neutral-400" />
            <span>Orders</span>
          </Link>
          <Link href="/admin/products" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-nc-neutral-800 transition-colors">
            <Package className="h-5 w-5 text-nc-neutral-400" />
            <span>Products</span>
          </Link>
          <Link href="/admin/users" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-nc-neutral-800 transition-colors">
            <Users className="h-5 w-5 text-nc-neutral-400" />
            <span>Users</span>
          </Link>
        </nav>
        <div className="p-4 border-t border-nc-neutral-800">
          <Link href="/admin/settings" className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-nc-neutral-800 transition-colors mb-2">
            <Settings className="h-5 w-5 text-nc-neutral-400" />
            <span>Settings</span>
          </Link>
          <button className="flex items-center gap-3 px-3 py-2 rounded-md hover:bg-nc-signal-coral w-full transition-colors text-left">
            <LogOut className="h-5 w-5" />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <header className="h-16 bg-white border-b border-nc-neutral-200 flex items-center px-6 lg:hidden">
          <span className="font-display text-xl font-bold text-nc-ink-green tracking-tight">NexCart Admin</span>
        </header>
        <div className="flex-1 overflow-y-auto p-6">
          {children}
        </div>
      </main>
    </div>
  );
}
