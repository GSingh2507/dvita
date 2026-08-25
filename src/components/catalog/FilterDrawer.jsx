import React from 'react';
import { useDvita } from '../../context/DvitaContext';
import { X, Filter, RotateCcw, Check } from 'lucide-react';

export const FilterDrawer = () => {
  const { activeModal, setActiveModal, filters, setFilters } = useDvita();

  if (activeModal !== 'filter') return null;

  const shapes = ["ALL", "Aviator", "Wayfarer", "Round", "Square", "Cat-eye", "Rectangle", "Oversized"];
  const faceShapes = ["ALL", "Oval", "Round", "Square", "Heart", "Diamond"];
  const materials = ["ALL", "Handcrafted Italian Acetate", "Aerospace Titanium", "Stainless Steel Wire", "TR90 Flexible"];
  const genders = ["ALL", "Women", "Men", "Unisex", "Kids"];

  const resetFilters = () => {
    setFilters({
      category: "ALL",
      gender: "ALL",
      shape: "ALL",
      faceShape: "ALL",
      material: "ALL",
      priceMax: 15000,
      polarisedOnly: false,
      uvOnly: false,
      searchQuery: ""
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex justify-end">
      <div className="bg-[#FBF9F5] w-full max-w-md h-full flex flex-col justify-between shadow-2xl p-6 overflow-y-auto">
        
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#0D0D0D]/10 pb-4">
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-[#C8A97E]" />
            <h3 className="font-editorial text-xl font-bold text-[#0D0D0D]">Refine Eyewear</h3>
          </div>
          <button
            onClick={() => setActiveModal(null)}
            className="p-1 hover:text-[#C8A97E] text-[#0D0D0D]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Groups */}
        <div className="py-6 space-y-6 font-mono text-xs text-[#0D0D0D]">
          
          {/* Category */}
          <div className="space-y-2">
            <span className="text-[#C8A97E] uppercase font-bold text-[10px] tracking-widest block">
              Product Category
            </span>
            <div className="flex flex-wrap gap-2">
              {["ALL", "Sunglasses", "Eyeglasses", "Kids", "Premium"].map(c => (
                <button
                  key={c}
                  onClick={() => setFilters({ ...filters, category: c })}
                  className={`px-3 py-1.5 rounded-full border transition ${
                    filters.category === c ? 'bg-[#0D0D0D] text-white border-[#0D0D0D]' : 'bg-white text-[#0D0D0D] border-[#0D0D0D]/10 hover:border-[#C8A97E]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Gender */}
          <div className="space-y-2">
            <span className="text-[#C8A97E] uppercase font-bold text-[10px] tracking-widest block">
              Gender / Persona
            </span>
            <div className="flex flex-wrap gap-2">
              {genders.map(g => (
                <button
                  key={g}
                  onClick={() => setFilters({ ...filters, gender: g })}
                  className={`px-3 py-1.5 rounded-full border transition ${
                    filters.gender === g ? 'bg-[#0D0D0D] text-white border-[#0D0D0D]' : 'bg-white text-[#0D0D0D] border-[#0D0D0D]/10 hover:border-[#C8A97E]'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* Frame Shape */}
          <div className="space-y-2">
            <span className="text-[#C8A97E] uppercase font-bold text-[10px] tracking-widest block">
              Frame Geometry / Shape
            </span>
            <div className="flex flex-wrap gap-2">
              {shapes.map(s => (
                <button
                  key={s}
                  onClick={() => setFilters({ ...filters, shape: s })}
                  className={`px-3 py-1.5 rounded-full border transition ${
                    filters.shape === s ? 'bg-[#0D0D0D] text-white border-[#0D0D0D]' : 'bg-white text-[#0D0D0D] border-[#0D0D0D]/10 hover:border-[#C8A97E]'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Face Shape Match */}
          <div className="space-y-2">
            <span className="text-[#C8A97E] uppercase font-bold text-[10px] tracking-widest block">
              Optimized for Face Shape
            </span>
            <div className="flex flex-wrap gap-2">
              {faceShapes.map(f => (
                <button
                  key={f}
                  onClick={() => setFilters({ ...filters, faceShape: f })}
                  className={`px-3 py-1.5 rounded-full border transition ${
                    filters.faceShape === f ? 'bg-[#C8A97E] text-black font-bold border-[#C8A97E]' : 'bg-white text-[#0D0D0D] border-[#0D0D0D]/10 hover:border-[#C8A97E]'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Slider */}
          <div className="space-y-2 pt-2 border-t border-[#0D0D0D]/10">
            <div className="flex justify-between items-center text-xs">
              <span className="text-[#C8A97E] uppercase font-bold text-[10px] tracking-widest">Maximum Budget</span>
              <span className="font-bold">Up to ₹{filters.priceMax}</span>
            </div>
            <input
              type="range"
              min="1500"
              max="15000"
              step="500"
              value={filters.priceMax}
              onChange={(e) => setFilters({ ...filters, priceMax: Number(e.target.value) })}
              className="w-full accent-[#C8A97E]"
            />
          </div>

          {/* Feature Toggles */}
          <div className="space-y-3 pt-2 border-t border-[#0D0D0D]/10">
            <label className="flex items-center space-x-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filters.polarisedOnly}
                onChange={(e) => setFilters({ ...filters, polarisedOnly: e.target.checked })}
                className="accent-[#C8A97E] w-4 h-4"
              />
              <span>Polarised Lenses Only</span>
            </label>
          </div>

        </div>

        {/* Drawer Action Bar */}
        <div className="border-t border-[#0D0D0D]/10 pt-4 flex items-center justify-between">
          <button
            onClick={resetFilters}
            className="flex items-center space-x-1 text-xs font-mono text-gray-500 hover:text-black transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset All</span>
          </button>

          <button
            onClick={() => setActiveModal(null)}
            className="px-6 py-3 rounded-full bg-[#0D0D0D] text-white font-mono text-xs font-bold uppercase tracking-widest hover:bg-[#C8A97E] hover:text-black transition shadow-xl"
          >
            APPLY FILTERS
          </button>
        </div>

      </div>
    </div>
  );
};
