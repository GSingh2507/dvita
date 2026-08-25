import React, { useState } from 'react';
import { useDvita } from '../../context/DvitaContext';
import { Search, X, Sparkles, ArrowRight } from 'lucide-react';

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
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-start justify-center pt-20 px-4">
      <div className="bg-[#0D0D0D] border border-[#262626] rounded-3xl max-w-2xl w-full p-6 text-[#FBF9F5] shadow-2xl space-y-6 relative overflow-hidden">
        
        <div className="flex items-center justify-between border-b border-[#262626] pb-3">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-[#C8A97E]" />
            <h3 className="font-editorial text-lg font-bold text-white uppercase tracking-wide">
              SMART NLP EYEWEAR SEARCH
            </h3>
          </div>
          <button onClick={() => setActiveModal(null)} className="p-1 text-gray-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSearchSubmit} className="space-y-4">
          <div className="relative">
            <Search className="w-5 h-5 text-[#C8A97E] absolute left-4 top-4" />
            <input
              type="text"
              placeholder="e.g. Black sunglasses under ₹3000 for driving..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-[#141414] border border-[#333333] rounded-2xl pl-12 pr-28 py-3.5 text-sm text-white font-mono placeholder-[#737373] focus:outline-none focus:border-[#C8A97E]"
              autoFocus
            />
            <button
              type="submit"
              className="absolute right-2 top-2 bottom-2 px-5 bg-[#C8A97E] hover:bg-[#B89768] text-black font-mono font-bold text-xs rounded-xl transition"
            >
              SEARCH
            </button>
          </div>
        </form>

        {/* Sample NLP Query Suggestions */}
        <div className="space-y-2 font-mono text-xs">
          <span className="text-[#C8A97E] text-[10px] uppercase font-bold tracking-widest block">Try Natural Language Examples:</span>
          <div className="flex flex-wrap gap-2">
            {sampleQueries.map((sq, i) => (
              <button
                key={i}
                onClick={() => {
                  setQuery(sq);
                }}
                className="px-3 py-1.5 rounded-full bg-[#141414] border border-[#262626] hover:border-[#C8A97E] text-gray-300 hover:text-white transition text-left text-[11px]"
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
