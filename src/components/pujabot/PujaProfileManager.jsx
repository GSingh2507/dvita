import React, { useState } from 'react';
import { usePujaConnect } from '../../context/PujaConnectContext';
import { Flame, Save, CheckCircle2, MapPin, Phone, MessageSquare, Globe } from 'lucide-react';

export const PujaProfileManager = () => {
  const { selectedCommittee, updatePujaProfile } = usePujaConnect();
  const [saved, setSaved] = useState(false);

  const [form, setForm] = useState({
    name: selectedCommittee.name,
    pujaType: selectedCommittee.pujaType,
    area: selectedCommittee.area,
    address: selectedCommittee.address,
    mapsLink: selectedCommittee.mapsLink,
    phone: selectedCommittee.phone,
    whatsappNumber: selectedCommittee.whatsappNumber,
    startDate: selectedCommittee.startDate,
    endDate: selectedCommittee.endDate,
    theme: selectedCommittee.theme,
    description: selectedCommittee.description,
    logo: selectedCommittee.logo,
    coverImage: selectedCommittee.coverImage
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    updatePujaProfile(form);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-[1600px] mx-auto p-4 sm:p-6 space-y-6 font-sans">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-4 gap-4">
        <div>
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider block font-heading">COMMITTEE IDENTITY</span>
          <h1 className="font-heading text-3xl font-extrabold text-slate-900">
            Puja Information & Profile Editor
          </h1>
          <p className="text-xs text-slate-500 mt-1">Manage verified details for {selectedCommittee.name} (synced to chatbot)</p>
        </div>

        {saved && (
          <div className="px-4 py-2 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center space-x-1.5 animate-bounce">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Puja Profile Updated & Bot Synced!</span>
          </div>
        )}
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="saas-card p-6 sm:p-8 rounded-3xl space-y-6 border border-slate-200 text-xs font-sans">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-slate-700 font-bold block mb-1">Puja Committee Name *</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 font-bold focus:outline-none focus:border-indigo-600"
            />
          </div>

          <div>
            <label className="text-slate-700 font-bold block mb-1">Puja Type *</label>
            <select
              value={form.pujaType}
              onChange={(e) => setForm({ ...form, pujaType: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 font-medium focus:outline-none"
            >
              <option value="Durga Puja">Durga Puja</option>
              <option value="Kali Puja">Kali Puja</option>
              <option value="Saraswati Puja">Saraswati Puja</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-slate-700 font-bold block mb-1">Durgapur Locality / Area *</label>
            <input
              type="text"
              required
              value={form.area}
              onChange={(e) => setForm({ ...form, area: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900"
            />
          </div>

          <div>
            <label className="text-slate-700 font-bold block mb-1">Full Pandal Address *</label>
            <input
              type="text"
              required
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-slate-700 font-bold block mb-1">Google Maps Location URL</label>
            <input
              type="text"
              value={form.mapsLink}
              onChange={(e) => setForm({ ...form, mapsLink: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 font-mono text-[11px]"
            />
          </div>

          <div>
            <label className="text-slate-700 font-bold block mb-1">Contact Phone Number *</label>
            <input
              type="text"
              required
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 font-bold"
            />
          </div>

          <div>
            <label className="text-slate-700 font-bold block mb-1">WhatsApp Official Number</label>
            <input
              type="text"
              value={form.whatsappNumber}
              onChange={(e) => setForm({ ...form, whatsappNumber: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 font-bold"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-slate-700 font-bold block mb-1">Puja Start Date</label>
            <input
              type="date"
              value={form.startDate}
              onChange={(e) => setForm({ ...form, startDate: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3"
            />
          </div>

          <div>
            <label className="text-slate-700 font-bold block mb-1">Puja End Date</label>
            <input
              type="date"
              value={form.endDate}
              onChange={(e) => setForm({ ...form, endDate: e.target.value })}
              className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3"
            />
          </div>
        </div>

        <div>
          <label className="text-slate-700 font-bold block mb-1">Puja Art Theme Concept</label>
          <input
            type="text"
            value={form.theme}
            onChange={(e) => setForm({ ...form, theme: e.target.value })}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 font-bold"
          />
        </div>

        <div>
          <label className="text-slate-700 font-bold block mb-1">Short Description / Welcome Note</label>
          <textarea
            rows={3}
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900"
          />
        </div>

        <div className="pt-4 border-t border-slate-100 flex justify-end">
          <button
            type="submit"
            className="px-8 py-3.5 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs uppercase tracking-wider transition shadow-xl flex items-center space-x-2"
          >
            <Save className="w-4 h-4 text-amber-300" />
            <span>SAVE PUJA PROFILE & SYNC BOT</span>
          </button>
        </div>

      </form>

    </div>
  );
};
