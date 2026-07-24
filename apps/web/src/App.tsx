import React, { useState, useEffect } from 'react';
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
import { Sparkles, ArrowRight, Clock, Zap, Tag, Flame, RefreshCw } from 'lucide-react';
import { useCartStore } from './store/useCartStore';
import { apiService } from './services/api';

export function App() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  
  const [currentView, setCurrentView] = useState<'shop' | 'dashboard' | 'admin'>('shop');
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isLiveTrackerOpen, setIsLiveTrackerOpen] = useState(false);

  const [productsList, setProductsList] = useState<Product[]>(PRODUCTS);
  const [isLoadingApi, setIsLoadingApi] = useState(false);

  const { setAiModalOpen, setGamificationOpen } = useCartStore();

  // REAL API FETCH: Query backend API on category or search change
  useEffect(() => {
    let isMounted = true;
    setIsLoadingApi(true);

    apiService.getProducts(selectedCategory, searchQuery)
      .then((data) => {
        if (isMounted && data) {
          setProductsList(data);
        }
      })
      .finally(() => {
        if (isMounted) setIsLoadingApi(false);
      });

    return () => {
      isMounted = false;
    };
  }, [selectedCategory, searchQuery]);

  // Flash Sale Real-Time Ticking Countdown Timer
  const [flashSeconds, setFlashSeconds] = useState(8076);
  useEffect(() => {
    const timer = setInterval(() => {
      setFlashSeconds((prev) => (prev > 0 ? prev - 1 : 8000));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const flashHours = Math.floor(flashSeconds / 3600);
  const flashMins = Math.floor((flashSeconds % 3600) / 60);
  const flashSecs = flashSeconds % 60;
  const formattedFlashTimer = `${flashHours.toString().padStart(2, '0')}h : ${flashMins.toString().padStart(2, '0')}m : ${flashSecs.toString().padStart(2, '0')}s`;

  return (
    <div className="min-h-screen bg-[#f5f2eb] text-slate-900 selection:bg-[#0f4c3a] selection:text-white">
      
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
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 font-heading">
                    Explore Departments
                  </h2>
                  <p className="text-xs text-slate-600 font-semibold">Pesticide-free organic vegetables, dairy & artisanal sourdough</p>
                </div>
                {selectedCategory !== null && (
                  <button
                    onClick={() => setSelectedCategory(null)}
                    className="text-xs text-[#0f4c3a] font-black hover:underline cursor-pointer"
                  >
                    Reset Filter ×
                  </button>
                )}
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3.5">
                {CATEGORIES.map((cat) => (
                  <div
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`group p-4 rounded-3xl border transition-all cursor-pointer flex flex-col justify-between space-y-2 ${
                      selectedCategory === cat.id
                        ? 'bg-[#0f4c3a] text-white border-[#0f4c3a] shadow-forest-btn'
                        : 'bg-white border-slate-200/90 hover:border-[#0f4c3a]/60 hover:shadow-editorial-card'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-3xl">{cat.icon}</span>
                      <span className={`text-[10px] font-bold font-mono ${selectedCategory === cat.id ? 'text-emerald-200' : 'text-slate-400'}`}>
                        {cat.itemCount} Items
                      </span>
                    </div>

                    <div>
                      <h3 className={`text-xs font-extrabold transition-colors ${selectedCategory === cat.id ? 'text-white' : 'text-slate-900 group-hover:text-[#0f4c3a]'}`}>
                        {cat.name}
                      </h3>
                      <p className={`text-[10px] line-clamp-1 mt-0.5 font-medium ${selectedCategory === cat.id ? 'text-emerald-100' : 'text-slate-500'}`}>
                        {cat.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Real-time Flash Sale Countdown Bar */}
            <section className="bg-gradient-to-r from-[#0f4c3a] via-[#0b3c2d] to-[#0f4c3a] rounded-3xl p-4 text-white font-black flex flex-col sm:flex-row items-center justify-between gap-4 shadow-forest-btn">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center font-black">
                  <Flame className="w-6 h-6 fill-slate-950" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-wider text-amber-300 font-extrabold">⚡ TODAY'S REAL-TIME FLASH SALE</div>
                  <div className="text-base text-white font-extrabold">Flat 25% OFF Organic Hydroponic Greens & A2 Cow Milk</div>
                </div>
              </div>

              <div className="flex items-center space-x-2 bg-slate-950 text-amber-300 px-4 py-2 rounded-2xl font-mono text-xs font-extrabold shadow-md">
                <Clock className="w-4 h-4 text-amber-400 animate-pulse" />
                <span>Ends in: {formattedFlashTimer}</span>
              </div>
            </section>

            {/* Section 2: Products Catalog Grid with Real API Data */}
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl sm:text-2xl font-black text-slate-900 font-heading flex items-center space-x-2">
                    <span>
                      {selectedCategory
                        ? CATEGORIES.find((c) => c.id === selectedCategory)?.name
                        : '🔥 Trending 10-Minute Grocery Picks'}
                    </span>
                    <span className="text-xs bg-[#0f4c3a]/10 text-[#0f4c3a] px-2.5 py-0.5 rounded-full border border-[#0f4c3a]/20 font-bold">
                      {productsList.length} Products
                    </span>
                  </h2>
                  <p className="text-xs text-slate-600 font-semibold">Live inventory connected to Express API server at localhost:5000</p>
                </div>

                {isLoadingApi && (
                  <div className="flex items-center space-x-1.5 text-xs text-[#0f4c3a] font-bold animate-pulse">
                    <RefreshCw className="w-4 h-4 animate-spin" />
                    <span>Querying Express API...</span>
                  </div>
                )}
              </div>

              {productsList.length === 0 ? (
                <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 space-y-3 shadow-xs">
                  <div className="text-3xl">🔍</div>
                  <h3 className="text-base font-bold text-slate-900">No matching products found</h3>
                  <p className="text-xs text-slate-500">Try searching for "spinach", "milk", or "sourdough"</p>
                  <button
                    onClick={() => { setSearchQuery(''); setSelectedCategory(null); }}
                    className="px-4 py-2 bg-[#0f4c3a] text-white font-black text-xs rounded-xl cursor-pointer"
                  >
                    Clear Search Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                  {productsList.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      onQuickView={(p) => setQuickViewProduct(p)}
                    />
                  ))}
                </div>
              )}
            </section>

            {/* Editorial Marketing Banner Section */}
            <section className="relative rounded-3xl overflow-hidden shadow-editorial-hover border border-slate-200/90 bg-white grid grid-cols-1 md:grid-cols-12 items-center">
              <div className="md:col-span-7 p-6 sm:p-8 space-y-4">
                <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-[#0f4c3a]/10 text-[#0f4c3a] text-xs font-black border border-[#0f4c3a]/30">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Series-A Startup Special</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-black text-slate-900 font-heading leading-tight">
                  The Whole Store. One Tap Away.
                </h3>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-semibold">
                  Our signature 1-Click AI Optimizer automatically substitutes over-priced brand items with farm-fresh organic alternatives, saving an average of ₹180 per order while boosting your Health Score!
                </p>

                <div className="pt-2 flex items-center space-x-4">
                  <button
                    onClick={() => setAiModalOpen(true)}
                    className="px-6 py-3.5 rounded-2xl bg-[#0f4c3a] hover:bg-[#0b3c2d] text-white font-black text-xs shadow-forest-btn hover:scale-105 transition-all flex items-center space-x-2 cursor-pointer"
                  >
                    <span>Try 1-Click AI Optimizer</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="md:col-span-5 relative h-64 md:h-full bg-slate-100 min-h-[240px]">
                <img
                  src="/sky_blue_quality_banner.jpg"
                  alt="Quality You Can Trust Banner"
                  className="w-full h-full object-cover"
                />
              </div>
            </section>

          </main>

          {/* Footer */}
          <footer className="border-t border-slate-300/80 bg-white pt-12 pb-8 mt-16 text-slate-600 text-xs">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="space-y-3">
                <div className="font-black text-2xl text-[#0f4c3a] font-heading">NexCart</div>
                <p className="text-slate-500 leading-relaxed font-semibold">
                  Groceries Home Delivery. Spend Smart, Save Smarter. Next-generation AI grocery commerce.
                </p>
              </div>

              <div>
                <h4 className="font-extrabold text-slate-900 mb-3 uppercase tracking-wider">Departments</h4>
                <ul className="space-y-2 font-semibold">
                  <li><a href="#" onClick={() => setSelectedCategory('fresh-produce')} className="hover:text-[#0f4c3a]">Farm Fresh Produce</a></li>
                  <li><a href="#" onClick={() => setSelectedCategory('dairy-breakfast')} className="hover:text-[#0f4c3a]">A2 Dairy & Breakfast</a></li>
                  <li><a href="#" onClick={() => setSelectedCategory('organic-farm')} className="hover:text-[#0f4c3a]">Organic Superfoods</a></li>
                </ul>
              </div>

              <div>
                <h4 className="font-extrabold text-slate-900 mb-3 uppercase tracking-wider">AI Platform</h4>
                <ul className="space-y-2 font-semibold">
                  <li><button onClick={() => setAiModalOpen(true)} className="hover:text-amber-700">NexBot RAG AI Assistant</button></li>
                  <li><button onClick={() => setGamificationOpen(true)} className="hover:text-amber-700">Spin & Win Rewards</button></li>
                  <li><button onClick={() => setCurrentView('admin')} className="hover:text-[#0f4c3a]">Admin Telemetry Radar</button></li>
                </ul>
              </div>

              <div>
                <h4 className="font-extrabold text-slate-900 mb-3 uppercase tracking-wider">10-Minute Express Guarantee</h4>
                <p className="text-slate-500 leading-relaxed font-semibold">
                  Darkstores located across Indiranagar, Koramangala, Bellandur & HSR Layout, Bengaluru.
                </p>
              </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 mt-8 border-t border-slate-100 text-center text-slate-400 text-[11px] font-bold">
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
