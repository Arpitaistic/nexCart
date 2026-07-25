import React from 'react';
import Link from 'next/link';
import { User, Package, MapPin, Heart, Wallet, Settings } from 'lucide-react';

export default function UserLayout({ children }) {
  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <aside className="w-full md:w-64 flex-shrink-0">
          <div className="bg-white rounded-lg border border-nc-neutral-200 p-4 sticky top-24">
            <div className="mb-6 px-3">
              <h2 className="text-xl font-bold">My Account</h2>
            </div>
            <nav className="space-y-1">
              <Link href="/profile" className="flex items-center gap-3 px-3 py-2.5 rounded-md hover:bg-nc-neutral-50 transition-colors text-nc-neutral-700">
                <User className="h-5 w-5" />
                <span className="font-medium">Profile</span>
              </Link>
              <Link href="/profile/orders" className="flex items-center gap-3 px-3 py-2.5 rounded-md hover:bg-nc-neutral-50 transition-colors text-nc-neutral-700">
                <Package className="h-5 w-5" />
                <span className="font-medium">Orders</span>
              </Link>
              <Link href="/profile/addresses" className="flex items-center gap-3 px-3 py-2.5 rounded-md hover:bg-nc-neutral-50 transition-colors text-nc-neutral-700">
                <MapPin className="h-5 w-5" />
                <span className="font-medium">Addresses</span>
              </Link>
              <Link href="/profile/wishlist" className="flex items-center gap-3 px-3 py-2.5 rounded-md hover:bg-nc-neutral-50 transition-colors text-nc-neutral-700">
                <Heart className="h-5 w-5" />
                <span className="font-medium">Wishlist</span>
              </Link>
              <Link href="/profile/wallet" className="flex items-center gap-3 px-3 py-2.5 rounded-md hover:bg-nc-neutral-50 transition-colors text-nc-neutral-700">
                <Wallet className="h-5 w-5" />
                <span className="font-medium">Wallet</span>
              </Link>
              <Link href="/profile/settings" className="flex items-center gap-3 px-3 py-2.5 rounded-md hover:bg-nc-neutral-50 transition-colors text-nc-neutral-700">
                <Settings className="h-5 w-5" />
                <span className="font-medium">Settings</span>
              </Link>
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0">
          <div className="bg-white rounded-lg border border-nc-neutral-200 p-6 min-h-[500px]">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
