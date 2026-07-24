import React, { useState } from 'react';
import { Navbar } from './components/navbar/Navbar';
import { HeroSection } from './components/hero/HeroSection';
import { ProductCard } from './components/product/ProductCard';
import { SmartCartDrawer } from './components/cart/SmartCartDrawer';
import { AIAssistantWidget } from './components/ai/AIAssistantWidget';
import { QuickViewModal } from './components/product/QuickViewModal';
import { LiveDeliveryTracker } from './components/delivery/LiveDeliveryTracker';
import { GamificationModal } from './components/gamification/GamificationModal';
import { CheckoutModal } from './components/checkout/CheckoutModal';
import { UserDashboard } from './pages/UserDashboard';
import { AdminDashboard } from './pages/AdminDashboard';
import { PRODUCTS, CATEGORIES, MOCK_RECIPES } from './data/mockData';
import { Product } from '@nexcart/types';
import { Sparkles, ShieldCheck, Truck, Leaf, Heart, ArrowRight } from 'lucide-react';
import { useCartStore } from './store/useCartStore';

export function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  
  const [currentView, setCurrentView] = useState<'shop' | 'dashboard' | 'admin'>('shop');
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isLiveTrackerOpen, setIsLiveTrackerOpen] = useState(false);

  const { setAiModalOpen, setGamificationOpen } = useCartStore();

  // Filter products by category & search query
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory = selectedCategory ? product.categoryId === selectedCategory : true;
    const matchesSearch = searchQuery
      ? product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (product.recipeTags && product.recipeTags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())))
      : true;
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#0d0f17] text-slate-100 selection:bg-emerald-500 selection:text-slate-950">
      
      {/* Route Views: Admin vs Dashboard vs Shop */}
      {currentView === 'admin' ? (
        <AdminDashboard onBackToShop={() => setCurrentView('shop')} />
      ) : currentView === 'dashboard' ? (
        <UserDashboard
          onBackToShop={() => setCurrentView('shop')}
          onOpenLiveTracker={() => setIsLiveTrackerOpen(true)}
        />
      ) : (
        <>
          {/* Main Navigation */}
          <Navbar
            onSearchChange={setSearchQuery}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onOpenAdmin={() => setCurrentView('admin')}
            onOpenDashboard={() => setCurrentView('dashboard')}
          />

          {/* Hero Banner Section */}
          <HeroSection onSearchQuery={(q) => setSearchQuery(q)} />

          {/* Main Shop Catalog Container */}
          <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
            
            {/* Section 1: Department Chips Grid */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-white font-heading">
                    Explore Departments
                  </h2>
                  <p className="text-xs text-slate-400">Pesticide-free organic vegetables, dairy & artisanal bread</p>
                </div>
                {selectedCategory !== null && (
                  <button
                    onClick={() => setSelectedCategory(null)}
                    className="text-xs text-emerald-400 font-bold hover:underline cursor-pointer"
                  >
                    Reset Filter ×
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                {CATEGORIES.map((cat) => (
                  <div
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`group p-3.5 rounded-3xl border transition-all cursor-pointer flex flex-col justify-between space-y-2 ${
                      selectedCategory === cat.id
                        ? 'bg-gradient-to-b from-emerald-950 to-slate-900 border-emerald-500 shadow-emerald-glow'
                        : 'bg-slate-900/80 border-slate-800/80 hover:border-slate-700 hover:bg-slate-800/80'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-2xl">{cat.icon}</span>
                      <span className="text-[10px] text-slate-500 font-mono">{cat.itemCount} Items</span>
                    </div>

                    <div>
                      <h3 className="text-xs font-bold text-slate-200 group-hover:text-emerald-400 transition-colors">
                        {cat.name}
                      </h3>
                      <p className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">{cat.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 2: Products Catalog Grid */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-white font-heading flex items-center space-x-2">
                    <span>
                      {selectedCategory
                        ? CATEGORIES.find((c) => c.id === selectedCategory)?.name
                        : '🔥 Trending 10-Minute Grocery Picks'}
                    </span>
                    <span className="text-xs bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-500/30">
                      {filteredProducts.length} Products
                    </span>
                  </h2>
                  <p className="text-xs text-slate-400">Guaranteed farm fresh within 2 hours of harvesting</p>
                </div>
              </div>

              {filteredProducts.length === 0 ? (
                <div className="text-center py-16 bg-slate-900/50 rounded-3xl border border-slate-800 space-y-3">
                  <div className="text-3xl">🔍</div>
                  <h3 className="text-base font-bold text-slate-200">No matching products found</h3>
                  <p className="text-xs text-slate-400">Try searching for "spinach", "milk", or "sourdough"</p>
                  <button
                    onClick={() => { setSearchQuery(''); setSelectedCategory(null); }}
                    className="px-4 py-2 bg-emerald-500 text-slate-950 font-bold text-xs rounded-xl cursor-pointer"
                  >
                    Clear Search Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                  {filteredProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onQuickView={(p) => setQuickViewProduct(p)}
                    />
                  ))}
                </div>
              )}
            </section>

            {/* Section 3: AI Recipe Generator Banner */}
            <section className="bg-gradient-to-r from-emerald-950/80 via-slate-900 to-teal-950/80 rounded-3xl p-6 sm:p-8 border border-emerald-500/40 relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 shadow-organic-lg">
              <div className="space-y-3 max-w-xl">
                <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 text-xs font-bold border border-emerald-500/40">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>NexBot Meal Planner & Recipe Cart</span>
                </div>

                <h3 className="text-2xl font-black text-white font-heading">
                  Cook Café-Style Meals with 1-Click Recipe Carts
                </h3>

                <p className="text-xs text-slate-300 leading-relaxed">
                  Select recipes like <em>"Superfood Power Spinach Salad"</em> and our AI engine automatically populates exact ingredient quantities in your Smart Cart.
                </p>

                <button
                  onClick={() => setAiModalOpen(true)}
                  className="px-5 py-3 rounded-2xl bg-emerald-500 text-slate-950 font-black text-xs shadow-emerald-glow hover:scale-105 transition-all flex items-center space-x-2 cursor-pointer"
                >
                  <span>Open Recipe Assistant</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="w-full md:w-72 bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3 shrink-0">
                <div className="text-xs font-bold text-amber-300">👨‍🍳 Featured Recipe of the Day</div>
                <div className="flex items-center space-x-3">
                  <img
                    src={MOCK_RECIPES[0].imageUrl}
                    alt={MOCK_RECIPES[0].title}
                    className="w-14 h-14 rounded-xl object-cover"
                  />
                  <div>
                    <h4 className="text-xs font-bold text-white line-clamp-1">{MOCK_RECIPES[0].title}</h4>
                    <p className="text-[10px] text-slate-400">⏱️ {MOCK_RECIPES[0].prepTimeMinutes} Mins • 4 Ingredients</p>
                  </div>
                </div>
              </div>
            </section>

          </main>

          {/* Footer */}
          <footer className="border-t border-slate-800/80 bg-slate-950 pt-12 pb-8 mt-16 text-slate-400 text-xs">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="space-y-3">
                <div className="font-extrabold text-2xl text-emerald-400 font-heading">NexCart</div>
                <p className="text-slate-400 leading-relaxed">
                  Shopping Smarter, Delivered Faster. Next-generation AI grocery commerce inspired by Series-A startup standards.
                </p>
              </div>

              <div>
                <h4 className="font-bold text-white mb-3">Departments</h4>
                <ul className="space-y-2">
                  <li><a href="#" onClick={() => setSelectedCategory('fresh-produce')} className="hover:text-emerald-400">Farm Fresh Produce</a></li>
                  <li><a href="#" onClick={() => setSelectedCategory('dairy-breakfast')} className="hover:text-emerald-400">A2 Dairy & Breakfast</a></li>
                  <li><a href="#" onClick={() => setSelectedCategory('organic-farm')} className="hover:text-emerald-400">Organic Superfoods</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-white mb-3">AI Platform</h4>
                <ul className="space-y-2">
                  <li><button onClick={() => setAiModalOpen(true)} className="hover:text-amber-400">NexBot Shopping Copilot</button></li>
                  <li><button onClick={() => setGamificationOpen(true)} className="hover:text-amber-400">Spin & Win Rewards</button></li>
                  <li><button onClick={() => setCurrentView('admin')} className="hover:text-emerald-400">Admin Telemetry Radar</button></li>
                </ul>
              </div>

              <div>
                <h4 className="font-bold text-white mb-3">10-Minute Express Guarantee</h4>
                <p className="text-slate-400 leading-relaxed">
                  Darkstores located across Indiranagar, Koramangala, Bellandur & HSR Layout, Bengaluru.
                </p>
              </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 mt-8 border-t border-slate-900 text-center text-slate-500 text-[11px]">
              © 2026 NexCart Inc. All Rights Reserved. Built with Next.js 15, React 19, TypeScript & Tailwind CSS.
            </div>
          </footer>
        </>
      )}

      {/* Global Drawers & Modals */}
      <SmartCartDrawer
        onProceedToCheckout={() => setIsCheckoutOpen(true)}
      />

      <AIAssistantWidget />

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />

      {isCheckoutOpen && (
        <CheckoutModal
          onClose={() => setIsCheckoutOpen(false)}
          onOrderSuccess={() => {
            setIsCheckoutOpen(false);
            setIsLiveTrackerOpen(true);
          }}
        />
      )}

      {isLiveTrackerOpen && (
        <LiveDeliveryTracker onClose={() => setIsLiveTrackerOpen(false)} />
      )}

      <GamificationModal />
    </div>
  );
}
