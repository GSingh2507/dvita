import React from 'react';
import { useDvita } from '../../context/DvitaContext';
import { ArrowRight, Sparkles, ShieldCheck } from 'lucide-react';

export const Hero = () => {
  const { setFilters, setActiveModal } = useDvita();

  const scrollToCatalog = (cat) => {
    setFilters(prev => ({ ...prev, category: cat }));
    const elem = document.getElementById('catalog-section');
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative bg-[#0D0D0D] text-[#FBF9F5] overflow-hidden">
      {/* Full-bleed Editorial Lifestyle Background */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=2000&q=85"
          alt="DVITA Eyewear Model Lifestyle"
          className="w-full h-full object-cover object-center opacity-45 scale-105 transition duration-1000"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D0D0D] via-[#0D0D0D]/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D] via-transparent to-transparent"></div>
      </div>

      {/* Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40 flex flex-col justify-center">
        <div className="max-w-2xl space-y-6">
          
          {/* Brand Tagline Badge */}
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#171717]/80 border border-[#C8A97E]/40 text-[#C8A97E] text-xs font-mono tracking-widest uppercase">
            <Sparkles className="w-3.5 h-3.5" />
            <span>THE 2026 EYEWEAR COLLECTION</span>
          </div>

          {/* Statement Headlines */}
          <h1 className="font-editorial text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.05] text-white">
            SEE BETTER.<br />
            <span className="text-[#C8A97E] italic font-serif font-normal">LOOK BETTER.</span>
          </h1>

          {/* Subheading */}
          <p className="text-base sm:text-lg font-light text-[#D4CDC3] max-w-xl leading-relaxed">
            Eyewear designed around your vision, your style and your everyday life. Precision-engineered titanium meets hand-sculpted Italian acetate.
          </p>

          {/* Dual Call-to-Action Buttons */}
          <div className="pt-4 flex flex-wrap items-center gap-4">
            <button
              onClick={() => scrollToCatalog('Eyeglasses')}
              className="px-8 py-4 rounded-full bg-white text-black hover:bg-[#C8A97E] hover:text-black font-mono font-bold text-xs uppercase tracking-widest transition shadow-2xl flex items-center space-x-2"
            >
              <span>SHOP EYEGLASSES</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => scrollToCatalog('Sunglasses')}
              className="px-8 py-4 rounded-full bg-[#171717]/90 text-white border border-white/20 hover:border-[#C8A97E] hover:text-[#C8A97E] font-mono font-bold text-xs uppercase tracking-widest transition flex items-center space-x-2"
            >
              <span>SHOP SUNGLASSES</span>
            </button>

            <button
              onClick={() => setActiveModal('virtualTryOn')}
              className="px-6 py-4 rounded-full bg-[#C8A97E]/20 text-[#C8A97E] border border-[#C8A97E]/60 hover:bg-[#C8A97E] hover:text-black font-mono font-bold text-xs uppercase tracking-widest transition flex items-center space-x-2"
            >
              <Sparkles className="w-4 h-4" />
              <span>TRY ON VIRTUALLY</span>
            </button>
          </div>

          {/* Key Value Props Bar */}
          <div className="pt-8 grid grid-cols-3 gap-4 border-t border-[#262626] text-[11px] font-mono text-[#A3A3A3]">
            <div>
              <span className="block font-bold text-white uppercase">Free Home Try-On</span>
              <span>Pick 5 frames for 3 days</span>
            </div>
            <div>
              <span className="block font-bold text-[#C8A97E] uppercase">AI Fit Score</span>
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
