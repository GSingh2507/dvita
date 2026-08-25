import React, { useState } from 'react';
import { useDvita } from '../../context/DvitaContext';
import { Monitor, X, Sparkles, RefreshCcw, Camera, QrCode, ShoppingBag, ChevronRight, ChevronLeft } from 'lucide-react';

export const SmartMirrorView = () => {
  const { setActiveView, products, addToCart } = useDvita();
  const [selectedIdx, setSelectedIdx] = useState(0);

  const curProduct = products[selectedIdx] || products[0];

  const handleNext = () => {
    setSelectedIdx(prev => (prev + 1) % products.length);
  };

  const handlePrev = () => {
    setSelectedIdx(prev => (prev - 1 + products.length) % products.length);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0D0D0D] text-[#FBF9F5] flex flex-col justify-between p-6 sm:p-10 font-mono select-none">
      
      {/* Top Kiosk Header Bar */}
      <div className="flex items-center justify-between border-b border-[#262626] pb-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-2xl bg-[#C8A97E]/20 border border-[#C8A97E] flex items-center justify-center text-[#C8A97E]">
            <Monitor className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h2 className="font-editorial text-2xl font-black text-white tracking-widest uppercase">
              DVITA SMART MIRROR™ RETAIL KIOSK
            </h2>
            <p className="text-xs text-[#A3A3A3]">Flagship Boutique • Kala Ghoda, Mumbai</p>
          </div>
        </div>

        <button
          onClick={() => setActiveView('storefront')}
          className="px-5 py-2.5 rounded-full bg-white text-black font-bold text-xs uppercase tracking-widest hover:bg-[#C8A97E] transition flex items-center space-x-1.5"
        >
          <X className="w-4 h-4" />
          <span>EXIT KIOSK MODE</span>
        </button>
      </div>

      {/* Main Mirror Viewport */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center flex-1 py-6">
        
        {/* Left 7 Cols: Mirror Screen Simulation */}
        <div className="lg:col-span-7 bg-[#141414] border-2 border-[#C8A97E]/40 rounded-3xl h-[520px] relative overflow-hidden shadow-2xl flex items-center justify-center">
          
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
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white hover:bg-[#C8A97E] hover:text-black flex items-center justify-center shadow-xl transition"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>

          <button
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white hover:bg-[#C8A97E] hover:text-black flex items-center justify-center shadow-xl transition"
          >
            <ChevronRight className="w-6 h-6" />
          </button>

          {/* Bottom Live Specs Overlay */}
          <div className="absolute bottom-4 left-4 right-4 bg-black/85 backdrop-blur-md border border-[#C8A97E] p-4 rounded-2xl flex items-center justify-between shadow-2xl">
            <div>
              <span className="text-[10px] text-[#C8A97E] uppercase font-bold tracking-widest block">AI FIT SCORE: 96 / 100</span>
              <h4 className="font-editorial text-lg font-bold text-white">{curProduct.name}</h4>
              <span className="text-xs text-gray-400">{curProduct.frameShape} • {curProduct.material}</span>
            </div>

            <div className="text-right">
              <span className="font-editorial text-xl font-bold text-white">₹{curProduct.price}</span>
            </div>
          </div>
        </div>

        {/* Right 5 Cols: In-Store Mobile Checkout QR Code */}
        <div className="lg:col-span-5 space-y-6 bg-[#141414] p-8 rounded-3xl border border-[#262626] shadow-xl text-xs">
          <div className="space-y-2">
            <span className="text-[10px] text-[#C8A97E] uppercase font-bold tracking-widest block">TOUCHLESS MOBILE CHECKOUT</span>
            <h3 className="font-editorial text-2xl font-bold text-white">Love this frame?</h3>
            <p className="text-gray-400 leading-relaxed font-sans">
              Scan the QR code below on your phone to instantly view prescription options, select custom lenses, or reserve this pair at the Kala Ghoda boutique desk.
            </p>
          </div>

          <div className="w-44 h-44 mx-auto bg-white p-3 rounded-2xl shadow-2xl flex items-center justify-center border-4 border-[#C8A97E]">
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
