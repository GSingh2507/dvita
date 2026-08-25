import React, { useState } from 'react';
import { useDvita } from '../../context/DvitaContext';
import { ShieldCheck, Sun, ArrowRight, CheckCircle2 } from 'lucide-react';

export const SunEditSection = () => {
  const { setFilters, setActiveView } = useDvita();
  const [selectedShape, setSelectedShape] = useState('ALL');

  const shapes = [
    { name: 'ALL', label: 'All Sunglasses' },
    { name: 'Aviator', label: 'Aviators' },
    { name: 'Wayfarer', label: 'Wayfarers' },
    { name: 'Round', label: 'Round' },
    { name: 'Square', label: 'Square' },
    { name: 'Cat-eye', label: 'Cat-Eye' },
    { name: 'Oversized', label: 'Oversized' }
  ];

  const handleShapeSelect = (shape) => {
    setSelectedShape(shape);
    setFilters(f => ({
      ...f,
      category: 'Sunglasses',
      shape: shape === 'ALL' ? 'ALL' : shape,
      polarisedOnly: true
    }));
    setActiveView('storefront');
    const elem = document.getElementById('catalog-section');
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="bg-[#0D0D0D] text-[#FBF9F5] py-24 my-12 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#C8A97E]/05 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
        
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-[#262626] pb-8">
          <div className="lg:col-span-8 space-y-3">
            <div className="inline-flex items-center space-x-2 text-[#C8A97E] text-xs font-mono tracking-widest uppercase">
              <Sun className="w-4 h-4" />
              <span>THE SUN EDIT</span>
            </div>
            <h2 className="font-editorial text-3xl sm:text-5xl font-black text-white leading-tight">
              Protection, attitude and a little bit of shade.
            </h2>
            <p className="text-sm font-light text-[#A3A3A3] max-w-2xl leading-relaxed">
              Every pair of DVITA sunglasses comes standard with 100% UV400 maximum radiation protection and Japanese polarisation technology to eliminate reflected road & water glare.
            </p>
          </div>

          <div className="lg:col-span-4 flex justify-start lg:justify-end">
            <button
              onClick={() => handleShapeSelect('ALL')}
              className="px-6 py-3.5 rounded-full bg-[#C8A97E] hover:bg-[#B89768] text-black font-mono font-bold text-xs uppercase tracking-widest transition flex items-center space-x-2 shadow-xl"
            >
              <span>EXPLORE ALL SUNGLASSES</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Shape Filter Buttons Carousel */}
        <div className="flex items-center space-x-3 overflow-x-auto pb-2">
          {shapes.map(s => (
            <button
              key={s.name}
              onClick={() => handleShapeSelect(s.name)}
              className={`px-5 py-2.5 rounded-full text-xs font-mono font-bold uppercase tracking-wider whitespace-nowrap transition ${
                selectedShape === s.name
                  ? 'bg-white text-black ring-2 ring-[#C8A97E]'
                  : 'bg-[#171717] text-[#A3A3A3] hover:text-white border border-[#262626]'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Feature Highlights Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 text-xs font-mono">
          <div className="bg-[#141414] p-6 rounded-2xl border border-[#262626] space-y-2">
            <div className="w-8 h-8 rounded-full bg-[#C8A97E]/10 text-[#C8A97E] flex items-center justify-center font-bold">
              01
            </div>
            <h4 className="text-sm font-extrabold text-white">Tri-Laminate Polarisation</h4>
            <p className="text-[#A3A3A3] leading-relaxed">
              Eliminates 99.9% of blinded road reflections for driving, sailing, and mountain clarity.
            </p>
          </div>

          <div className="bg-[#141414] p-6 rounded-2xl border border-[#262626] space-y-2">
            <div className="w-8 h-8 rounded-full bg-[#C8A97E]/10 text-[#C8A97E] flex items-center justify-center font-bold">
              02
            </div>
            <h4 className="text-sm font-extrabold text-white">Prescription Sun Available</h4>
            <p className="text-[#A3A3A3] leading-relaxed">
              All DVITA sunglasses can be custom-glazed with your exact optical prescription power.
            </p>
          </div>

          <div className="bg-[#141414] p-6 rounded-2xl border border-[#262626] space-y-2">
            <div className="w-8 h-8 rounded-full bg-[#C8A97E]/10 text-[#C8A97E] flex items-center justify-center font-bold">
              03
            </div>
            <h4 className="text-sm font-extrabold text-white">Scratch & Oleophobic Coat</h4>
            <p className="text-[#A3A3A3] leading-relaxed">
              Repels water, dust, and facial oils. High-durability anti-scratch coating on both sides.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
