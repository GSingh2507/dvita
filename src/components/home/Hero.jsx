import React from 'react';
import { useDvita } from '../../context/DvitaContext';
import { ArrowRight, Sparkles } from 'lucide-react';

export const Hero = () => {
  const { setFilters, setActiveModal } = useDvita();

  const scrollToCatalog = (cat) => {
    setFilters(prev => ({ ...prev, category: cat }));
    const elem = document.getElementById('catalog-section');
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative bg-[#0A1128] text-[#F0F7FF] overflow-hidden font-sans">
      {/* Full-bleed Editorial Lifestyle Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=2000&q=85"
          alt="DVITA Eyewear Model Lifestyle"
          className="w-full h-full object-cover object-center opacity-40 scale-105 transition duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0A1128] via-[#0A1128]/85 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A1128] via-transparent to-transparent"></div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40 flex flex-col justify-center">
        <div className="max-w-2xl space-y-6">
          
          {/* Brand Tagline Badge */}
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#0F172A]/80 border border-[#38BDF8]/40 text-[#38BDF8] text-xs uppercase font-semibold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>THE 2026 BLUE SPECTRUM COLLECTION</span>
          </div>

          {/* Statement Headlines */}
          <h1 className="font-extrabold text-4xl sm:text-6xl lg:text-7xl tracking-tight leading-[1.08] text-white">
            SEE BETTER.<br />
            <span className="text-[#38BDF8] italic font-normal">LOOK BETTER.</span>
          </h1>

          {/* Subheading */}
          <p className="text-base sm:text-lg font-light text-[#BAE6FD] max-w-xl leading-relaxed">
            Eyewear designed around your vision, your style and your everyday life. Precision-engineered titanium meets hand-sculpted Italian acetate.
          </p>

          {/* Dual Call-to-Action Buttons */}
          <div className="pt-4 flex flex-wrap items-center gap-4">
            <button
              onClick={() => scrollToCatalog('Eyeglasses')}
              className="px-8 py-4 rounded-full bg-[#0284C7] text-white hover:bg-[#0369A1] font-bold text-xs uppercase tracking-wider transition shadow-2xl flex items-center space-x-2"
            >
              <span>SHOP EYEGLASSES</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => scrollToCatalog('Sunglasses')}
              className="px-8 py-4 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/20 hover:border-[#38BDF8] hover:text-[#38BDF8] font-bold text-xs uppercase tracking-wider transition flex items-center space-x-2"
            >
              <span>SHOP SUNGLASSES</span>
            </button>

            <button
              onClick={() => setActiveModal('virtualTryOn')}
              className="px-6 py-4 rounded-full bg-[#38BDF8]/20 text-[#38BDF8] border border-[#38BDF8]/60 hover:bg-[#38BDF8] hover:text-black font-bold text-xs uppercase tracking-wider transition flex items-center space-x-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>TRY ON VIRTUALLY</span>
            </button>
          </div>

          {/* Key Value Props Bar */}
          <div className="pt-8 grid grid-cols-3 gap-4 border-t border-[#1E293B] text-[11px] text-[#94A3B8]">
            <div>
              <span className="block font-bold text-white uppercase">Free Home Try-On</span>
              <span>Pick 5 frames for 3 days</span>
            </div>
            <div>
              <span className="block font-bold text-[#38BDF8] uppercase">AI Fit Score</span>
              <span>Precision facial matching</span>
            </div>
            <div>
              <span className="block font-bold text-white uppercase">1-Year Warranty</span>
              <span>Pan-India free shipping</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
