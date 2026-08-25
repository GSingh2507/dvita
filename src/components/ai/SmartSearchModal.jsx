import React, { useState } from 'react';
import { useDvita } from '../../context/DvitaContext';
import { Search, X, Sparkles } from 'lucide-react';

export const SmartSearchModal = () => {
  const { activeModal, setActiveModal, setFilters, setActiveView } = useDvita();
  const [query, setQuery] = useState('');

  if (activeModal !== 'search') return null;

  const sampleQueries = [
    "Black sunglasses under ₹3000 for driving",
    "Thin metal glasses for office",
    "Round sunglasses under ₹2000",
    "Premium gold titanium frames",
    "Eyeglasses for a minimalist look"
  ];

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    let catFilter = "ALL";
    let shapeFilter = "ALL";
    let maxPrice = 15000;
    let polarised = false;

    const lower = query.toLowerCase();

    if (lower.includes("sun")) catFilter = "Sunglasses";
    else if (lower.includes("glass") || lower.includes("office") || lower.includes("metal")) catFilter = "Eyeglasses";

    if (lower.includes("round")) shapeFilter = "Round";
    else if (lower.includes("square")) shapeFilter = "Square";
    else if (lower.includes("aviator")) shapeFilter = "Aviator";
    else if (lower.includes("wayfarer")) shapeFilter = "Wayfarer";

    if (lower.includes("3000")) maxPrice = 3000;
    else if (lower.includes("2000")) maxPrice = 2000;
    else if (lower.includes("5000")) maxPrice = 5000;

    if (lower.includes("driving") || lower.includes("polar")) polarised = true;

    setFilters(f => ({
      ...f,
      category: catFilter,
      shape: shapeFilter,
      priceMax: maxPrice,
      polarisedOnly: polarised,
      searchQuery: query
    }));

    setActiveModal(null);
    setActiveView('storefront');
    const elem = document.getElementById('catalog-section');
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-start justify-center pt-20 px-4 font-sans">
      <div className="bg-[#0A1128] border border-[#1E293B] rounded-3xl max-w-2xl w-full p-6 text-[#F0F7FF] shadow-2xl space-y-6 relative overflow-hidden">
        
        <div className="flex items-center justify-between border-b border-[#1E293B] pb-3">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-[#38BDF8]" />
            <h3 className="text-lg font-bold text-white uppercase tracking-wide">
              SMART NLP EYEWEAR SEARCH
            </h3>
          </div>
          <button onClick={() => setActiveModal(null)} className="p-1 text-gray-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSearchSubmit} className="space-y-4">
          <div className="relative">
            <Search className="w-5 h-5 text-[#38BDF8] absolute left-4 top-4" />
            <input
              type="text"
              placeholder="e.g. Black sunglasses under ₹3000 for driving..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-[#0F172A] border border-[#334155] rounded-2xl pl-12 pr-28 py-3.5 text-sm text-white placeholder-[#64748B] focus:outline-none focus:border-[#38BDF8]"
              autoFocus
            />
            <button
              type="submit"
              className="absolute right-2 top-2 bottom-2 px-5 bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-xs rounded-xl transition"
            >
              SEARCH
            </button>
          </div>
        </form>

        {/* Sample NLP Query Suggestions */}
        <div className="space-y-2 text-xs">
          <span className="text-[#38BDF8] text-[10px] uppercase font-bold tracking-wider block">Try Natural Language Examples:</span>
          <div className="flex flex-wrap gap-2">
            {sampleQueries.map((sq, i) => (
              <button
                key={i}
                onClick={() => {
                  setQuery(sq);
                }}
                className="px-3 py-1.5 rounded-full bg-[#0F172A] border border-[#1E293B] hover:border-[#38BDF8] text-gray-300 hover:text-white transition text-left text-[11px]"
              >
                "{sq}"
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
