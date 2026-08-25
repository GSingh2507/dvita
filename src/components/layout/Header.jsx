import React, { useState, useEffect } from 'react';
import { useDvita } from '../../context/DvitaContext';
import { Search, Heart, ShoppingBag, User, Sparkles, Scale, MapPin, QrCode, Monitor } from 'lucide-react';

export const Header = () => {
  const {
    activeView,
    setActiveView,
    setActiveModal,
    cart,
    wishlist,
    compareList,
    setFilters
  } = useDvita();

  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalCartCount = cart.reduce((sum, i) => sum + i.quantity, 0);

  const setCategoryFilter = (cat) => {
    setActiveView('storefront');
    setFilters(prev => ({ ...prev, category: cat }));
    const elem = document.getElementById('catalog-section');
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`sticky top-0 z-40 transition-all duration-300 ${
      isScrolled
        ? 'bg-[#F0F7FF]/95 backdrop-blur-md shadow-md border-b border-[#38BDF8]/20 py-3'
        : 'bg-[#F0F7FF] border-b border-[#0284C7]/10 py-4'
    }`}>
      {/* Top Notification Announcement Bar */}
      <div className="bg-[#0F172A] text-[#F0F7FF] text-[11px] font-sans py-1.5 px-4 text-center tracking-wider uppercase font-medium flex items-center justify-center space-x-3">
        <span>COMPLIMENTARY HOME TRY-ON & PAN-INDIA EXPRESS DELIVERY</span>
        <span className="hidden md:inline text-[#38BDF8]">•</span>
        <button
          onClick={() => setActiveModal('aiStylist')}
          className="hidden md:inline text-[#38BDF8] hover:underline font-bold"
        >
          TRY AI FRAME STYLIST →
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* BRAND WORDMARK */}
          <div className="flex items-center space-x-6">
            <button
              onClick={() => {
                setActiveView('storefront');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="text-left group focus:outline-none"
            >
              <span className="font-extrabold text-2xl sm:text-3xl tracking-[0.15em] text-[#0F172A] block leading-none">
                DVITA
              </span>
              <span className="text-[9px] font-semibold tracking-[0.2em] text-[#0284C7] uppercase block mt-0.5">
                SEE BETTER. LOOK BETTER.
              </span>
            </button>

            {/* Portal Switcher Selector */}
            <div className="hidden lg:flex items-center space-x-1 bg-[#E0F2FE] border border-[#0284C7]/20 rounded-full p-1 text-[11px]">
              <button
                onClick={() => setActiveView('storefront')}
                className={`px-3 py-1 rounded-full transition ${
                  activeView === 'storefront' ? 'bg-[#0284C7] text-white font-bold' : 'text-[#0F172A]/70 hover:text-[#0F172A]'
                }`}
              >
                Storefront
              </button>
              <button
                onClick={() => setActiveView('smartMirror')}
                className={`px-3 py-1 rounded-full transition flex items-center space-x-1 ${
                  activeView === 'smartMirror' ? 'bg-[#0369A1] text-white font-bold' : 'text-[#0F172A]/70 hover:text-[#0F172A]'
                }`}
              >
                <Monitor className="w-3 h-3" />
                <span>Smart Mirror Kiosk</span>
              </button>
              <button
                onClick={() => setActiveView('admin')}
                className={`px-3 py-1 rounded-full transition ${
                  activeView === 'admin' ? 'bg-[#0F172A] text-[#38BDF8] font-bold' : 'text-[#0F172A]/70 hover:text-[#0F172A]'
                }`}
              >
                DVITA Studio Admin
              </button>
            </div>
          </div>

          {/* DESKTOP CATEGORY NAVIGATION */}
          <nav className="hidden lg:flex items-center space-x-8 text-xs tracking-wider uppercase font-semibold text-[#0F172A]/80">
            <button
              onClick={() => setCategoryFilter('Sunglasses')}
              className="hover:text-[#0284C7] transition py-1 relative group"
            >
              Sunglasses
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#0284C7] transition-all group-hover:w-full"></span>
            </button>
            <button
              onClick={() => setCategoryFilter('Eyeglasses')}
              className="hover:text-[#0284C7] transition py-1 relative group"
            >
              Eyeglasses
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#0284C7] transition-all group-hover:w-full"></span>
            </button>
            <button
              onClick={() => setCategoryFilter('Kids')}
              className="hover:text-[#0284C7] transition py-1 relative group"
            >
              Kids
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#0284C7] transition-all group-hover:w-full"></span>
            </button>
            <button
              onClick={() => setCategoryFilter('Premium')}
              className="hover:text-[#0284C7] transition py-1 relative group text-[#0284C7] font-bold"
            >
              Premium Collection
              <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#0284C7] transition-all group-hover:w-full"></span>
            </button>
            <button
              onClick={() => setActiveModal('aiStylist')}
              className="flex items-center space-x-1.5 px-3.5 py-1 rounded-full bg-[#E0F2FE] text-[#0369A1] border border-[#0284C7]/30 hover:bg-[#0284C7] hover:text-white transition"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Stylist</span>
            </button>
          </nav>

          {/* UTILITY ACTIONS */}
          <div className="flex items-center space-x-4">
            {/* Smart NLP Search Trigger */}
            <button
              onClick={() => setActiveModal('search')}
              className="flex items-center space-x-2 bg-[#E0F2FE]/80 border border-[#0284C7]/20 px-3.5 py-1.5 rounded-full text-xs text-[#0F172A]/80 hover:border-[#0284C7] transition"
            >
              <Search className="w-3.5 h-3.5 text-[#0284C7]" />
              <span className="hidden sm:inline font-medium">Search frames...</span>
            </button>

            {/* Store Locator / QR Scanner */}
            <button
              onClick={() => setActiveModal('storeLocator')}
              className="p-2 text-[#0F172A]/80 hover:text-[#0284C7] transition hidden sm:block"
              title="Store Locator"
            >
              <MapPin className="w-4.5 h-4.5" />
            </button>

            <button
              onClick={() => setActiveModal('qrScanner')}
              className="p-2 text-[#0F172A]/80 hover:text-[#0284C7] transition hidden sm:block"
              title="Scan Frame QR"
            >
              <QrCode className="w-4.5 h-4.5" />
            </button>

            {/* Compare Drawer Trigger */}
            <button
              onClick={() => setActiveModal('compare')}
              className="p-2 text-[#0F172A]/80 hover:text-[#0284C7] transition relative"
              title="Compare Frames"
            >
              <Scale className="w-4.5 h-4.5" />
              {compareList.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#0284C7] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {compareList.length}
                </span>
              )}
            </button>

            {/* Wishlist */}
            <button
              onClick={() => setActiveModal('customerDashboard')}
              className="p-2 text-[#0F172A]/80 hover:text-[#0284C7] transition relative"
              title="Wishlist & Profile"
            >
              <Heart className="w-4.5 h-4.5" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#0F172A] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Drawer Trigger */}
            <button
              onClick={() => setActiveModal('cart')}
              className="p-2 text-[#0F172A]/80 hover:text-[#0284C7] transition relative"
              title="Cart"
            >
              <ShoppingBag className="w-4.5 h-4.5" />
              {totalCartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#0284C7] text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {totalCartCount}
                </span>
              )}
            </button>

            {/* Account Dashboard */}
            <button
              onClick={() => setActiveModal('customerDashboard')}
              className="p-2 text-[#0F172A]/80 hover:text-[#0284C7] transition"
              title="Vision Profile"
            >
              <User className="w-4.5 h-4.5" />
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
