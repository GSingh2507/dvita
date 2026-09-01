import React, { useState } from 'react';
import { usePujaConnect } from '../../context/PujaConnectContext';
import { ShieldCheck, Building2, MessageSquare, QrCode, DollarSign, Plus, Eye, CheckCircle2, Edit3 } from 'lucide-react';

export const SuperAdminBotView = () => {
  const { committees, packages, setSelectedCommitteeId, setActiveTab } = usePujaConnect();
  const [pkgPrices, setPkgPrices] = useState({
    basic: 5999,
    smart: 9999,
    premium: 14999
  });
  const [saved, setSaved] = useState(false);

  const handleSavePrices = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleInspectCommittee = (id) => {
    setSelectedCommitteeId(id);
    setActiveTab('dashboard');
  };

  return (
    <div className="max-w-[1600px] mx-auto p-4 sm:p-6 space-y-8 font-sans">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-4 gap-4">
        <div>
          <span className="text-xs font-bold text-rose-600 uppercase tracking-wider block font-heading">GROWGLOBAL INTERNAL HQ</span>
          <h1 className="font-heading text-3xl font-extrabold text-slate-900">
            Super Admin Platform Control
          </h1>
          <p className="text-xs text-slate-500 mt-1">Manage all Durgapur Puja Committees, chatbots, unanswered questions & package pricing</p>
        </div>

        {saved && (
          <div className="px-4 py-2 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center space-x-1.5 animate-bounce">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>Package Pricing Updated!</span>
          </div>
        )}
      </div>

      {/* KPI Ribbon */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-sans">
        <div className="saas-card p-4 rounded-2xl border-l-4 border-l-indigo-600">
          <span className="text-slate-400 font-bold uppercase text-[10px] block">TOTAL COMMITTEES</span>
          <strong className="font-heading text-2xl font-extrabold text-slate-900">{committees.length} Onboarded</strong>
        </div>
        <div className="saas-card p-4 rounded-2xl border-l-4 border-l-emerald-600">
          <span className="text-slate-400 font-bold uppercase text-[10px] block">TOTAL CONVERSATIONS</span>
          <strong className="font-heading text-2xl font-extrabold text-emerald-600">2,968</strong>
        </div>
        <div className="saas-card p-4 rounded-2xl border-l-4 border-l-rose-600">
          <span className="text-slate-400 font-bold uppercase text-[10px] block">TOTAL QR SCANS</span>
          <strong className="font-heading text-2xl font-extrabold text-rose-600">3,570</strong>
        </div>
        <div className="saas-card p-4 rounded-2xl border-l-4 border-l-amber-600">
          <span className="text-slate-400 font-bold uppercase text-[10px] block">SUBSCRIPTION REVENUE</span>
          <strong className="font-heading text-2xl font-extrabold text-amber-600">₹30,997</strong>
        </div>
      </div>

      {/* Committee Directory Table */}
      <div className="saas-card rounded-3xl overflow-hidden shadow-lg border border-slate-200">
        <div className="p-4 bg-slate-900 text-white font-heading font-extrabold text-sm uppercase tracking-wider flex justify-between items-center">
          <span>Durgapur Puja Committees & Chatbot Status</span>
          <button
            onClick={() => setActiveTab('super_admin_committees')}
            className="px-3 py-1 rounded-full bg-indigo-600 text-white text-xs font-bold uppercase"
          >
            + Add Committee
          </button>
        </div>

        <table className="w-full text-left text-xs font-sans">
          <thead className="bg-slate-100 text-slate-700 font-bold uppercase text-[10px] tracking-wider border-b border-slate-200">
            <tr>
              <th className="p-4">Committee Name & Area</th>
              <th className="p-4">Package</th>
              <th className="p-4">Status</th>
              <th className="p-4">Conversations</th>
              <th className="p-4">QR Scans</th>
              <th className="p-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {committees.map(c => (
              <tr key={c.id} className="hover:bg-slate-50">
                <td className="p-4">
                  <div className="font-bold text-slate-900 text-sm">{c.name}</div>
                  <span className="text-[10px] text-slate-500">{c.area}, Durgapur</span>
                </td>
                <td className="p-4">
                  <span className="px-2.5 py-1 rounded-full bg-indigo-100 text-indigo-800 font-bold text-[10px]">
                    {c.package} (₹{c.packagePrice.toLocaleString()})
                  </span>
                </td>
                <td className="p-4">
                  <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                    🟢 {c.status}
                  </span>
                </td>
                <td className="p-4 font-bold text-indigo-600">{c.totalConversations.toLocaleString()}</td>
                <td className="p-4 font-bold text-slate-700">{c.qrScans.toLocaleString()}</td>
                <td className="p-4 text-right">
                  <button
                    onClick={() => handleInspectCommittee(c.id)}
                    className="px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 font-bold text-xs inline-flex items-center space-x-1"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Inspect Portal</span>
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Package Pricing Controls */}
      <form onSubmit={handleSavePrices} className="saas-card p-6 sm:p-8 rounded-3xl space-y-6 border border-slate-200 font-sans text-xs">
        <div className="flex items-center space-x-2 text-indigo-600 border-b border-slate-100 pb-3">
          <DollarSign className="w-5 h-5" />
          <h3 className="font-heading font-extrabold text-xl text-slate-900">Editable Subscription Package Prices</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
            <span className="font-bold text-slate-700 text-xs block">BASIC PACKAGE (₹ / Puja Season)</span>
            <input
              type="number"
              value={pkgPrices.basic}
              onChange={(e) => setPkgPrices({ ...pkgPrices, basic: Number(e.target.value) })}
              className="w-full bg-white border border-slate-200 rounded-xl p-3 font-extrabold text-slate-900 text-sm"
            />
          </div>

          <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-200 space-y-2">
            <span className="font-bold text-indigo-900 text-xs block">SMART PACKAGE (₹ / Puja Season)</span>
            <input
              type="number"
              value={pkgPrices.smart}
              onChange={(e) => setPkgPrices({ ...pkgPrices, smart: Number(e.target.value) })}
              className="w-full bg-white border border-slate-200 rounded-xl p-3 font-extrabold text-indigo-600 text-sm"
            />
          </div>

          <div className="p-4 bg-rose-50 rounded-2xl border border-rose-200 space-y-2">
            <span className="font-bold text-rose-900 text-xs block">PREMIUM PACKAGE (₹ / Puja Season)</span>
            <input
              type="number"
              value={pkgPrices.premium}
              onChange={(e) => setPkgPrices({ ...pkgPrices, premium: Number(e.target.value) })}
              className="w-full bg-white border border-slate-200 rounded-xl p-3 font-extrabold text-rose-600 text-sm"
            />
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <button
            type="submit"
            className="px-8 py-3.5 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs uppercase tracking-wider transition shadow-xl"
          >
            Save Package Prices
          </button>
        </div>
      </form>

    </div>
  );
};
