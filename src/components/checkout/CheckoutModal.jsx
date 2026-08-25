import React, { useState } from 'react';
import { useDvita } from '../../context/DvitaContext';
import { X, CheckCircle2, ShieldCheck, CreditCard, Lock, Truck } from 'lucide-react';

export const CheckoutModal = () => {
  const { activeModal, setActiveModal, cart, createOrder, userPrescription } = useDvita();
  const [step, setStep] = useState(1); // 1: Address, 2: Prescription, 3: Payment

  const [address, setAddress] = useState({
    name: "Aarav Sharma",
    phone: "+91 98201 44890",
    street: "Flat 402, Royale Palms, Bandra West",
    city: "Mumbai",
    pincode: "400050"
  });

  const [paymentMethod, setPaymentMethod] = useState('UPI');

  if (activeModal !== 'checkout') return null;

  const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    createOrder(cart, totalAmount);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 text-[#0D0D0D]">
      <div className="bg-[#FBF9F5] border border-[#0D0D0D]/10 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#0D0D0D]/10 pb-4">
          <div className="flex items-center space-x-2">
            <Lock className="w-5 h-5 text-[#C8A97E]" />
            <h3 className="font-editorial text-xl font-bold">SECURE DVITA CHECKOUT</h3>
          </div>
          <button onClick={() => setActiveModal(null)} className="p-1 hover:text-[#C8A97E]">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Step Progress Bar */}
        <div className="flex items-center justify-between font-mono text-[10px] font-bold border-b border-[#0D0D0D]/10 pb-3 uppercase tracking-widest">
          <span className={step >= 1 ? 'text-[#0D0D0D]' : 'text-gray-400'}>1. Delivery Address</span>
          <span className="text-gray-300">•</span>
          <span className={step >= 2 ? 'text-[#0D0D0D]' : 'text-gray-400'}>2. Optical Prescription</span>
          <span className="text-gray-300">•</span>
          <span className={step >= 3 ? 'text-[#0D0D0D]' : 'text-gray-400'}>3. Payment</span>
        </div>

        {/* STEP 1: SHIPPING ADDRESS */}
        {step === 1 && (
          <div className="space-y-4 font-mono text-xs">
            <div className="space-y-3">
              <div>
                <label className="text-gray-500 block mb-1">Full Name</label>
                <input
                  type="text"
                  value={address.name}
                  onChange={(e) => setAddress({ ...address, name: e.target.value })}
                  className="w-full bg-white border border-[#0D0D0D]/10 rounded-xl p-3 text-[#0D0D0D]"
                />
              </div>

              <div>
                <label className="text-gray-500 block mb-1">Street Address</label>
                <input
                  type="text"
                  value={address.street}
                  onChange={(e) => setAddress({ ...address, street: e.target.value })}
                  className="w-full bg-white border border-[#0D0D0D]/10 rounded-xl p-3 text-[#0D0D0D]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-gray-500 block mb-1">City</label>
                  <input
                    type="text"
                    value={address.city}
                    onChange={(e) => setAddress({ ...address, city: e.target.value })}
                    className="w-full bg-white border border-[#0D0D0D]/10 rounded-xl p-3 text-[#0D0D0D]"
                  />
                </div>
                <div>
                  <label className="text-gray-500 block mb-1">Pincode</label>
                  <input
                    type="text"
                    value={address.pincode}
                    onChange={(e) => setAddress({ ...address, pincode: e.target.value })}
                    className="w-full bg-white border border-[#0D0D0D]/10 rounded-xl p-3 text-[#0D0D0D]"
                  />
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-4">
              <button
                onClick={() => setStep(2)}
                className="px-8 py-3.5 rounded-full bg-[#0D0D0D] text-white font-mono font-bold text-xs uppercase tracking-widest hover:bg-[#C8A97E] hover:text-black transition shadow-xl"
              >
                PROCEED TO PRESCRIPTION
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: PRESCRIPTION CONFIRMATION */}
        {step === 2 && (
          <div className="space-y-4 font-mono text-xs">
            <div className="p-4 bg-white rounded-2xl border border-[#0D0D0D]/10 space-y-2">
              <span className="text-[10px] text-[#C8A97E] uppercase font-bold tracking-widest block">
                SAVED PRESCRIPTION LOCKED FROM VAULT
              </span>
              <div className="text-sm font-bold text-[#0D0D0D]">{userPrescription.patientName}</div>
              <div className="text-[11px] text-gray-500">
                Prescribed by {userPrescription.doctorName} (Expires {userPrescription.expiryDate})
              </div>
              <div className="grid grid-cols-2 gap-2 text-[10px] bg-[#F4F0EA] p-3 rounded-xl pt-2">
                <div>Right Eye: SPH {userPrescription.sphRight} | CYL {userPrescription.cylRight} | AXIS {userPrescription.axisRight}</div>
                <div>Left Eye: SPH {userPrescription.sphLeft} | CYL {userPrescription.cylLeft} | AXIS {userPrescription.axisLeft}</div>
                <div className="col-span-2 pt-1 font-bold text-[#0D0D0D]">Pupillary Distance (PD): {userPrescription.pd}</div>
              </div>
            </div>

            <div className="flex justify-between pt-4">
              <button onClick={() => setStep(1)} className="text-gray-500 hover:text-black">Back</button>
              <button
                onClick={() => setStep(3)}
                className="px-8 py-3.5 rounded-full bg-[#0D0D0D] text-white font-mono font-bold text-xs uppercase tracking-widest hover:bg-[#C8A97E] hover:text-black transition shadow-xl"
              >
                PROCEED TO PAYMENT
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: PAYMENT METHOD */}
        {step === 3 && (
          <form onSubmit={handlePlaceOrder} className="space-y-4 font-mono text-xs">
            <div className="space-y-2">
              <span className="text-gray-500 block text-[10px] font-bold uppercase">Select Payment Method:</span>
              {['UPI (Google Pay / PhonePe / Paytm)', 'Credit / Debit Card', 'Net Banking', 'Cash on Delivery'].map(pm => (
                <label
                  key={pm}
                  className={`p-3.5 rounded-xl border flex items-center justify-between cursor-pointer transition ${
                    paymentMethod === pm ? 'bg-[#0D0D0D] text-white border-[#0D0D0D]' : 'bg-white text-[#0D0D0D] border-gray-200'
                  }`}
                >
                  <span className="font-bold text-xs">{pm}</span>
                  <input
                    type="radio"
                    name="pm"
                    checked={paymentMethod === pm}
                    onChange={() => setPaymentMethod(pm)}
                    className="accent-[#C8A97E]"
                  />
                </label>
              ))}
            </div>

            <div className="pt-4 border-t border-[#0D0D0D]/10 flex items-center justify-between">
              <div>
                <span className="text-[10px] text-gray-500 block">TOTAL PAYABLE</span>
                <span className="font-editorial text-2xl font-black text-[#0D0D0D]">₹{totalAmount}</span>
              </div>
              <button
                type="submit"
                className="px-8 py-4 rounded-full bg-[#C8A97E] text-black font-mono font-bold text-xs uppercase tracking-widest hover:bg-[#B89768] transition shadow-2xl"
              >
                CONFIRM ORDER & PAY ₹{totalAmount}
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
};
