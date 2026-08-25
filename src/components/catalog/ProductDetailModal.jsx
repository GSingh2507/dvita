import React, { useState } from 'react';
import { useDvita } from '../../context/DvitaContext';
import { X, Heart, Camera, ShoppingBag, Star, ChevronDown, ChevronUp } from 'lucide-react';

export const ProductDetailModal = () => {
  const {
    activeModal,
    setActiveModal,
    selectedProduct,
    addToCart,
    wishlist,
    toggleWishlist,
    openVirtualTryOn
  } = useDvita();

  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [selectedColor, setSelectedColor] = useState(selectedProduct?.colors[0]);
  const [lensOption, setLensOption] = useState("Zero Power");
  const [lensCost, setLensCost] = useState(0);
  const [activeAccordion, setActiveAccordion] = useState('specs');

  if (activeModal !== 'pdp' || !selectedProduct) return null;

  const isWishlisted = wishlist.includes(selectedProduct.id);
  const curColor = selectedColor || selectedProduct.colors[0];

  const lensTypes = [
    { name: "Zero Power (Frame Only / Fashion)", cost: 0, desc: "Anti-scratch UV400 standard clear lenses." },
    { name: "Prescription Blue Protect Filter", cost: 1200, desc: "Blocks 98% harmful blue light from monitors & phones." },
    { name: "Prescription Anti-Glare Single Vision", cost: 800, desc: "Thin 1.6 index anti-reflective optical lenses." },
    { name: "Progressive / Bifocal HD Lens", cost: 2400, desc: "Dual vision zone for reading & distance clarity." }
  ];

  const handleSelectLens = (lt) => {
    setLensOption(lt.name);
    setLensCost(lt.cost);
  };

  const totalPrice = selectedProduct.price + lensCost;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 font-sans">
      <div className="bg-[#F0F7FF] border border-[#0284C7]/20 rounded-3xl max-w-5xl w-full p-6 sm:p-8 shadow-2xl space-y-6 max-h-[92vh] overflow-y-auto relative text-[#0F172A]">
        
        {/* Close Button */}
        <button
          onClick={() => setActiveModal(null)}
          className="absolute top-6 right-6 p-2 rounded-full bg-white border border-[#0284C7]/20 text-[#0F172A] hover:text-[#0284C7] transition shadow"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Image Gallery */}
          <div className="lg:col-span-6 space-y-4">
            {/* Main High-Res Image */}
            <div className="h-96 sm:h-[420px] rounded-2xl overflow-hidden bg-[#E0F2FE]/40 border border-[#0284C7]/15 relative group">
              <img
                src={selectedProduct.images[activeImgIndex] || selectedProduct.images[0]}
                alt={selectedProduct.name}
                className="w-full h-full object-cover object-center"
              />

              <button
                onClick={() => openVirtualTryOn(selectedProduct)}
                className="absolute bottom-4 right-4 px-4 py-2 rounded-full bg-[#0F172A] text-[#38BDF8] border border-[#38BDF8] text-xs font-bold tracking-wider uppercase hover:bg-[#0284C7] hover:text-white transition shadow-xl flex items-center space-x-1.5"
              >
                <Camera className="w-4 h-4" />
                <span>TRY VIRTUALLY</span>
              </button>
            </div>

            {/* Thumbnail Row */}
            <div className="flex items-center space-x-3">
              {selectedProduct.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImgIndex(idx)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition ${
                    activeImgIndex === idx ? 'border-[#0284C7] scale-105 shadow' : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column: Details & Lens Configurator */}
          <div className="lg:col-span-6 space-y-6 text-xs">
            
            {/* Brand Title */}
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#0284C7] tracking-wider uppercase font-bold">
                  {selectedProduct.category} • {selectedProduct.subcategory}
                </span>
                <button
                  onClick={() => toggleWishlist(selectedProduct.id)}
                  className="p-1 text-gray-400 hover:text-red-500 transition"
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
                </button>
              </div>

              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0F172A] mt-1">
                {selectedProduct.name}
              </h2>
              <p className="text-xs text-[#0F172A]/70 mt-1">
                {selectedProduct.description}
              </p>

              <div className="flex items-center space-x-2 mt-3">
                <div className="flex items-center text-[#0284C7] font-bold text-xs">
                  <Star className="w-3.5 h-3.5 fill-[#0284C7] text-[#0284C7] mr-1" />
                  <span>{selectedProduct.rating}</span>
                </div>
                <span className="text-gray-400">•</span>
                <span className="text-gray-500">{selectedProduct.reviewsCount} Verified Customer Reviews</span>
              </div>
            </div>

            {/* Price & Color Selection */}
            <div className="p-4 bg-white rounded-2xl border border-[#0284C7]/15 space-y-3 shadow-sm">
              <div className="flex justify-between items-baseline">
                <div>
                  <span className="text-[10px] text-gray-400 block font-semibold">FRAME PRICE</span>
                  <span className="text-3xl font-extrabold text-[#0F172A]">₹{totalPrice}</span>
                  {selectedProduct.mrp > selectedProduct.price && (
                    <span className="text-xs text-gray-400 line-through ml-2">₹{selectedProduct.mrp}</span>
                  )}
                </div>
                <span className="px-2.5 py-1 rounded bg-[#E0F2FE] text-[#0369A1] text-[10px] font-bold">
                  IN STOCK • PAN-INDIA DISPATCH
                </span>
              </div>

              {/* Color Swatches */}
              <div className="space-y-1.5 pt-2 border-t border-gray-100">
                <span className="text-[10px] text-gray-500 uppercase font-bold block">
                  Color Finish: <strong className="text-[#0F172A]">{curColor.name}</strong>
                </span>
                <div className="flex items-center space-x-2">
                  {selectedProduct.colors.map((c, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedColor(c)}
                      className={`w-7 h-7 rounded-full border-2 p-0.5 transition ${
                        curColor.name === c.name ? 'border-[#0284C7] scale-110' : 'border-transparent'
                      }`}
                    >
                      <span className="w-full h-full rounded-full block shadow-inner" style={{ backgroundColor: c.hex }}></span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Lens Option Selector */}
            <div className="space-y-2">
              <span className="text-[#0284C7] uppercase font-bold text-[10px] tracking-wider block">
                Select Optical Lens Package
              </span>

              <div className="space-y-2">
                {lensTypes.map((lt, idx) => (
                  <div
                    key={idx}
                    onClick={() => handleSelectLens(lt)}
                    className={`p-3 rounded-xl border cursor-pointer flex items-center justify-between transition ${
                      lensOption === lt.name ? 'bg-[#0284C7] text-white border-[#0284C7]' : 'bg-white text-[#0F172A] border-gray-200 hover:border-[#0284C7]'
                    }`}
                  >
                    <div>
                      <div className="font-bold text-xs">{lt.name}</div>
                      <div className={`text-[10px] mt-0.5 ${lensOption === lt.name ? 'text-blue-100' : 'text-gray-500'}`}>{lt.desc}</div>
                    </div>
                    <span className="font-bold text-xs shrink-0 ml-2">
                      {lt.cost === 0 ? "INCLUDED" : `+₹${lt.cost}`}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Frame Specs Accordion */}
            <div className="border-t border-[#0284C7]/15 pt-3 space-y-2">
              <button
                onClick={() => setActiveAccordion(activeAccordion === 'specs' ? null : 'specs')}
                className="w-full flex items-center justify-between font-bold text-xs uppercase text-[#0F172A]"
              >
                <span>Frame Specifications & Dimensions</span>
                {activeAccordion === 'specs' ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              </button>

              {activeAccordion === 'specs' && (
                <div className="p-3 bg-[#E0F2FE]/50 rounded-xl space-y-1.5 text-[11px] text-[#0F172A]/80">
                  <div className="flex justify-between"><span>Frame Shape:</span> <strong>{selectedProduct.frameShape}</strong></div>
                  <div className="flex justify-between"><span>Material:</span> <strong>{selectedProduct.material}</strong></div>
                  <div className="flex justify-between"><span>Frame Width:</span> <strong>{selectedProduct.specs.frameWidth}</strong></div>
                  <div className="flex justify-between"><span>Bridge Width:</span> <strong>{selectedProduct.specs.bridgeWidth}</strong></div>
                  <div className="flex justify-between"><span>Temple Length:</span> <strong>{selectedProduct.specs.templeLength}</strong></div>
                  <div className="flex justify-between"><span>Weight:</span> <strong>{selectedProduct.specs.weight}</strong></div>
                </div>
              )}
            </div>

            {/* CTAs */}
            <div className="pt-3 flex items-center space-x-3">
              <button
                onClick={() => {
                  addToCart(selectedProduct, curColor, lensOption, lensCost);
                  setActiveModal('cart');
                }}
                className="flex-1 py-4 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-xs uppercase tracking-wider transition flex items-center justify-center space-x-2 shadow-xl"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>ADD TO CART • ₹{totalPrice}</span>
              </button>

              <button
                onClick={() => openVirtualTryOn(selectedProduct)}
                className="p-4 rounded-full bg-[#E0F2FE] border border-[#0284C7]/40 text-[#0369A1] hover:bg-[#0284C7] hover:text-white transition"
                title="Try Virtually"
              >
                <Camera className="w-5 h-5" />
              </button>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};
