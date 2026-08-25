import React from 'react';
import { useDvita } from '../../context/DvitaContext';
import { X, Filter, RotateCcw } from 'lucide-react';

export const FilterDrawer = () => {
  const { activeModal, setActiveModal, filters, setFilters } = useDvita();

  if (activeModal !== 'filter') return null;

  const shapes = ["ALL", "Aviator", "Wayfarer", "Round", "Square", "Cat-eye", "Rectangle", "Oversized"];
  const faceShapes = ["ALL", "Oval", "Round", "Square", "Heart", "Diamond"];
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
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end font-sans">
      <div className="bg-[#F0F7FF] w-full max-w-md h-full flex flex-col justify-between shadow-2xl p-6 overflow-y-auto text-[#0F172A]">
        
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#0284C7]/20 pb-4">
          <div className="flex items-center space-x-2">
            <Filter className="w-4 h-4 text-[#0284C7]" />
            <h3 className="font-bold text-xl text-[#0F172A]">Refine Eyewear</h3>
          </div>
          <button
            onClick={() => setActiveModal(null)}
            className="p-1 hover:text-[#0284C7] text-[#0F172A]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filter Groups */}
        <div className="py-6 space-y-6 text-xs text-[#0F172A]">
          
          {/* Category */}
          <div className="space-y-2">
            <span className="text-[#0284C7] uppercase font-bold text-[10px] tracking-wider block">
              Product Category
            </span>
            <div className="flex flex-wrap gap-2">
              {["ALL", "Sunglasses", "Eyeglasses", "Kids", "Premium"].map(c => (
                <button
                  key={c}
                  onClick={() => setFilters({ ...filters, category: c })}
                  className={`px-3.5 py-1.5 rounded-full border transition font-medium ${
                    filters.category === c ? 'bg-[#0284C7] text-white border-[#0284C7]' : 'bg-white text-[#0F172A] border-gray-200 hover:border-[#0284C7]'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          {/* Gender */}
          <div className="space-y-2">
            <span className="text-[#0284C7] uppercase font-bold text-[10px] tracking-wider block">
              Gender / Persona
            </span>
            <div className="flex flex-wrap gap-2">
              {genders.map(g => (
                <button
                  key={g}
                  onClick={() => setFilters({ ...filters, gender: g })}
                  className={`px-3.5 py-1.5 rounded-full border transition font-medium ${
                    filters.gender === g ? 'bg-[#0284C7] text-white border-[#0284C7]' : 'bg-white text-[#0F172A] border-gray-200 hover:border-[#0284C7]'
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>

          {/* Frame Shape */}
          <div className="space-y-2">
            <span className="text-[#0284C7] uppercase font-bold text-[10px] tracking-wider block">
              Frame Geometry / Shape
            </span>
            <div className="flex flex-wrap gap-2">
              {shapes.map(s => (
                <button
                  key={s}
                  onClick={() => setFilters({ ...filters, shape: s })}
                  className={`px-3.5 py-1.5 rounded-full border transition font-medium ${
                    filters.shape === s ? 'bg-[#0284C7] text-white border-[#0284C7]' : 'bg-white text-[#0F172A] border-gray-200 hover:border-[#0284C7]'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          {/* Face Shape Match */}
          <div className="space-y-2">
            <span className="text-[#0284C7] uppercase font-bold text-[10px] tracking-wider block">
              Optimized for Face Shape
            </span>
            <div className="flex flex-wrap gap-2">
              {faceShapes.map(f => (
                <button
                  key={f}
                  onClick={() => setFilters({ ...filters, faceShape: f })}
                  className={`px-3.5 py-1.5 rounded-full border transition font-medium ${
                    filters.faceShape === f ? 'bg-[#0369A1] text-white font-bold border-[#0369A1]' : 'bg-white text-[#0F172A] border-gray-200 hover:border-[#0284C7]'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Slider */}
          <div className="space-y-2 pt-2 border-t border-[#0284C7]/15">
            <div className="flex justify-between items-center text-xs">
              <span className="text-[#0284C7] uppercase font-bold text-[10px] tracking-wider">Maximum Budget</span>
              <span className="font-bold">Up to ₹{filters.priceMax}</span>
            </div>
            <input
              type="range"
              min="1500"
              max="15000"
              step="500"
              value={filters.priceMax}
              onChange={(e) => setFilters({ ...filters, priceMax: Number(e.target.value) })}
              className="w-full accent-[#0284C7]"
            />
          </div>

          {/* Feature Toggles */}
          <div className="space-y-3 pt-2 border-t border-[#0284C7]/15">
            <label className="flex items-center space-x-2 cursor-pointer font-medium">
              <input
                type="checkbox"
                checked={filters.polarisedOnly}
                onChange={(e) => setFilters({ ...filters, polarisedOnly: e.target.checked })}
                className="accent-[#0284C7] w-4 h-4"
              />
              <span>Polarised Lenses Only</span>
            </label>
          </div>

        </div>

        {/* Drawer Action Bar */}
        <div className="border-t border-[#0284C7]/15 pt-4 flex items-center justify-between">
          <button
            onClick={resetFilters}
            className="flex items-center space-x-1 text-xs text-gray-500 hover:text-black transition"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset All</span>
          </button>

          <button
            onClick={() => setActiveModal(null)}
            className="px-6 py-3 rounded-full bg-[#0284C7] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#0369A1] transition shadow-xl"
          >
            APPLY FILTERS
          </button>
        </div>

      </div>
    </div>
  );
};
