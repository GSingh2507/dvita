import React from 'react';
import { Camera, Star } from 'lucide-react';

export const WornByDvita = () => {
  const posts = [
    {
      id: 1,
      handle: "@ananya_m",
      frame: "DVITA Sorrento Aviator",
      image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=600&q=80",
      quote: "The lightest gold aviators I've ever worn. Pure luxury."
    },
    {
      id: 2,
      handle: "@kabir_v",
      frame: "DVITA Milano Square",
      image: "https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=600&q=80",
      quote: "Perfect drive from Mumbai to Goa. Zero glare."
    },
    {
      id: 3,
      handle: "@riya_sen",
      frame: "DVITA Atelier Cat-Eye",
      image: "https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=600&q=80",
      quote: "High fashion statement piece. Gets compliments everywhere."
    },
    {
      id: 4,
      handle: "@dev_kapoor",
      frame: "DVITA Tokyo Titanium",
      image: "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=600&q=80",
      quote: "No blue light eye strain after 10 hours of coding."
    }
  ];

  return (
    <section className="py-20 bg-[#F0F7FF] font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between border-b border-[#0284C7]/15 pb-6">
          <div>
            <span className="text-xs font-semibold text-[#0284C7] tracking-widest uppercase block mb-1">
              COMMUNITY EDITORIAL
            </span>
            <h2 className="font-extrabold text-3xl sm:text-4xl text-[#0F172A]">
              Worn by DVITA
            </h2>
          </div>
          <div className="flex items-center space-x-2 text-xs text-[#0F172A] font-bold mt-2 sm:mt-0">
            <Camera className="w-4 h-4 text-[#0284C7]" />
            <span>#WornByDVITA</span>
          </div>
        </div>

        {/* Editorial Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {posts.map(p => (
            <div key={p.id} className="group relative rounded-2xl overflow-hidden shadow-md bg-white border border-[#0284C7]/15">
              <div className="h-72 overflow-hidden relative">
                <img
                  src={p.image}
                  alt={p.handle}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/80 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition"></div>
                <div className="absolute top-3 right-3 bg-[#0F172A]/80 backdrop-blur-md px-2 py-1 rounded text-[10px] text-[#38BDF8] font-bold flex items-center">
                  <Star className="w-3 h-3 fill-[#38BDF8] text-[#38BDF8] mr-1" />
                  <span>5.0</span>
                </div>
              </div>

              <div className="p-4 space-y-2 text-xs">
                <div className="flex justify-between items-center">
                  <span className="font-bold text-[#0F172A]">{p.handle}</span>
                  <span className="text-[10px] text-[#0284C7] font-semibold">{p.frame}</span>
                </div>
                <p className="text-[11px] text-[#0F172A]/70 italic leading-snug">
                  "{p.quote}"
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
