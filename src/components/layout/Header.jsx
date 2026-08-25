import React, { useState, useEffect } from 'react';
import { useDvita } from '../../context/DvitaContext';
import { Search, Heart, ShoppingBag, User, Sparkles, Scale, Camera, ShieldCheck, MapPin, QrCode, Monitor } from 'lucide-react';

export const Header = () => {
  const {
    activeView,
    setActiveView,
    setActiveModal,
    cart,
    wishlist,
    compareList,
    filters,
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
    // scroll down to catalog smoothly
    const elem = document.getElementById('catalog-section');
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className={`sticky top-0 z-40 transition-all duration-300 ${
      isScrolled
        ? 'bg-[#FBF9F5]/95 backdrop-blur-md shadow-md border-b border-[#0D0D0D]/10 py-3'
        : 'bg-[#FBF9F5] border-b border-[#0D0D0D]/05 py-4'
    }`}>
      {/* Top Notification Announcement Bar */}
      <div className="bg-[#0D0D0D] text-[#FBF9F5] text-[11px] font-mono py-1.5 px-4 text-center tracking-widest uppercase flex items-center justify-center space-x-3">
        <span>COMPLIMENTARY HOME TRY-ON & PAN-INDIA EXPRESS DELIVERY</span>
        <span className="hidden md:inline opacity-40">•</span>
        <button
          onClick={() => setActiveModal('aiStylist')}
          className="hidden md:inline text-[#C8A97E] hover:underline font-bold"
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
              <span className="font-editorial text-2xl sm:text-3xl font-black tracking-[0.2em] text-[#0D0D0D] block leading-none">
                DVITA
              </span>
              <span className="text-[9px] font-mono tracking-[0.25em] text-[#C8A97E] uppercase font-semibold block mt-0.5">
                SEE BETTER. LOOK BETTER.
              </span>
            </button>

            {/* Portal Switcher Selector */}
            <div className="hidden lg:flex items-center space-x-1 bg-[#F4F0EA] border border-[#0D0D0D]/08 rounded-full p-1 text-[11px] font-mono">
              <button
                onClick={() => setActiveView('storefront')}
                className={`px-3 py-1 rounded-full transition ${
                  activeView === 'storefront' ? 'bg-[#0D0D0D] text-white font-bold' : 'text-[#0D0D0D]/70 hover:text-[#0D0D0D]'
                }`}
              >
                Storefront
              </button>
              <button
                onClick={() => setActiveView('smartMirror')}
                className={`px-3 py-1 rounded-full transition flex items-center space-x-1 ${
                  activeView === 'smartMirror' ? 'bg-[#C8A97E] text-black font-bold' : 'text-[#0D0D0D]/70 hover:text-[#0D0D0D]'
                }`}
              >
                <Monitor className="w-3 h-3" />
                <span>Smart Mirror Kiosk</span>
              </button>
              <button
                onClick={() => setActiveView('admin')}
                className={`px-3 py-1 rounded-full transition ${
                  activeView === 'admin' ? 'bg-[#0D0D0D] text-[#C8A97E] font-bold' : 'text-[#0D0D0D]/70 hover:text-[#0D0D0D]'
                }`}
              >
                DVITA Studio Admin
              </button>
            </div>
          </div>

          {/* DESKTOP CATEGORY NAVIGATION */}
          <nav className="hidden lg:flex items-center space-x-8 text-xs font-mono tracking-widest uppercase font-semibold text-[#0D0D0D]/80">
            <button
              onClick={() => setCategoryFilter('Sunglasses')}
              className="hover:text-[#C8A97E] transition py-1 relative group"
            >
              Sunglasses
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#C8A97E] transition-all group-hover:w-full"></span>
            </button>
            <button
              onClick={() => setCategoryFilter('Eyeglasses')}
              className="hover:text-[#C8A97E] transition py-1 relative group"
            >
              Eyeglasses
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#C8A97E] transition-all group-hover:w-full"></span>
            </button>
            <button
              onClick={() => setCategoryFilter('Kids')}
              className="hover:text-[#C8A97E] transition py-1 relative group"
            >
              Kids
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#C8A97E] transition-all group-hover:w-full"></span>
            </button>
            <button
              onClick={() => setCategoryFilter('Premium')}
              className="hover:text-[#C8A97E] transition py-1 relative group text-[#C8A97E] font-bold"
            >
              Premium Collection
              <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#C8A97E] transition-all group-hover:w-full"></span>
            </button>
            <button
              onClick={() => setActiveModal('aiStylist')}
              className="flex items-center space-x-1 px-3 py-1 rounded-full bg-[#C8A97E]/15 text-[#8C6D42] border border-[#C8A97E]/40 hover:bg-[#C8A97E] hover:text-black transition"
            >
              <Sparkles className="w-3 h-3" />
              <span>AI Stylist</span>
            </button>
          </nav>

          {/* UTILITY ACTIONS */}
          <div className="flex items-center space-x-4">
            {/* Smart NLP Search Trigger */}
            <button
              onClick={() => setActiveModal('search')}
              className="flex items-center space-x-2 bg-[#F4F0EA] border border-[#0D0D0D]/08 px-3.5 py-1.5 rounded-full text-xs text-[#0D0D0D]/70 hover:border-[#C8A97E] transition"
            >
              <Search className="w-3.5 h-3.5 text-[#0D0D0D]" />
              <span className="hidden sm:inline font-mono">Search frames...</span>
            </button>

            {/* Store Locator / QR Scanner */}
            <button
              onClick={() => setActiveModal('storeLocator')}
              className="p-2 text-[#0D0D0D]/80 hover:text-[#C8A97E] transition hidden sm:block"
              title="Store Locator"
            >
              <MapPin className="w-4 h-4" />
            </button>

            <button
              onClick={() => setActiveModal('qrScanner')}
              className="p-2 text-[#0D0D0D]/80 hover:text-[#C8A97E] transition hidden sm:block"
              title="Scan Frame QR"
            >
              <QrCode className="w-4 h-4" />
            </button>

            {/* Compare Drawer Trigger */}
            <button
              onClick={() => setActiveModal('compare')}
              className="p-2 text-[#0D0D0D]/80 hover:text-[#C8A97E] transition relative"
              title="Compare Frames"
            >
              <Scale className="w-4 h-4" />
              {compareList.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#C8A97E] text-black text-[9px] font-mono font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {compareList.length}
                </span>
              )}
            </button>

            {/* Wishlist */}
            <button
              onClick={() => setActiveModal('customerDashboard')}
              className="p-2 text-[#0D0D0D]/80 hover:text-[#C8A97E] transition relative"
              title="Wishlist & Profile"
            >
              <Heart className="w-4 h-4" />
              {wishlist.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#0D0D0D] text-white text-[9px] font-mono font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Cart Drawer Trigger */}
            <button
              onClick={() => setActiveModal('cart')}
              className="p-2 text-[#0D0D0D]/80 hover:text-[#C8A97E] transition relative"
              title="Cart"
            >
              <ShoppingBag className="w-4 h-4" />
              {totalCartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#C8A97E] text-black text-[9px] font-mono font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {totalCartCount}
                </span>
              )}
            </button>

            {/* Account Dashboard */}
            <button
              onClick={() => setActiveModal('customerDashboard')}
              className="p-2 text-[#0D0D0D]/80 hover:text-[#C8A97E] transition"
              title="Vision Profile"
            >
              <User className="w-4 h-4" />
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
