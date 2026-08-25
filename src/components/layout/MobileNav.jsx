import React from 'react';
import { useDvita } from '../../context/DvitaContext';
import { Home, Grid, Camera, Heart, User, Sparkles } from 'lucide-react';

export const MobileNav = () => {
  const { setActiveModal, setActiveView, wishlist, setFilters } = useDvita();

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#F0F7FF]/95 backdrop-blur-md border-t border-[#0284C7]/20 px-4 py-2 shadow-2xl">
      <div className="flex items-center justify-between max-w-md mx-auto relative font-sans">
        
        <button
          onClick={() => { setActiveView('storefront'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          className="flex flex-col items-center text-[#0F172A] hover:text-[#0284C7] transition"
        >
          <Home className="w-5 h-5" />
          <span className="text-[9px] tracking-wider uppercase mt-1 font-medium">Home</span>
        </button>

        <button
          onClick={() => {
            setActiveView('storefront');
            setFilters(f => ({ ...f, category: 'ALL' }));
            const elem = document.getElementById('catalog-section');
            if (elem) elem.scrollIntoView({ behavior: 'smooth' });
          }}
          className="flex flex-col items-center text-[#0F172A] hover:text-[#0284C7] transition"
        >
          <Grid className="w-5 h-5" />
          <span className="text-[9px] tracking-wider uppercase mt-1 font-medium">Shop</span>
        </button>

        {/* Floating Center AI Stylist Button */}
        <div className="relative -top-5">
          <button
            onClick={() => setActiveModal('aiStylist')}
            className="w-12 h-12 rounded-full bg-[#0284C7] text-white border-2 border-white shadow-xl flex items-center justify-center pulse-blue active:scale-95 transition"
            title="AI Stylist"
          >
            <Sparkles className="w-6 h-6" />
          </button>
        </div>

        <button
          onClick={() => setActiveModal('virtualTryOn')}
          className="flex flex-col items-center text-[#0F172A] hover:text-[#0284C7] transition"
        >
          <Camera className="w-5 h-5" />
          <span className="text-[9px] tracking-wider uppercase mt-1 font-medium">Try On</span>
        </button>

        <button
          onClick={() => setActiveModal('customerDashboard')}
          className="flex flex-col items-center text-[#0F172A] hover:text-[#0284C7] transition relative"
        >
          <User className="w-5 h-5" />
          <span className="text-[9px] tracking-wider uppercase mt-1 font-medium">Account</span>
          {wishlist.length > 0 && (
            <span className="absolute -top-1 right-2 bg-[#0284C7] text-white text-[8px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center">
              {wishlist.length}
            </span>
          )}
        </button>

      </div>
    </div>
  );
};
