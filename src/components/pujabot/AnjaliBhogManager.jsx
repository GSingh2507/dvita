import React, { useState } from 'react';
import { usePujaConnect } from '../../context/PujaConnectContext';
import { Heart, Utensils, Save, CheckCircle2, MessageSquare } from 'lucide-react';

export const AnjaliBhogManager = () => {
  const { selectedCommittee, updatePujaProfile } = usePujaConnect();
  const [saved, setSaved] = useState(false);

  const [anjaliForm, setAnjaliForm] = useState({
    date: selectedCommittee.anjaliInfo.date,
    time: selectedCommittee.anjaliInfo.time,
    instructions: selectedCommittee.anjaliInfo.instructions
  });

  const [bhogForm, setBhogForm] = useState({
    date: selectedCommittee.bhogInfo.date,
    startTime: selectedCommittee.bhogInfo.startTime,
    endTime: selectedCommittee.bhogInfo.endTime,
    location: selectedCommittee.bhogInfo.location,
    registrationRequired: selectedCommittee.bhogInfo.registrationRequired,
    instructions: selectedCommittee.bhogInfo.instructions
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    updatePujaProfile({
      anjaliInfo: anjaliForm,
      bhogInfo: bhogForm
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-[1600px] mx-auto p-4 sm:p-6 space-y-6 font-sans">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-4 gap-4">
        <div>
          <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider block font-heading">DEVOTEE RITUAL SERVICES</span>
          <h1 className="font-heading text-3xl font-extrabold text-slate-900">
            Anjali & Bhog Schedule Manager
          </h1>
          <p className="text-xs text-slate-500 mt-1">Configure verified Anjali & Bhog instructions for {selectedCommittee.name}</p>
        </div>

        {saved && (
          <div className="px-4 py-2 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center space-x-1.5 animate-bounce">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Anjali & Bhog Info Saved & Bot Updated!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-xs font-sans">
        
        {/* Left 6 Cols: Anjali Info */}
        <div className="lg:col-span-6 saas-card p-6 sm:p-8 rounded-3xl space-y-6 border border-slate-200">
          <div className="flex items-center space-x-2 text-rose-600 border-b border-slate-100 pb-3">
            <Heart className="w-5 h-5 fill-rose-600" />
            <h3 className="font-heading font-extrabold text-xl text-slate-900">🙏 Anjali Information</h3>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-slate-700 font-bold block mb-1">Anjali Date *</label>
              <input
                type="text"
                required
                value={anjaliForm.date}
                onChange={(e) => setAnjaliForm({ ...anjaliForm, date: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 font-bold"
              />
            </div>

            <div>
              <label className="text-slate-700 font-bold block mb-1">Anjali Timing *</label>
              <input
                type="text"
                required
                value={anjaliForm.time}
                onChange={(e) => setAnjaliForm({ ...anjaliForm, time: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-rose-600 font-extrabold text-sm"
              />
            </div>

            <div>
              <label className="text-slate-700 font-bold block mb-1">Special Devotee Instructions</label>
              <textarea
                rows={3}
                value={anjaliForm.instructions}
                onChange={(e) => setAnjaliForm({ ...anjaliForm, instructions: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900"
              />
            </div>
          </div>

          {/* Bot Response Test Preview */}
          <div className="p-4 bg-rose-50/60 rounded-2xl border border-rose-200 space-y-1">
            <span className="text-[10px] font-bold text-rose-700 uppercase block">💬 Bot Sample Answer to "আজ অঞ্জলি কখন?":</span>
            <p className="text-xs text-slate-800 font-medium">"🙏 Maha Ashtami Anjali is scheduled for <strong>{anjaliForm.time}</strong>. {anjaliForm.instructions}"</p>
          </div>
        </div>

        {/* Right 6 Cols: Bhog Info */}
        <div className="lg:col-span-6 saas-card p-6 sm:p-8 rounded-3xl space-y-6 border border-slate-200">
          <div className="flex items-center space-x-2 text-emerald-600 border-b border-slate-100 pb-3">
            <Utensils className="w-5 h-5" />
            <h3 className="font-heading font-extrabold text-xl text-slate-900">🍱 Bhog Information</h3>
          </div>

          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-slate-700 font-bold block mb-1">Bhog Dates *</label>
                <input
                  type="text"
                  required
                  value={bhogForm.date}
                  onChange={(e) => setBhogForm({ ...bhogForm, date: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold"
                />
              </div>

              <div>
                <label className="text-slate-700 font-bold block mb-1">Registration / Coupon Required?</label>
                <select
                  value={bhogForm.registrationRequired ? 'yes' : 'no'}
                  onChange={(e) => setBhogForm({ ...bhogForm, registrationRequired: e.target.value === 'yes' })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold text-slate-900"
                >
                  <option value="yes">Yes (Coupon Required)</option>
                  <option value="no">No (Open for All)</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="text-slate-700 font-bold block mb-1">Start Time *</label>
                <input
                  type="text"
                  required
                  value={bhogForm.startTime}
                  onChange={(e) => setBhogForm({ ...bhogForm, startTime: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold text-emerald-600"
                />
              </div>

              <div>
                <label className="text-slate-700 font-bold block mb-1">End Time *</label>
                <input
                  type="text"
                  required
                  value={bhogForm.endTime}
                  onChange={(e) => setBhogForm({ ...bhogForm, endTime: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold text-emerald-600"
                />
              </div>
            </div>

            <div>
              <label className="text-slate-700 font-bold block mb-1">Dining Location / Gate</label>
              <input
                type="text"
                value={bhogForm.location}
                onChange={(e) => setBhogForm({ ...bhogForm, location: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900"
              />
            </div>

            <div>
              <label className="text-slate-700 font-bold block mb-1">Menu & Coupon Instructions</label>
              <textarea
                rows={2}
                value={bhogForm.instructions}
                onChange={(e) => setBhogForm({ ...bhogForm, instructions: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end">
            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider transition shadow-xl flex items-center justify-center space-x-2"
            >
              <Save className="w-4 h-4" />
              <span>SAVE ANJALI & BHOG SCHEDULE</span>
            </button>
          </div>

        </div>

      </form>

    </div>
  );
};
