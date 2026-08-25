import React, { useState, useRef, useEffect } from 'react';
import { useDvita } from '../../context/DvitaContext';
import { Camera, X, RefreshCcw, Sparkles, CheckCircle2, ShoppingBag, ShieldCheck } from 'lucide-react';

export const VirtualTryOnModal = () => {
  const { activeModal, setActiveModal, selectedProduct, products, setSelectedProduct, addToCart } = useDvita();
  
  const [cameraActive, setCameraActive] = useState(true);
  const [activeColor, setActiveColor] = useState(selectedProduct?.colors[0]);
  const [fitScore, setFitScore] = useState(94);
  const [fitMessage, setFitMessage] = useState("Optimal Bridge Alignment & Temple Length");

  if (activeModal !== 'virtualTryOn' || !selectedProduct) return null;

  const curColor = activeColor || selectedProduct.colors[0];

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#0D0D0D] border border-[#262626] rounded-3xl max-w-4xl w-full p-6 text-[#FBF9F5] shadow-2xl space-y-6 relative overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#262626] pb-3">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-[#C8A97E] animate-pulse" />
            <h3 className="font-editorial text-xl font-extrabold text-white tracking-wide uppercase">
              DVITA VIRTUAL TRY-ON STUDIO™
            </h3>
          </div>
          <button
            onClick={() => setActiveModal(null)}
            className="p-1 text-gray-400 hover:text-white transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Try-On Stage Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          
          {/* Left 7 Cols: Camera Stream Viewport */}
          <div className="lg:col-span-7 bg-[#141414] border border-[#262626] rounded-2xl h-96 relative overflow-hidden flex items-center justify-center">
            
            {/* Simulated Model / Selfie Canvas with Eyewear Overlay */}
            <div className="relative w-full h-full flex items-center justify-center">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=800&q=80"
                alt="Face portrait"
                className="w-full h-full object-cover object-center opacity-85"
              />

              {/* Eyewear Frame Overlay Graphic Simulation */}
              <div className="absolute top-[32%] left-[25%] right-[25%] h-24 flex items-center justify-center pointer-events-none transform scale-110 drop-shadow-2xl">
                <img
                  src={selectedProduct.images[0]}
                  alt="Frame Overlay"
                  className="w-full h-full object-contain filter drop-shadow-2xl mix-blend-multiply opacity-95"
                />
              </div>

              {/* Target Alignment Mesh Overlay */}
              <div className="absolute inset-0 border-2 border-dashed border-[#C8A97E]/30 rounded-2xl pointer-events-none flex items-center justify-center">
                <div className="text-[10px] font-mono text-[#C8A97E] bg-black/60 px-3 py-1 rounded-full border border-[#C8A97E]/40 font-bold">
                  ✓ FACIAL MESH LOCKED • {selectedProduct.frameShape}
                </div>
              </div>
            </div>

            {/* AI Fit Score Floating Badge */}
            <div className="absolute bottom-4 left-4 bg-black/90 backdrop-blur-md border border-[#C8A97E] px-4 py-2 rounded-2xl flex items-center space-x-3 shadow-xl font-mono">
              <div className="text-center">
                <span className="text-[9px] text-[#A3A3A3] block uppercase">DVITA FIT SCORE</span>
                <span className="text-xl font-extrabold text-[#C8A97E]">{fitScore} / 100</span>
              </div>
              <div className="text-[10px] text-emerald-400 font-bold border-l border-gray-700 pl-3">
                {fitMessage}
              </div>
            </div>

            {/* Camera Controls */}
            <div className="absolute top-4 right-4 flex space-x-2">
              <button
                onClick={() => setFitScore(90 + Math.floor(Math.random() * 8))}
                className="p-2 rounded-full bg-black/70 border border-white/20 text-white hover:text-[#C8A97E] transition"
                title="Recalibrate Fit"
              >
                <RefreshCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right 5 Cols: Frame Selector & Specs */}
          <div className="lg:col-span-5 space-y-5 font-mono text-xs">
            <div>
              <span className="text-[10px] text-[#C8A97E] uppercase font-bold tracking-widest block">
                {selectedProduct.category} • {selectedProduct.frameShape}
              </span>
              <h4 className="font-editorial text-2xl font-bold text-white mt-0.5">
                {selectedProduct.name}
              </h4>
              <div className="text-sm font-bold text-[#C8A97E] mt-1">₹{selectedProduct.price}</div>
            </div>

            {/* Color Swatches */}
            <div className="space-y-2">
              <span className="text-gray-400 block text-[10px]">Select Color Finish:</span>
              <div className="flex items-center space-x-2">
                {selectedProduct.colors.map((c, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveColor(c)}
                    className={`w-7 h-7 rounded-full border-2 p-0.5 transition ${
                      curColor.name === c.name ? 'border-[#C8A97E] scale-110' : 'border-transparent'
                    }`}
                  >
                    <span className="w-full h-full rounded-full block" style={{ backgroundColor: c.hex }}></span>
                  </button>
                ))}
              </div>
            </div>

            {/* Switch Frame Selector Carousel */}
            <div className="space-y-2 pt-2 border-t border-[#262626]">
              <span className="text-[#C8A97E] uppercase font-bold text-[10px]">Switch Frame to Try</span>
              <div className="flex items-center space-x-2 overflow-x-auto pb-1">
                {products.slice(0, 5).map(p => (
                  <button
                    key={p.id}
                    onClick={() => setSelectedProduct(p)}
                    className={`w-16 h-16 rounded-xl border overflow-hidden shrink-0 transition ${
                      selectedProduct.id === p.id ? 'border-[#C8A97E] scale-105' : 'border-[#262626] opacity-60'
                    }`}
                  >
                    <img src={p.images[0]} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            {/* Add to Cart CTA */}
            <div className="pt-3 space-y-2">
              <button
                onClick={() => {
                  addToCart(selectedProduct, curColor);
                  setActiveModal('cart');
                }}
                className="w-full py-4 rounded-full bg-[#C8A97E] text-black font-bold text-xs uppercase tracking-widest hover:bg-[#B89768] transition flex items-center justify-center space-x-2 shadow-xl"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>BUY THIS FIT • ₹{selectedProduct.price}</span>
              </button>
            </div>

            {/* Disclaimer */}
            <p className="text-[10px] text-gray-500 leading-snug">
              * AI-assisted visual recommendation. Recommendations are style suggestions and may not reflect professional optical advice.
            </p>

          </div>

        </div>

      </div>
    </div>
  );
};
