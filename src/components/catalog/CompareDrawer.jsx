import React from 'react';
import { useDvita } from '../../context/DvitaContext';
import { Scale, X, ShoppingBag, Camera, Check } from 'lucide-react';

export const CompareDrawer = () => {
  const { activeModal, setActiveModal, compareList, toggleCompare, addToCart, openVirtualTryOn } = useDvita();

  if (activeModal !== 'compare') return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#FBF9F5] border border-[#0D0D0D]/10 rounded-3xl max-w-5xl w-full p-6 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-[#0D0D0D]/10 pb-4">
          <div className="flex items-center space-x-2">
            <Scale className="w-5 h-5 text-[#C8A97E]" />
            <h3 className="font-editorial text-2xl font-bold text-[#0D0D0D]">Frame Comparison</h3>
          </div>
          <button
            onClick={() => setActiveModal(null)}
            className="p-1 hover:text-[#C8A97E] text-[#0D0D0D]"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {compareList.length === 0 ? (
          <div className="py-12 text-center space-y-3 font-mono text-xs text-gray-500">
            <p>No frames selected for comparison.</p>
            <p className="text-[11px]">Click the scale icon on any product card to add up to 3 frames side-by-side.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 font-mono text-xs">
            {compareList.map(item => (
              <div key={item.id} className="bg-white p-5 rounded-2xl border border-[#0D0D0D]/10 flex flex-col justify-between space-y-4 shadow-sm relative">
                <button
                  onClick={() => toggleCompare(item)}
                  className="absolute top-3 right-3 text-gray-400 hover:text-red-500 font-bold"
                  title="Remove from comparison"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="space-y-3">
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    className="w-full h-44 object-cover rounded-xl bg-[#F4F0EA]"
                  />
                  <div>
                    <span className="text-[10px] text-[#C8A97E] uppercase tracking-widest block">{item.subcategory}</span>
                    <h4 className="font-editorial text-lg font-bold text-[#0D0D0D]">{item.name}</h4>
                    <div className="text-sm font-bold text-[#0D0D0D] mt-1">₹{item.price}</div>
                  </div>

                  {/* Spec Comparison Attributes */}
                  <div className="space-y-2 pt-3 border-t border-[#0D0D0D]/10 text-[11px]">
                    <div className="flex justify-between py-1 border-b border-gray-100">
                      <span className="text-gray-400">Frame Shape:</span>
                      <strong className="text-[#0D0D0D]">{item.frameShape}</strong>
                    </div>
                    <div className="flex justify-between py-1 border-b border-gray-100">
                      <span className="text-gray-400">Material:</span>
                      <strong className="text-[#0D0D0D] truncate max-w-[120px]">{item.material}</strong>
                    </div>
                    <div className="flex justify-between py-1 border-b border-gray-100">
                      <span className="text-gray-400">Frame Width:</span>
                      <strong className="text-[#0D0D0D]">{item.specs.frameWidth}</strong>
                    </div>
                    <div className="flex justify-between py-1 border-b border-gray-100">
                      <span className="text-gray-400">Weight:</span>
                      <strong className="text-[#0D0D0D]">{item.specs.weight}</strong>
                    </div>
                    <div className="flex justify-between py-1 border-b border-gray-100">
                      <span className="text-gray-400">Polarised:</span>
                      <strong className={item.isPolarised ? 'text-emerald-600' : 'text-gray-400'}>
                        {item.isPolarised ? 'YES (100%)' : 'NO'}
                      </strong>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-gray-400">UV400 Protection:</span>
                      <strong className="text-emerald-600">YES</strong>
                    </div>
                  </div>
                </div>

                {/* CTAs */}
                <div className="space-y-2 pt-2">
                  <button
                    onClick={() => {
                      setActiveModal(null);
                      openVirtualTryOn(item);
                    }}
                    className="w-full py-2 rounded-full bg-black text-[#C8A97E] font-bold text-[10px] tracking-widest uppercase hover:bg-[#C8A97E] hover:text-black transition flex items-center justify-center space-x-1"
                  >
                    <Camera className="w-3.5 h-3.5" />
                    <span>TRY VIRTUALLY</span>
                  </button>

                  <button
                    onClick={() => addToCart(item, item.colors[0])}
                    className="w-full py-2 rounded-full bg-[#C8A97E] text-black font-bold text-[10px] tracking-widest uppercase hover:bg-[#B89768] transition flex items-center justify-center space-x-1"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>ADD TO CART</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
