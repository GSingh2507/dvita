import React, { useState } from 'react';
import { usePujaConnect } from '../../context/PujaConnectContext';
import { Settings, Save, CheckCircle2, DollarSign, MessageSquare, ShieldCheck, Building2 } from 'lucide-react';

export const SettingsView = () => {
  const [saved, setSaved] = useState(false);

  const [prices, setPrices] = useState({
    basic: 7500,
    smart: 15000,
    aiPro: 25000,
    localAd: 3000,
    pujaAd: 7500,
    festivalAd: 15000
  });

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="max-w-[1600px] mx-auto p-4 sm:p-6 space-y-6 font-sans">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-4 gap-4">
        <div>
          <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider block font-heading font-bold">PLATFORM CONFIGURATION</span>
          <h1 className="font-heading text-3xl font-extrabold text-slate-900">
            Admin Settings & Pricing Control
          </h1>
          <p className="text-xs text-slate-500 mt-1">Configure subscription packages, advertising pricing & API placeholders</p>
        </div>

        {saved && (
          <div className="px-4 py-2 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center space-x-1.5 animate-bounce">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Settings Saved Successfully!</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSave} className="grid grid-cols-1 lg:grid-cols-12 gap-8 font-sans text-xs">
        
        {/* Left 6 Cols: Package Pricing Control */}
        <div className="lg:col-span-6 saas-card p-6 rounded-3xl space-y-4">
          <div className="flex items-center space-x-2 text-indigo-600 border-b border-slate-100 pb-3">
            <DollarSign className="w-5 h-5" />
            <h3 className="font-heading font-extrabold text-lg text-slate-900">Committee Package Pricing</h3>
          </div>

          <div className="space-y-3">
            <div>
              <label className="text-slate-600 font-bold block mb-1">BASIC PACKAGE PRICE (₹)</label>
              <input
                type="number"
                value={prices.basic}
                onChange={(e) => setPrices({ ...prices, basic: Number(e.target.value) })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 font-extrabold text-slate-900 text-sm"
              />
            </div>

            <div>
              <label className="text-slate-600 font-bold block mb-1">SMART PACKAGE PRICE (₹)</label>
              <input
                type="number"
                value={prices.smart}
                onChange={(e) => setPrices({ ...prices, smart: Number(e.target.value) })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 font-extrabold text-indigo-600 text-sm"
              />
            </div>

            <div>
              <label className="text-slate-600 font-bold block mb-1">AI PRO PACKAGE PRICE (₹)</label>
              <input
                type="number"
                value={prices.aiPro}
                onChange={(e) => setPrices({ ...prices, aiPro: Number(e.target.value) })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 font-extrabold text-rose-600 text-sm"
              />
            </div>
          </div>
        </div>

        {/* Right 6 Cols: Business Ad Packages & API Config */}
        <div className="lg:col-span-6 saas-card p-6 rounded-3xl space-y-4">
          <div className="flex items-center space-x-2 text-amber-600 border-b border-slate-100 pb-3">
            <Building2 className="w-5 h-5" />
            <h3 className="font-heading font-extrabold text-lg text-slate-900">Business Advertising Packages</h3>
          </div>

          <div className="space-y-3">
            <div>
              <label className="text-slate-600 font-bold block mb-1">LOCAL PARTNER AD PRICE (₹)</label>
              <input
                type="number"
                value={prices.localAd}
                onChange={(e) => setPrices({ ...prices, localAd: Number(e.target.value) })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 font-bold text-slate-900 text-sm"
              />
            </div>

            <div>
              <label className="text-slate-600 font-bold block mb-1">PUJA PARTNER AD PRICE (₹)</label>
              <input
                type="number"
                value={prices.pujaAd}
                onChange={(e) => setPrices({ ...prices, pujaAd: Number(e.target.value) })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 font-bold text-indigo-600 text-sm"
              />
            </div>

            <div>
              <label className="text-slate-600 font-bold block mb-1">FESTIVAL PARTNER AD PRICE (₹)</label>
              <input
                type="number"
                value={prices.festivalAd}
                onChange={(e) => setPrices({ ...prices, festivalAd: Number(e.target.value) })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 font-bold text-rose-600 text-sm"
              />
            </div>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              className="w-full py-3.5 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs uppercase tracking-wider transition shadow-lg flex items-center justify-center space-x-2"
            >
              <Save className="w-4 h-4" />
              <span>SAVE CONFIGURATION</span>
            </button>
          </div>
        </div>

      </form>

    </div>
  );
};
