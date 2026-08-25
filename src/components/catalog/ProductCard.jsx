import React, { useState } from 'react';
import { useDvita } from '../../context/DvitaContext';
import { Heart, Camera, Scale, Eye, Star, Check } from 'lucide-react';

export const ProductCard = ({ product }) => {
  const { wishlist, toggleWishlist, compareList, toggleCompare, openPdp, openVirtualTryOn } = useDvita();
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const isWishlisted = wishlist.includes(product.id);
  const isCompared = compareList.some(p => p.id === product.id);

  const discountPercent = Math.round(((product.mrp - product.price) / product.mrp) * 100);

  return (
    <div className="editorial-card group rounded-2xl overflow-hidden flex flex-col justify-between relative text-[#0D0D0D]">
      
      {/* Image Container with Hover Swap */}
      <div
        className="relative h-72 bg-[#F4F0EA] overflow-hidden cursor-pointer"
        onClick={() => openPdp(product)}
        onMouseEnter={() => product.images[1] && setActiveImageIndex(1)}
        onMouseLeave={() => setActiveImageIndex(0)}
      >
        <img
          src={product.images[activeImageIndex] || product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition duration-700"
        />

        {/* Badges Top Left */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 font-mono text-[9px] uppercase font-bold tracking-widest">
          {product.isPolarised && (
            <span className="px-2 py-0.5 rounded bg-black/80 backdrop-blur-md text-[#C8A97E]">
              POLARISED
            </span>
          )}
          {product.isBestseller && (
            <span className="px-2 py-0.5 rounded bg-[#C8A97E] text-black">
              BESTSELLER
            </span>
          )}
        </div>

        {/* Wishlist Heart Top Right */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
          }}
          className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md border border-[#0D0D0D]/10 flex items-center justify-center shadow-md transition hover:scale-110 z-10"
        >
          <Heart className={`w-4 h-4 transition ${isWishlisted ? 'fill-red-500 text-red-500' : 'text-[#0D0D0D]'}`} />
        </button>

        {/* Compare Icon Trigger Top Right 2 */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleCompare(product);
          }}
          className={`absolute top-14 right-3 w-9 h-9 rounded-full backdrop-blur-md border flex items-center justify-center shadow-md transition hover:scale-110 z-10 ${
            isCompared ? 'bg-[#0D0D0D] text-[#C8A97E] border-[#0D0D0D]' : 'bg-white/90 text-[#0D0D0D] border-[#0D0D0D]/10'
          }`}
          title="Compare Frame"
        >
          <Scale className="w-4 h-4" />
        </button>

        {/* Quick Action Overlay Bar on Hover */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-center space-x-2 opacity-0 group-hover:opacity-100 transition duration-300 z-10">
          <button
            onClick={(e) => {
              e.stopPropagation();
              openVirtualTryOn(product);
            }}
            className="flex-1 py-2 rounded-full bg-[#0D0D0D] text-[#C8A97E] font-mono text-[10px] font-bold tracking-widest uppercase hover:bg-[#C8A97E] hover:text-black transition shadow-xl flex items-center justify-center space-x-1"
          >
            <Camera className="w-3.5 h-3.5" />
            <span>TRY ON</span>
          </button>
        </div>
      </div>

      {/* Card Info Section */}
      <div className="p-4 space-y-2 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-[11px] font-mono text-[#0D0D0D]/60 mb-1">
            <span>{product.subcategory} • {product.gender}</span>
            <div className="flex items-center space-x-1 text-[#C8A97E] font-bold">
              <Star className="w-3 h-3 fill-[#C8A97E] text-[#C8A97E]" />
              <span>{product.rating}</span>
            </div>
          </div>

          <h3
            onClick={() => openPdp(product)}
            className="font-editorial text-lg font-bold text-[#0D0D0D] hover:text-[#C8A97E] cursor-pointer transition line-clamp-1"
          >
            {product.name}
          </h3>

          <p className="text-[11px] text-[#0D0D0D]/70 line-clamp-1 mt-0.5">
            {product.subtitle}
          </p>
        </div>

        {/* Swatches & Pricing */}
        <div className="pt-2 border-t border-[#0D0D0D]/08 flex items-center justify-between">
          {/* Color swatches */}
          <div className="flex items-center space-x-1.5">
            {product.colors.map((c, i) => (
              <span
                key={i}
                title={c.name}
                className="w-3.5 h-3.5 rounded-full border border-black/20 shadow-inner"
                style={{ backgroundColor: c.hex }}
              ></span>
            ))}
          </div>

          {/* Pricing */}
          <div className="text-right font-mono">
            <span className="text-xs font-bold text-[#0D0D0D]">₹{product.price}</span>
            {product.mrp > product.price && (
              <span className="text-[10px] text-gray-400 line-through ml-1.5">
                ₹{product.mrp}
              </span>
            )}
          </div>
        </div>
      </div>

    </div>
  );
};
