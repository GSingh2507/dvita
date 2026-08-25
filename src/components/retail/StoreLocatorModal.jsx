import React, { useState } from 'react';
import { useDvita } from '../../context/DvitaContext';
import { MapPin, X, Phone, CheckCircle2 } from 'lucide-react';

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
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 font-sans">
      <div className="bg-[#F0F7FF] border border-[#0284C7]/20 rounded-3xl max-w-4xl w-full p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto text-[#0F172A]">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#0284C7]/15 pb-4">
          <div className="flex items-center space-x-2">
            <MapPin className="w-5 h-5 text-[#0284C7]" />
            <h3 className="text-2xl font-bold text-[#0F172A]">
              FIND A DVITA BOUTIQUE & BOOK EYE TEST
            </h3>
          </div>
          <button onClick={() => setActiveModal(null)} className="p-1 hover:text-[#0284C7]">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Store List */}
          <div className="lg:col-span-5 space-y-3 text-xs">
            <span className="text-[#0284C7] uppercase font-bold text-[10px] tracking-wider block">
              Flagship Stores Near You
            </span>

            <div className="space-y-3 max-h-[400px] overflow-y-auto pr-1">
              {stores.map(s => (
                <div
                  key={s.id}
                  onClick={() => { setSelectedStore(s); setSelectedSlot(s.availableSlots[0]); }}
                  className={`p-4 rounded-2xl border cursor-pointer transition ${
                    selectedStore.id === s.id ? 'bg-[#0284C7] text-white border-[#0284C7] shadow-lg' : 'bg-white text-[#0F172A] border-gray-200 hover:border-[#0284C7]'
                  }`}
                >
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-bold text-sm">{s.name.split('—')[1]}</span>
                    <span className={`text-[10px] ${selectedStore.id === s.id ? 'text-blue-100' : 'text-[#0284C7]'}`}>{s.distance}</span>
                  </div>
                  <p className={`text-[11px] line-clamp-2 ${selectedStore.id === s.id ? 'text-blue-50' : 'text-gray-500'}`}>{s.address}</p>
                  <div className={`text-[10px] mt-2 font-bold flex items-center ${selectedStore.id === s.id ? 'text-white' : 'text-emerald-600'}`}>
                    <CheckCircle2 className="w-3 h-3 mr-1" />
                    Optometrist Eye Test Available Today
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Store Details & Appointment Booking Box */}
          <div className="lg:col-span-7 bg-white p-6 rounded-3xl border border-[#0284C7]/20 space-y-6 text-xs shadow-sm">
            <div>
              <span className="text-[10px] text-[#0284C7] uppercase font-bold tracking-wider block">SELECTED BOUTIQUE</span>
              <h4 className="text-xl font-bold text-[#0F172A]">{selectedStore.name}</h4>
              <p className="text-xs text-gray-500 mt-1">{selectedStore.address}</p>
              <div className="text-xs font-bold text-[#0F172A] mt-2 flex items-center">
                <Phone className="w-3.5 h-3.5 text-[#0284C7] mr-1.5" />
                {selectedStore.phone}
              </div>
            </div>

            {/* Services Available */}
            <div className="space-y-2 pt-3 border-t border-gray-100">
              <span className="text-gray-400 block text-[10px] font-bold uppercase">Boutique Optical Services:</span>
              <div className="flex flex-wrap gap-1.5 text-[10px]">
                {selectedStore.services.map((srv, i) => (
                  <span key={i} className="px-2.5 py-1 rounded bg-[#E0F2FE] text-[#0369A1] border border-blue-100">
                    ✓ {srv}
                  </span>
                ))}
              </div>
            </div>

            {/* Appointment Time Slot Booking */}
            <div className="space-y-3 pt-3 border-t border-gray-100">
              <span className="text-[#0284C7] uppercase font-bold text-[10px] tracking-wider block">
                Book Free Optometrist Eye Test Slot
              </span>

              <div className="grid grid-cols-2 gap-2">
                {selectedStore.availableSlots.map(slot => (
                  <button
                    key={slot}
                    onClick={() => setSelectedSlot(slot)}
                    className={`py-2 rounded-xl border text-center font-bold text-xs transition ${
                      selectedSlot === slot ? 'bg-[#0284C7] text-white border-[#0284C7]' : 'bg-[#F0F7FF] text-[#0F172A] border-gray-200'
                    }`}
                  >
                    {slot} (Today)
                  </button>
                ))}
              </div>

              <button
                onClick={handleBookAppointment}
                className="w-full py-3.5 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white font-bold text-xs uppercase tracking-wider transition shadow-xl mt-2"
              >
                CONFIRM APPOINTMENT FOR {selectedSlot}
              </button>

              {bookingSuccess && (
                <div className="p-3 bg-emerald-50 text-emerald-700 rounded-xl border border-emerald-200 text-center font-bold text-xs">
                  ✓ Eye Test Appointment Confirmed! SMS confirmation sent.
                </div>
              )}
            </div>

            <p className="text-[10px] text-gray-400">
              * Store optometrist eye tests are clinical vision assessments and do not replace medical ophthalmology procedures.
            </p>

          </div>

        </div>
      </div>
    </div>
  );
};
