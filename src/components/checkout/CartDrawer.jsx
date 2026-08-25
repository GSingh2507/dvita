import React from 'react';
import { useDvita } from '../../context/DvitaContext';
import { ShoppingBag, X, Trash2, ArrowRight } from 'lucide-react';

export const CartDrawer = () => {
  const { activeModal, setActiveModal, cart, removeFromCart } = useDvita();

  if (activeModal !== 'cart') return null;

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex justify-end font-sans">
      <div className="bg-[#F0F7FF] w-full max-w-md h-full flex flex-col justify-between shadow-2xl p-6 overflow-y-auto text-[#0F172A]">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#0284C7]/15 pb-4">
          <div className="flex items-center space-x-2">
            <ShoppingBag className="w-5 h-5 text-[#0284C7]" />
            <h3 className="text-xl font-bold text-[#0F172A]">Your DVITA Bag</h3>
          </div>
          <button onClick={() => setActiveModal(null)} className="p-1 hover:text-[#0284C7]">
            <X className="w-6 h-6" />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="py-20 text-center space-y-3 text-xs text-gray-500">
            <p>Your shopping bag is empty.</p>
            <button
              onClick={() => setActiveModal(null)}
              className="px-6 py-2.5 rounded-full bg-[#0284C7] text-white font-bold text-xs uppercase tracking-wider hover:bg-[#0369A1] transition"
            >
              Explore Catalog
            </button>
          </div>
        ) : (
          <div className="py-4 space-y-4 text-xs flex-1 overflow-y-auto pr-1">
            {cart.map(item => (
              <div key={item.id} className="bg-white p-4 rounded-2xl border border-[#0284C7]/15 space-y-3 shadow-sm relative">
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="absolute top-3 right-3 text-gray-400 hover:text-red-500"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                <div className="flex items-center space-x-3">
                  <img src={item.product.images[0]} alt="" className="w-16 h-16 object-cover rounded-xl bg-[#E0F2FE]/40" />
                  <div>
                    <span className="text-[10px] text-[#0284C7] uppercase font-bold">{item.product.subcategory}</span>
                    <h4 className="text-sm font-bold text-[#0F172A]">{item.product.name}</h4>
                    <span className="text-[10px] text-gray-500">Color: {item.selectedColor.name}</span>
                  </div>
                </div>

                <div className="bg-[#E0F2FE]/50 p-2.5 rounded-xl space-y-1 text-[10px] text-[#0F172A]/80">
                  <div className="flex justify-between font-bold">
                    <span>Lens Option:</span>
                    <span className="text-[#0284C7]">{item.lensType}</span>
                  </div>
                  {item.prescription && (
                    <div className="text-gray-500">
                      Prescription Locked: SPH {item.prescription.SPH} | PD {item.prescription.PD}
                    </div>
                  )}
                </div>

                <div className="flex justify-between items-center pt-1 text-xs">
                  <span className="text-gray-500">Qty: {item.quantity}</span>
                  <span className="font-bold text-[#0F172A] text-sm">₹{item.price * item.quantity}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Footer Subtotal & Checkout Trigger */}
        {cart.length > 0 && (
          <div className="border-t border-[#0284C7]/15 pt-4 space-y-4 text-xs">
            <div className="space-y-1">
              <div className="flex justify-between text-gray-500 text-xs">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-gray-500 text-xs">
                <span>Pan-India Shipping</span>
                <span className="text-[#0284C7] font-bold">FREE</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-[#0F172A] pt-2 border-t border-gray-200">
                <span>Total Amount</span>
                <span className="text-xl font-extrabold text-[#0F172A]">₹{subtotal}</span>
              </div>
            </div>

            <button
              onClick={() => setActiveModal('checkout')}
              className="w-full py-4 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-xs uppercase tracking-wider transition shadow-xl flex items-center justify-center space-x-2"
            >
              <span>PROCEED TO CHECKOUT</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
