import React from 'react';
import { useDvita } from '../../context/DvitaContext';
import { ArrowUpRight } from 'lucide-react';

export const CategoryGrid = () => {
  const { setFilters, setActiveView } = useDvita();

  const categories = [
    {
      id: "Eyeglasses",
      title: "EYEGLASSES",
      subtitle: "Optical frames for daily precision",
      image: "https://images.unsplash.com/photo-1591076482161-42ce6da69f67?auto=format&fit=crop&w=800&q=80",
      span: "lg:col-span-4"
    },
    {
      id: "Sunglasses",
      title: "SUNGLASSES",
      subtitle: "Polarised UV400 fashion shades",
      image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80",
      span: "lg:col-span-8"
    },
    {
      id: "PrescriptionSun",
      title: "PRESCRIPTION SUNGLASSES",
      subtitle: "Sun protection tailored to your vision",
      image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=800&q=80",
      span: "lg:col-span-4"
    },
    {
      id: "BlueLight",
      title: "BLUE LIGHT GLASSES",
      subtitle: "Screen protection for work & study",
      image: "https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&w=800&q=80",
      span: "lg:col-span-4"
    },
    {
      id: "Premium",
      title: "PREMIUM TITANIUM",
      subtitle: "Japanese 18K gold & aerospace metal",
      image: "https://images.unsplash.com/photo-1508296695146-257a814070b4?auto=format&fit=crop&w=800&q=80",
      span: "lg:col-span-4"
    }
  ];

  const handleSelectCat = (catId) => {
    let catFilter = "ALL";
    if (catId === "Eyeglasses" || catId === "BlueLight") catFilter = "Eyeglasses";
    else if (catId === "Sunglasses" || catId === "PrescriptionSun") catFilter = "Sunglasses";
    else if (catId === "Premium") catFilter = "Premium";

    setFilters(f => ({ ...f, category: catFilter }));
    setActiveView('storefront');
    const elem = document.getElementById('catalog-section');
    if (elem) elem.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-[#0D0D0D]/10 pb-6">
        <div>
          <span className="text-xs font-mono text-[#C8A97E] tracking-widest uppercase font-bold block mb-1">
            EXPLORE THE SPECTRUM
          </span>
          <h2 className="font-editorial text-3xl sm:text-4xl font-black text-[#0D0D0D]">
            Curated Eyewear Categories
          </h2>
        </div>
        <p className="text-xs font-mono text-[#0D0D0D]/60 max-w-xs mt-2 sm:mt-0 text-right">
          Handcrafted frames engineered for optical clarity, lightweight comfort, and distinct personal style.
        </p>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {categories.map((cat) => (
          <div
            key={cat.id}
            onClick={() => handleSelectCat(cat.id)}
            className={`${cat.span} group relative h-80 sm:h-96 rounded-2xl overflow-hidden cursor-pointer shadow-lg transition duration-500 hover:shadow-2xl`}
          >
            {/* Image */}
            <img
              src={cat.image}
              alt={cat.title}
              className="w-full h-full object-cover object-center group-hover:scale-105 transition duration-700"
            />
            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/90 via-[#0D0D0D]/30 to-transparent group-hover:from-[#0D0D0D]/95 transition"></div>

            {/* Title & Subtitle */}
            <div className="absolute bottom-0 left-0 right-0 p-6 flex items-end justify-between">
              <div>
                <span className="text-[10px] font-mono tracking-widest uppercase text-[#C8A97E] block mb-1">
                  {cat.subtitle}
                </span>
                <h3 className="font-editorial text-xl sm:text-2xl font-bold text-white group-hover:text-[#C8A97E] transition">
                  {cat.title}
                </h3>
              </div>
              <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md text-white border border-white/20 flex items-center justify-center group-hover:bg-[#C8A97E] group-hover:text-black group-hover:border-[#C8A97E] transition">
                <ArrowUpRight className="w-5 h-5" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
