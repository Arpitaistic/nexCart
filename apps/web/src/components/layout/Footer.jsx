import React from 'react';
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-nc-neutral-900 text-nc-neutral-300 py-12 mt-auto">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <Link href="/" className="flex items-center gap-2 mb-4">
            <span className="font-display text-2xl font-bold text-white tracking-tight">NexCart</span>
          </Link>
          <p className="text-sm">
            Quick-commerce reimagined. Delivering fresh groceries and essentials in minutes, powered by AI.
          </p>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Categories</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/category/fruits" className="hover:text-white transition-colors">Fruits & Vegetables</Link></li>
            <li><Link href="/category/dairy" className="hover:text-white transition-colors">Dairy & Bakery</Link></li>
            <li><Link href="/category/snacks" className="hover:text-white transition-colors">Snacks & Beverages</Link></li>
            <li><Link href="/category/meat" className="hover:text-white transition-colors">Meat & Seafood</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Company</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link href="/careers" className="hover:text-white transition-colors">Careers</Link></li>
            <li><Link href="/seller" className="hover:text-white transition-colors">Become a Seller</Link></li>
            <li><Link href="/delivery" className="hover:text-white transition-colors">Become a Rider</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-semibold mb-4">Legal</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link></li>
            <li><Link href="/refunds" className="hover:text-white transition-colors">Refund Policy</Link></li>
            <li><Link href="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-8 border-t border-nc-neutral-800 text-sm text-center">
        &copy; {new Date().getFullYear()} NexCart Inc. All rights reserved.
      </div>
    </footer>
  );
}
