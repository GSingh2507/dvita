import React, { useState } from 'react';
import { useDvita } from '../../context/DvitaContext';
import { MapPin, X, Calendar, Clock, Phone, CheckCircle2, ShieldCheck } from 'lucide-react';

export const StoreLocatorModal = () => {
  const { activeModal, setActiveModal, stores } = useDvita();
  const [selectedStore, setSelectedStore] = useState(stores[0]);
  const [bookingSuccess, setBookingSuccess] = useState(false);
  const [selectedSlot, setSelectedSlot] = useState(selectedStore.availableSlots[0]);

  if (activeModal !== 'storeLocator') return null;

  const handleBookAppointment = () => {
    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
      setActiveModal(null);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-[#FBF9F5] border border-[#0D0D0D]/10 rounded-3xl max-w-4xl w-full p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto text-[#0D0D0D]">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#0D0D0D]/10 pb-4">
          <div className="flex items-center space-x-2">
            <MapPin className="w-5 h-5 text-[#C8A97E]" />
            <h3 className="font-editorial text-2xl font-bold text-[#0D0D0D]">
              FIND A DVITA BOUTIQUE & BOOK EYE TEST
            </h3>
          </div>
          <button onClick={() => setActiveModal(null)} className="p-1 hover:text-[#C8A97E]">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Store List */}
          <div className="lg:col-span-5 space-y-3 font-mono text-xs">
            <span className="text-[#C8A97E] uppercase font-bold text-[10px] tracking-widest block">
              Flagship Stores Near You
            </span>

            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1">
              {stores.map(s => (
                <div
                  key={s.id}
                  onClick={() => { setSelectedStore(s); setSelectedSlot(s.availableSlots[0]); }}
                  className={`p-4 rounded-2xl border cursor-pointer transition ${
                    selectedStore.id === s.id ? 'bg-[#0D0D0D] text-white border-[#0D0D0D] shadow-lg' : 'bg-white text-[#0D0D0D] border-[#0D0D0D]/10 hover:border-[#C8A97E]'
                  }`}
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-sm font-editorial">{s.name.split('—')[1]}</span>
                    <span className="text-[10px] text-[#C8A97E] font-mono">{s.distance}</span>
                  </div>
                  <p className="text-[11px] text-gray-400 font-sans line-clamp-2">{s.address}</p>
                  <div className="text-[10px] text-emerald-400 mt-2 font-bold flex items-center">
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    Optometrist Eye Test Available Today
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Store Details & Appointment Booking Box */}
          <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-[#0D0D0D]/10 space-y-6 font-mono text-xs shadow-sm">
            <div>
              <span className="text-[10px] text-[#C8A97E] uppercase font-bold tracking-widest block">SELECTED BOUTIQUE</span>
              <h4 className="font-editorial text-xl font-bold text-[#0D0D0D]">{selectedStore.name}</h4>
              <p className="text-xs text-gray-500 font-sans mt-1">{selectedStore.address}</p>
              <div className="text-xs font-bold text-[#0D0D0D] mt-2 flex items-center">
                <Phone className="w-3.5 h-3.5 text-[#C8A97E] mr-1.5" />
                {selectedStore.phone}
              </div>
            </div>

            {/* Services Available */}
            <div className="space-y-2 pt-3 border-t border-gray-100">
              <span className="text-gray-400 block text-[10px] font-bold uppercase">Boutique Optical Services:</span>
              <div className="flex flex-wrap gap-1.5 text-[10px]">
                {selectedStore.services.map((srv, i) => (
                  <span key={i} className="px-2.5 py-1 rounded bg-[#F4F0EA] text-[#0D0D0D] border border-gray-200">
                    ✓ {srv}
                  </span>
                ))}
              </div>
            </div>

            {/* Appointment Time Slot Booking */}
            <div className="space-y-3 pt-3 border-t border-gray-100">
              <span className="text-[#C8A97E] uppercase font-bold text-[10px] tracking-widest block">
                Book Free Optometrist Eye Test Slot
              </span>

              <div className="grid grid-cols-2 gap-2">
                {selectedStore.availableSlots.map(slot => (
                  <button
                    key={slot}
                    onClick={() => setSelectedSlot(slot)}
                    className={`py-2 rounded-xl border text-center font-bold text-xs transition ${
                      selectedSlot === slot ? 'bg-[#C8A97E] text-black border-[#C8A97E]' : 'bg-[#FBF9F5] text-[#0D0D0D] border-gray-200'
                    }`}
                  >
                    {slot} (Today)
                  </button>
                ))}
              </div>

              <button
                onClick={handleBookAppointment}
                className="w-full py-3.5 rounded-full bg-[#0D0D0D] hover:bg-[#C8A97E] hover:text-black text-white font-mono font-bold text-xs uppercase tracking-widest transition shadow-xl mt-2"
              >
                CONFIRM APPOINTMENT FOR {selectedSlot}
              </button>

              {bookingSuccess && (
                <div className="p-3 bg-emerald-950 text-emerald-400 rounded-xl border border-emerald-800 text-center font-bold text-xs">
                  ✓ Eye Test Appointment Confirmed! SMS confirmation sent.
                </div>
              )}
            </div>

            <p className="text-[10px] text-gray-400 font-sans">
              * Store optometrist eye tests are clinical vision assessments and do not replace medical ophthalmology procedures.
            </p>

          </div>

        </div>
      </div>
    </div>
  );
};
