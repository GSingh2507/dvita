import React from 'react';
import { useDvita } from '../../context/DvitaContext';
import { ShoppingBag, X, Trash2, ArrowRight, ShieldCheck } from 'lucide-react';

export const CartDrawer = () => {
  const { activeModal, setActiveModal, cart, removeFromCart } = useDvita();

  if (activeModal !== 'cart') return null;

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex justify-end">
      <div className="bg-[#FBF9F5] w-full max-w-md h-full flex flex-col justify-between shadow-2xl p-6 overflow-y-auto text-[#0D0D0D]">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#0D0D0D]/10 pb-4">
          <div className="flex items-center space-x-2">
            <ShoppingBag className="w-5 h-5 text-[#C8A97E]" />
            <h3 className="font-editorial text-xl font-bold text-[#0D0D0D]">Your DVITA Bag</h3>
          </div>
          <button onClick={() => setActiveModal(null)} className="p-1 hover:text-[#C8A97E]">
            <X className="w-6 h-6" />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="py-20 text-center space-y-3 font-mono text-xs text-gray-500">
            <p>Your shopping bag is empty.</p>
            <button
              onClick={() => setActiveModal(null)}
              className="px-6 py-2.5 rounded-full bg-[#0D0D0D] text-white font-bold text-xs uppercase tracking-widest"
            >
              Explore Catalog
            </button>
          </div>
        ) : (
          <div className="py-4 space-y-4 font-mono text-xs flex-1 overflow-y-auto pr-1">
            {cart.map(item => (
              <div key={item.id} className="bg-white p-4 rounded-2xl border border-[#0D0D0D]/10 space-y-3 shadow-sm relative">
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="absolute top-3 right-3 text-gray-400 hover:text-red-500"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                <div className="flex items-center space-x-3">
                  <img src={item.product.images[0]} alt="" className="w-16 h-16 object-cover rounded-xl bg-[#F4F0EA]" />
                  <div>
                    <span className="text-[10px] text-[#C8A97E] uppercase font-bold">{item.product.subcategory}</span>
                    <h4 className="font-editorial text-sm font-bold text-[#0D0D0D]">{item.product.name}</h4>
                    <span className="text-[10px] text-gray-500">Color: {item.selectedColor.name}</span>
                  </div>
                </div>

                <div className="bg-[#F4F0EA] p-2.5 rounded-xl space-y-1 text-[10px] text-[#0D0D0D]/80">
                  <div className="flex justify-between font-bold">
                    <span>Lens Option:</span>
                    <span className="text-[#0D0D0D]">{item.lensType}</span>
                  </div>
                  {item.prescription && (
                    <div className="text-gray-500">
                      Prescription Locked: SPH {item.prescription.SPH} | PD {item.prescription.PD}
                    </div>
                  )}
                </div>

                <div className="flex justify-between items-center pt-1 text-xs">
                  <span className="text-gray-500">Qty: {item.quantity}</span>
                  <span className="font-bold text-[#0D0D0D] text-sm">₹{item.price * item.quantity}</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Footer Subtotal & Checkout Trigger */}
        {cart.length > 0 && (
          <div className="border-t border-[#0D0D0D]/10 pt-4 space-y-4 font-mono text-xs">
            <div className="space-y-1">
              <div className="flex justify-between text-gray-500 text-xs">
                <span>Subtotal</span>
                <span>₹{subtotal}</span>
              </div>
              <div className="flex justify-between text-gray-500 text-xs">
                <span>Pan-India Shipping</span>
                <span className="text-emerald-600 font-bold">FREE</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-[#0D0D0D] pt-2 border-t border-gray-200">
                <span>Total Amount</span>
                <span className="font-editorial text-xl font-black text-[#0D0D0D]">₹{subtotal}</span>
              </div>
            </div>

            <button
              onClick={() => setActiveModal('checkout')}
              className="w-full py-4 rounded-full bg-[#0D0D0D] hover:bg-[#C8A97E] hover:text-black text-white font-mono font-bold text-xs uppercase tracking-widest transition shadow-xl flex items-center justify-center space-x-2"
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
