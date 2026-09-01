import React, { useState } from 'react';
import { usePujaConnect } from '../../context/PujaConnectContext';
import { Car, ShieldAlert, Save, CheckCircle2, Phone, MapPin, AlertCircle } from 'lucide-react';

export const ParkingEmergencyManager = () => {
  const { selectedCommittee, updatePujaProfile } = usePujaConnect();
  const [saved, setSaved] = useState(false);

  const [parkingForm, setParkingForm] = useState({
    available: selectedCommittee.parkingInfo.available,
    location: selectedCommittee.parkingInfo.location,
    mapsLink: selectedCommittee.parkingInfo.mapsLink,
    instructions: selectedCommittee.parkingInfo.instructions
  });

  const [emergencyForm, setEmergencyForm] = useState({
    helpDesk: selectedCommittee.emergencyContacts.helpDesk,
    president: selectedCommittee.emergencyContacts.president,
    secretary: selectedCommittee.emergencyContacts.secretary,
    volunteerLeader: selectedCommittee.emergencyContacts.volunteerLeader,
    policeContact: selectedCommittee.emergencyContacts.policeContact,
    ambulanceContact: selectedCommittee.emergencyContacts.ambulanceContact,
    fireContact: selectedCommittee.emergencyContacts.fireContact
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    updatePujaProfile({
      parkingInfo: parkingForm,
      emergencyContacts: emergencyForm
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-[1600px] mx-auto p-4 sm:p-6 space-y-6 font-sans">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-4 gap-4">
        <div>
          <span className="text-xs font-bold text-rose-600 uppercase tracking-wider block font-heading">SAFETY & LOGISTICS</span>
          <h1 className="font-heading text-3xl font-extrabold text-slate-900">
            Parking & Verified Emergency Contacts
          </h1>
          <p className="text-xs text-slate-500 mt-1">Configure verified parking rules & official emergency helplines (zero bot hallucinations!)</p>
        </div>

        {saved && (
          <div className="px-4 py-2 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center space-x-1.5 animate-bounce">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Parking & Emergency Contacts Updated!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-xs font-sans">
        
        {/* Left 6 Cols: Parking Manager */}
        <div className="lg:col-span-6 saas-card p-6 sm:p-8 rounded-3xl space-y-6 border border-slate-200">
          <div className="flex items-center space-x-2 text-indigo-600 border-b border-slate-100 pb-3">
            <Car className="w-5 h-5" />
            <h3 className="font-heading font-extrabold text-xl text-slate-900">🚗 Parking Information</h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-slate-700 font-bold block mb-1">Is Parking Available Near Pandal?</label>
              <select
                value={parkingForm.available ? 'yes' : 'no'}
                onChange={(e) => setParkingForm({ ...parkingForm, available: e.target.value === 'yes' })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 font-bold text-slate-900"
              >
                <option value="yes">Yes — Dedicated Parking Field Available</option>
                <option value="no">No — Limited Street Parking</option>
              </select>
            </div>

            <div>
              <label className="text-slate-700 font-bold block mb-1">Parking Ground Location *</label>
              <input
                type="text"
                required
                value={parkingForm.location}
                onChange={(e) => setParkingForm({ ...parkingForm, location: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 font-bold"
              />
            </div>

            <div>
              <label className="text-slate-700 font-bold block mb-1">Parking Google Maps Link</label>
              <input
                type="text"
                value={parkingForm.mapsLink}
                onChange={(e) => setParkingForm({ ...parkingForm, mapsLink: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 font-mono text-[11px]"
              />
            </div>

            <div>
              <label className="text-slate-700 font-bold block mb-1">Special Parking & Traffic Instructions</label>
              <textarea
                rows={3}
                value={parkingForm.instructions}
                onChange={(e) => setParkingForm({ ...parkingForm, instructions: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900"
              />
            </div>
          </div>
        </div>

        {/* Right 6 Cols: Emergency Contacts Manager */}
        <div className="lg:col-span-6 saas-card p-6 sm:p-8 rounded-3xl space-y-6 border border-slate-200">
          <div className="flex items-center space-x-2 text-rose-600 border-b border-slate-100 pb-3">
            <ShieldAlert className="w-5 h-5" />
            <h3 className="font-heading font-extrabold text-xl text-slate-900">🚨 Official Emergency Contacts</h3>
          </div>

          <div className="space-y-3">
            <div>
              <label className="text-slate-700 font-bold block mb-1">Puja Help Desk Phone *</label>
              <input
                type="text"
                required
                value={emergencyForm.helpDesk}
                onChange={(e) => setEmergencyForm({ ...emergencyForm, helpDesk: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold text-slate-900"
              />
            </div>

            <div>
              <label className="text-slate-700 font-bold block mb-1">Secretary Contact</label>
              <input
                type="text"
                value={emergencyForm.secretary}
                onChange={(e) => setEmergencyForm({ ...emergencyForm, secretary: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5"
              />
            </div>

            <div>
              <label className="text-slate-700 font-bold block mb-1">Police Station Helplines *</label>
              <input
                type="text"
                required
                value={emergencyForm.policeContact}
                onChange={(e) => setEmergencyForm({ ...emergencyForm, policeContact: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold text-indigo-700"
              />
            </div>

            <div>
              <label className="text-slate-700 font-bold block mb-1">Ambulance Service Helplines *</label>
              <input
                type="text"
                required
                value={emergencyForm.ambulanceContact}
                onChange={(e) => setEmergencyForm({ ...emergencyForm, ambulanceContact: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold text-rose-600"
              />
            </div>

            <div>
              <label className="text-slate-700 font-bold block mb-1">Fire Service Helplines *</label>
              <input
                type="text"
                required
                value={emergencyForm.fireContact}
                onChange={(e) => setEmergencyForm({ ...emergencyForm, fireContact: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold text-amber-700"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100">
            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs uppercase tracking-wider transition shadow-xl flex items-center justify-center space-x-2"
            >
              <Save className="w-4 h-4 text-amber-300" />
              <span>SAVE PARKING & EMERGENCY CONTACTS</span>
            </button>
          </div>

        </div>

      </form>

    </div>
  );
};
