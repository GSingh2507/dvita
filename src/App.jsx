import React from 'react';
import { DvitaProvider, useDvita } from './context/DvitaContext';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { MobileNav } from './components/layout/MobileNav';

import { Hero } from './components/home/Hero';
import { CategoryGrid } from './components/home/CategoryGrid';
import { SunEditSection } from './components/home/SunEditSection';
import { ShopTheLook } from './components/home/ShopTheLook';
import { WornByDvita } from './components/home/WornByDvita';

import { ProductCard } from './components/catalog/ProductCard';
import { FilterDrawer } from './components/catalog/FilterDrawer';
import { CompareDrawer } from './components/catalog/CompareDrawer';
import { ProductDetailModal } from './components/catalog/ProductDetailModal';

import { VirtualTryOnModal } from './components/ai/VirtualTryOnModal';
import { AiStylistModal } from './components/ai/AiStylistModal';
import { FaceShapeModal } from './components/ai/FaceShapeModal';
import { SmartSearchModal } from './components/ai/SmartSearchModal';

import { StoreLocatorModal } from './components/retail/StoreLocatorModal';
import { QrScannerModal } from './components/retail/QrScannerModal';
import { SmartMirrorView } from './components/retail/SmartMirrorView';

import { CartDrawer } from './components/checkout/CartDrawer';
import { CheckoutModal } from './components/checkout/CheckoutModal';
import { OrderTrackerModal } from './components/checkout/OrderTrackerModal';

import { CustomerDashboard } from './components/account/CustomerDashboard';
import { AskFriendModal } from './components/account/AskFriendModal';
import { AdminDashboard } from './components/admin/AdminDashboard';

import { Filter, SlidersHorizontal, Sparkles } from 'lucide-react';

const MainContent = () => {
  const { activeView, products, filters, setFilters, setActiveModal } = useDvita();

  // Filter Catalog Products
  const filteredProducts = products.filter(p => {
    if (filters.category !== 'ALL' && p.category !== filters.category) return false;
    if (filters.gender !== 'ALL' && p.gender !== filters.gender && p.gender !== 'Unisex') return false;
    if (filters.shape !== 'ALL' && p.frameShape !== filters.shape) return false;
    if (filters.faceShape !== 'ALL' && !p.faceShapeMatch.includes(filters.faceShape)) return false;
    if (p.price > filters.priceMax) return false;
    if (filters.polarisedOnly && !p.isPolarised) return false;
    if (filters.searchQuery) {
      const q = filters.searchQuery.toLowerCase();
      const matchName = p.name.toLowerCase().includes(q);
      const matchDesc = p.description.toLowerCase().includes(q);
      const matchCat = p.category.toLowerCase().includes(q);
      const matchShape = p.frameShape.toLowerCase().includes(q);
      if (!matchName && !matchDesc && !matchCat && !matchShape) return false;
    }
    return true;
  });

  if (activeView === 'smartMirror') {
    return <SmartMirrorView />;
  }

  if (activeView === 'admin') {
    return (
      <div className="min-h-screen bg-[#0D0D0D]">
        <AdminDashboard />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#0D0D0D] flex flex-col justify-between selection:bg-[#C8A97E] selection:text-white">
      <div>
        <Header />
        
        {/* HOMEPAGE EDITORIAL SECTIONS */}
        <Hero />
        <CategoryGrid />
        <SunEditSection />

        {/* MASTER CATALOG LISTING SECTION */}
        <section id="catalog-section" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-[#0D0D0D]/10 pb-6 gap-4">
            <div>
              <span className="text-xs font-mono text-[#C8A97E] tracking-widest uppercase font-bold block mb-1">
                THE COMPLETE COLLECTION ({filteredProducts.length} FRAMES)
              </span>
              <h2 className="font-editorial text-3xl sm:text-4xl font-black text-[#0D0D0D]">
                {filters.category === 'ALL' ? 'All Eyewear' : filters.category}
              </h2>
            </div>

            {/* Filter Controls & AI Quick Triggers */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setActiveModal('aiStylist')}
                className="px-4 py-2 rounded-full bg-[#C8A97E]/15 text-[#8C6D42] border border-[#C8A97E]/40 font-mono text-xs font-bold hover:bg-[#C8A97E] hover:text-black transition flex items-center space-x-1.5"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>AI STYLIST RECOMMENDATION</span>
              </button>

              <button
                onClick={() => setActiveModal('faceShape')}
                className="px-4 py-2 rounded-full bg-white border border-[#0D0D0D]/10 text-[#0D0D0D] font-mono text-xs font-bold hover:border-[#C8A97E] transition flex items-center space-x-1.5"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#C8A97E]" />
                <span>FACE SHAPE MATCH</span>
              </button>

              <button
                onClick={() => setActiveModal('filter')}
                className="px-5 py-2 rounded-full bg-[#0D0D0D] text-white font-mono text-xs font-bold uppercase tracking-widest hover:bg-[#C8A97E] hover:text-black transition flex items-center space-x-2 shadow-lg"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>FILTERS</span>
              </button>
            </div>
          </div>

          {/* Active Filter Chips */}
          {(filters.category !== 'ALL' || filters.shape !== 'ALL' || filters.faceShape !== 'ALL' || filters.polarisedOnly || filters.searchQuery) && (
            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
              <span className="text-gray-400">Active Filters:</span>
              {filters.category !== 'ALL' && (
                <span className="px-3 py-1 rounded-full bg-[#0D0D0D] text-white text-[10px] flex items-center font-bold">
                  {filters.category}
                  <button onClick={() => setFilters(f => ({ ...f, category: 'ALL' }))} className="ml-1.5">✕</button>
                </span>
              )}
              {filters.shape !== 'ALL' && (
                <span className="px-3 py-1 rounded-full bg-[#0D0D0D] text-white text-[10px] flex items-center font-bold">
                  Shape: {filters.shape}
                  <button onClick={() => setFilters(f => ({ ...f, shape: 'ALL' }))} className="ml-1.5">✕</button>
                </span>
              )}
              {filters.faceShape !== 'ALL' && (
                <span className="px-3 py-1 rounded-full bg-[#C8A97E] text-black text-[10px] flex items-center font-bold">
                  Face: {filters.faceShape}
                  <button onClick={() => setFilters(f => ({ ...f, faceShape: 'ALL' }))} className="ml-1.5">✕</button>
                </span>
              )}
              {filters.polarisedOnly && (
                <span className="px-3 py-1 rounded-full bg-black text-[#C8A97E] text-[10px] flex items-center font-bold">
                  Polarised Only
                  <button onClick={() => setFilters(f => ({ ...f, polarisedOnly: false }))} className="ml-1.5">✕</button>
                </span>
              )}
              <button
                onClick={() => setFilters({
                  category: "ALL", gender: "ALL", shape: "ALL", faceShape: "ALL", material: "ALL", priceMax: 15000, polarisedOnly: false, uvOnly: false, searchQuery: ""
                })}
                className="text-xs text-gray-500 hover:text-black underline ml-2"
              >
                Clear All
              </button>
            </div>
          )}

          {/* Catalog Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        <ShopTheLook />
        <WornByDvita />
      </div>

      <Footer />
      <MobileNav />

      {/* ALL INTERACTIVE MODALS */}
      <FilterDrawer />
      <CompareDrawer />
      <ProductDetailModal />
      <VirtualTryOnModal />
      <AiStylistModal />
      <FaceShapeModal />
      <SmartSearchModal />
      <StoreLocatorModal />
      <QrScannerModal />
      <CartDrawer />
      <CheckoutModal />
      <OrderTrackerModal />
      <CustomerDashboard />
      <AskFriendModal />
    </div>
  );
};

export default function App() {
  return (
    <DvitaProvider>
      <MainContent />
    </DvitaProvider>
  );
}
