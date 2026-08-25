import React, { useState } from 'react';
import { useDvita } from '../../context/DvitaContext';
import { Monitor, X, QrCode, ChevronRight, ChevronLeft } from 'lucide-react';

export const SmartMirrorView = () => {
  const { setActiveView, products } = useDvita();
  const [selectedIdx, setSelectedIdx] = useState(0);

  const curProduct = products[selectedIdx] || products[0];

  const handleNext = () => {
    setSelectedIdx(prev => (prev + 1) % products.length);
  };

  const handlePrev = () => {
    setSelectedIdx(prev => (prev - 1 + products.length) % products.length);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0A1128] text-[#F0F7FF] flex flex-col justify-between p-6 sm:p-10 font-sans select-none">
      
      {/* Top Kiosk Header Bar */}
      <div className="flex items-center justify-between border-b border-[#1E293B] pb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-[#0284C7]/20 border border-[#0284C7] flex items-center justify-center text-[#38BDF8]">
            <Monitor className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h2 className="text-2xl font-extrabold text-white tracking-widest uppercase">
              DVITA SMART MIRROR™ RETAIL KIOSK
            </h2>
            <p className="text-xs text-[#94A3B8]">Flagship Boutique • Kala Ghoda, Mumbai</p>
          </div>
        </div>

        <button
          onClick={() => setActiveView('storefront')}
          className="px-5 py-2.5 rounded-full bg-white text-black font-bold text-xs uppercase tracking-wider hover:bg-[#38BDF8] transition flex items-center space-x-1.5"
        >
          <X className="w-4 h-4" />
          <span>EXIT KIOSK MODE</span>
        </button>
      </div>

      {/* Main Mirror Viewport */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center flex-1 py-6">
        
        {/* Left 7 Cols: Mirror Screen Simulation */}
        <div className="lg:col-span-7 bg-[#0F172A] border-2 border-[#38BDF8]/40 rounded-3xl h-[520px] relative overflow-hidden shadow-2xl flex items-center justify-center">
          
          <img
            src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1200&q=80"
            alt="Customer portrait"
            className="w-full h-full object-cover opacity-90"
          />

          {/* Eyewear Frame Overlay Graphic Simulation */}
          <div className="absolute top-[32%] left-[24%] right-[24%] h-28 flex items-center justify-center pointer-events-none transform scale-110 drop-shadow-2xl">
            <img
              src={curProduct.images[0]}
              alt="Frame Overlay"
              className="w-full h-full object-contain filter drop-shadow-2xl mix-blend-multiply opacity-95"
            />
          </div>

          {/* Previous / Next Arrow Controls */}
          <button
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white hover:bg-[#0284C7] hover:text-white flex items-center justify-center shadow-xl transition"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white hover:bg-[#0284C7] hover:text-white flex items-center justify-center shadow-xl transition"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Bottom Live Specs Overlay */}
          <div className="absolute bottom-4 left-4 right-4 bg-[#0A1128]/90 backdrop-blur-md border border-[#0284C7] p-4 rounded-2xl flex items-center justify-between shadow-2xl">
            <div>
              <span className="text-[10px] text-[#38BDF8] uppercase font-bold tracking-wider block">AI FIT SCORE: 96 / 100</span>
              <h4 className="text-lg font-bold text-white">{curProduct.name}</h4>
              <span className="text-xs text-gray-400">{curProduct.frameShape} • {curProduct.material}</span>
            </div>

            <div className="text-right">
              <span className="text-xl font-extrabold text-white">₹{curProduct.price}</span>
            </div>
          </div>
        </div>

        {/* Right 5 Cols: In-Store Mobile Checkout QR Code */}
        <div className="lg:col-span-5 space-y-6 bg-[#0F172A] p-8 rounded-3xl border border-[#1E293B] shadow-xl text-xs">
          <div className="space-y-2">
            <span className="text-[10px] text-[#38BDF8] uppercase font-bold tracking-wider block">TOUCHLESS MOBILE CHECKOUT</span>
            <h3 className="text-2xl font-bold text-white">Love this frame?</h3>
            <p className="text-gray-300 leading-relaxed">
              Scan the QR code below on your phone to instantly view prescription options, select custom lenses, or reserve this pair at the Kala Ghoda boutique desk.
            </p>
          </div>

          <div className="w-44 h-44 mx-auto bg-white p-3 rounded-2xl shadow-2xl flex items-center justify-center border-4 border-[#0284C7]">
            <QrCode className="w-36 h-36 text-black" />
          </div>

          <div className="pt-2 text-center text-gray-400 text-[11px]">
            Scan with smartphone camera to checkout or save to your DVITA Vision Profile.
          </div>
        </div>

      </div>

    </div>
  );
};
