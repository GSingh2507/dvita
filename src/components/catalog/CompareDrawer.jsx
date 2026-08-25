import React from 'react';
import { useDvita } from '../../context/DvitaContext';
import { Scale, X, ShoppingBag, Camera } from 'lucide-react';

export const CompareDrawer = () => {
  const { activeModal, setActiveModal, compareList, toggleCompare, addToCart, openVirtualTryOn } = useDvita();

  if (activeModal !== 'compare') return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-center justify-center p-4 font-sans">
      <div className="bg-[#F0F7FF] border border-[#0284C7]/20 rounded-3xl max-w-5xl w-full p-6 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto text-[#0F172A]">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-[#0284C7]/15 pb-4">
          <div className="flex items-center space-x-2">
            <Scale className="w-5 h-5 text-[#0284C7]" />
            <h3 className="text-2xl font-extrabold text-[#0F172A]">Frame Comparison</h3>
          </div>
          <button
            onClick={() => setActiveModal(null)}
            className="p-1 hover:text-[#0284C7] text-[#0F172A]"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {compareList.length === 0 ? (
          <div className="py-12 text-center space-y-3 text-xs text-gray-500">
            <p>No frames selected for comparison.</p>
            <p className="text-[11px]">Click the scale icon on any product card to add up to 3 frames side-by-side.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs">
            {compareList.map(item => (
              <div key={item.id} className="bg-white p-5 rounded-2xl border border-[#0284C7]/15 flex flex-col justify-between space-y-4 shadow-sm relative">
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
                    className="w-full h-44 object-cover rounded-xl bg-[#E0F2FE]/40"
                  />
                  <div>
                    <span className="text-[10px] text-[#0284C7] uppercase tracking-wider block font-bold">{item.subcategory}</span>
                    <h4 className="text-lg font-bold text-[#0F172A]">{item.name}</h4>
                    <div className="text-sm font-bold text-[#0F172A] mt-1">₹{item.price}</div>
                  </div>

                  {/* Spec Comparison Attributes */}
                  <div className="space-y-2 pt-3 border-t border-gray-100 text-[11px]">
                    <div className="flex justify-between py-1 border-b border-gray-100">
                      <span className="text-gray-500">Frame Shape:</span>
                      <strong className="text-[#0F172A]">{item.frameShape}</strong>
                    </div>
                    <div className="flex justify-between py-1 border-b border-gray-100">
                      <span className="text-gray-500">Material:</span>
                      <strong className="text-[#0F172A] truncate max-w-[120px]">{item.material}</strong>
                    </div>
                    <div className="flex justify-between py-1 border-b border-gray-100">
                      <span className="text-gray-500">Frame Width:</span>
                      <strong className="text-[#0F172A]">{item.specs.frameWidth}</strong>
                    </div>
                    <div className="flex justify-between py-1 border-b border-gray-100">
                      <span className="text-gray-500">Weight:</span>
                      <strong className="text-[#0F172A]">{item.specs.weight}</strong>
                    </div>
                    <div className="flex justify-between py-1 border-b border-gray-100">
                      <span className="text-gray-500">Polarised:</span>
                      <strong className={item.isPolarised ? 'text-[#0284C7]' : 'text-gray-400'}>
                        {item.isPolarised ? 'YES (100%)' : 'NO'}
                      </strong>
                    </div>
                    <div className="flex justify-between py-1">
                      <span className="text-gray-500">UV400 Protection:</span>
                      <strong className="text-[#0284C7]">YES</strong>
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
                    className="w-full py-2 rounded-full bg-[#0F172A] text-[#38BDF8] font-bold text-[10px] tracking-wider uppercase hover:bg-[#0284C7] hover:text-white transition flex items-center justify-center space-x-1"
                  >
                    <Camera className="w-3.5 h-3.5" />
                    <span>TRY VIRTUALLY</span>
                  </button>

                  <button
                    onClick={() => addToCart(item, item.colors[0])}
                    className="w-full py-2 rounded-full bg-[#0284C7] text-white font-bold text-[10px] tracking-wider uppercase hover:bg-[#0369A1] transition flex items-center justify-center space-x-1"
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
