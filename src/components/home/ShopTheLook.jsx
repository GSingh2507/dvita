import React, { useState } from 'react';
import { useDvita } from '../../context/DvitaContext';
import { ShoppingBag, Check } from 'lucide-react';

export const ShopTheLook = () => {
  const { products, addToCart } = useDvita();
  const featuredProduct = products.find(p => p.id === 'dv-sun-001') || products[0];

  const [selectedAddons, setSelectedAddons] = useState({
    case: true,
    cleaningKit: true
  });

  const basePrice = featuredProduct.price;
  const casePrice = selectedAddons.case ? 990 : 0;
  const kitPrice = selectedAddons.cleaningKit ? 490 : 0;
  const totalPrice = basePrice + casePrice + kitPrice;

  return (
    <section className="py-20 bg-[#E0F2FE]/50 border-y border-[#0284C7]/15 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-xl mx-auto space-y-2 mb-12">
          <span className="text-xs font-semibold text-[#0284C7] tracking-widest uppercase">
            CURATED STYLE EDIT
          </span>
          <h2 className="font-extrabold text-3xl sm:text-4xl text-[#0F172A]">
            Shop The Complete Look
          </h2>
          <p className="text-xs text-[#0F172A]/70">
            Pair our flagship titanium aviators with Italian leather protection and optical care.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Main Editorial Lifestyle Image with Tagged Hotspots */}
          <div className="lg:col-span-7 relative rounded-3xl overflow-hidden shadow-2xl h-[500px]">
            <img
              src="https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=1200&q=80"
              alt="Shop the look model"
              className="w-full h-full object-cover object-center"
            />

            {/* Hotspot 1: Eyewear */}
            <div className="absolute top-[35%] left-[48%] group">
              <div className="w-6 h-6 rounded-full bg-[#0284C7] text-white font-bold text-xs flex items-center justify-center shadow-lg ring-4 ring-white/40 animate-bounce cursor-pointer">
                1
              </div>
              <div className="hidden group-hover:block absolute top-8 left-0 bg-[#0F172A] text-white text-xs p-3 rounded-xl shadow-2xl w-48 z-20">
                <div className="font-bold text-[#38BDF8]">{featuredProduct.name}</div>
                <div className="text-[10px] text-[#94A3B8]">₹{featuredProduct.price}</div>
              </div>
            </div>
          </div>

          {/* Right Product Selection & Bundle Add-to-Cart */}
          <div className="lg:col-span-5 bg-white p-8 rounded-3xl border border-[#0284C7]/20 shadow-xl space-y-6">
            <div className="border-b border-gray-100 pb-4">
              <span className="text-[10px] text-[#0284C7] uppercase font-bold block">BUNDLE OFFER</span>
              <h3 className="font-extrabold text-2xl text-[#0F172A]">{featuredProduct.name}</h3>
              <p className="text-xs text-[#0F172A]/70 mt-1">{featuredProduct.subtitle}</p>
            </div>

            {/* Bundle Items Checklist */}
            <div className="space-y-3 text-xs">
              <div className="p-3 bg-[#F0F7FF] rounded-xl border border-[#0284C7]/15 flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Check className="w-4 h-4 text-[#0284C7]" />
                  <span>1. {featuredProduct.name}</span>
                </div>
                <strong className="text-[#0F172A]">₹{featuredProduct.price}</strong>
              </div>

              <div
                onClick={() => setSelectedAddons({ ...selectedAddons, case: !selectedAddons.case })}
                className={`p-3 rounded-xl border cursor-pointer flex items-center justify-between transition ${
                  selectedAddons.case ? 'bg-[#F0F7FF] border-[#0284C7]' : 'bg-white border-gray-200 text-gray-400'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <div className={`w-4 h-4 rounded flex items-center justify-center text-xs font-bold ${selectedAddons.case ? 'bg-[#0284C7] text-white' : 'border border-gray-400'}`}>
                    {selectedAddons.case && '✓'}
                  </div>
                  <span>2. Signature Italian Leather Hard Case</span>
                </div>
                <strong>₹990</strong>
              </div>

              <div
                onClick={() => setSelectedAddons({ ...selectedAddons, cleaningKit: !selectedAddons.cleaningKit })}
                className={`p-3 rounded-xl border cursor-pointer flex items-center justify-between transition ${
                  selectedAddons.cleaningKit ? 'bg-[#F0F7FF] border-[#0284C7]' : 'bg-white border-gray-200 text-gray-400'
                }`}
              >
                <div className="flex items-center space-x-2">
                  <div className={`w-4 h-4 rounded flex items-center justify-center text-xs font-bold ${selectedAddons.cleaningKit ? 'bg-[#0284C7] text-white' : 'border border-gray-400'}`}>
                    {selectedAddons.cleaningKit && '✓'}
                  </div>
                  <span>3. DVITA Anti-Fog Lens Cleaner Kit</span>
                </div>
                <strong>₹490</strong>
              </div>
            </div>

            {/* Total Price & Add Bundle to Cart */}
            <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-gray-500 block">Total Look Price</span>
                <span className="font-extrabold text-2xl text-[#0F172A]">₹{totalPrice}</span>
              </div>
              <button
                onClick={() => addToCart(featuredProduct, featuredProduct.colors[0], "Polarised Zero Power", (casePrice + kitPrice))}
                className="px-6 py-3.5 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-xs uppercase tracking-wider transition flex items-center space-x-2 shadow-xl"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>BUY COMPLETE LOOK</span>
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
