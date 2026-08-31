import React, { useState } from 'react';
import { usePujaConnect } from '../../context/PujaConnectContext';
import { SalesCrm } from './SalesCrm';
import { FileText, Download, Printer, Flame, Handshake, CheckCircle2, Sparkles, TrendingUp, Eye } from 'lucide-react';

export const ReportsGenerator = () => {
  const { selectedCommittee, businesses, activeRole } = usePujaConnect();
  const [reportType, setReportType] = useState('sponsor'); // 'sponsor' | 'puja' | 'sales'
  const [selectedBiz, setSelectedBiz] = useState(businesses[0] || {});

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-[1600px] mx-auto p-4 sm:p-6 space-y-6 font-sans">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-4 gap-4">
        <div>
          <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider block font-heading font-bold">MEASURABLE ROI REPORTING</span>
          <h1 className="font-heading text-3xl font-extrabold text-slate-900">
            Reports Generator
          </h1>
          <p className="text-xs text-slate-500 mt-1">Generate professional GrowGlobal branded digital ROI & performance reports</p>
        </div>

        <div className="flex items-center space-x-2">
          <div className="flex items-center bg-slate-100 p-1 rounded-full text-xs font-bold uppercase">
            <button
              onClick={() => setReportType('sponsor')}
              className={`px-4 py-2 rounded-full transition ${reportType === 'sponsor' ? 'bg-indigo-600 text-white shadow' : 'text-slate-600 hover:text-slate-900'}`}
            >
              Sponsor ROI Report
            </button>
            <button
              onClick={() => setReportType('puja')}
              className={`px-4 py-2 rounded-full transition ${reportType === 'puja' ? 'bg-indigo-600 text-white shadow' : 'text-slate-600 hover:text-slate-900'}`}
            >
              Digital Puja 2026 Report
            </button>
            {activeRole === 'super_admin' && (
              <button
                onClick={() => setReportType('sales')}
                className={`px-4 py-2 rounded-full transition ${reportType === 'sales' ? 'bg-indigo-600 text-white shadow' : 'text-slate-600 hover:text-slate-900'}`}
              >
                Sales Pipeline CRM
              </button>
            )}
          </div>

          <button
            onClick={handlePrint}
            className="px-5 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs uppercase tracking-wider transition shadow flex items-center space-x-1.5 shrink-0"
          >
            <Printer className="w-4 h-4" />
            <span>PRINT / GENERATE PDF</span>
          </button>
        </div>
      </div>

      {reportType === 'sales' ? (
        <SalesCrm />
      ) : reportType === 'sponsor' ? (
        /* SPONSOR ROI REPORT PREVIEW */
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-2xl space-y-6 max-w-4xl mx-auto font-sans text-slate-900">
          
          {/* Branded Header */}
          <div className="flex justify-between items-start border-b border-slate-200 pb-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#4F46E5] to-[#E11D48] flex items-center justify-center text-white font-black text-2xl shadow-md">
                <Flame className="w-7 h-7 fill-amber-300 text-amber-300" />
              </div>
              <div>
                <span className="font-heading font-black text-2xl text-slate-900 block leading-none">
                  GrowGlobal Strategies
                </span>
                <span className="text-xs font-bold text-indigo-600 tracking-wider uppercase mt-1 block">
                  Digital Sponsorship Performance Report 2026
                </span>
              </div>
            </div>

            <div className="text-right text-xs">
              <span className="font-bold text-slate-900 block text-sm">{selectedBiz.name}</span>
              <span className="text-slate-500">Date: {new Date().toISOString().substring(0, 10)}</span>
            </div>
          </div>

          {/* Investment Summary Ribbon */}
          <div className="p-5 bg-gradient-to-r from-slate-900 to-indigo-950 text-white rounded-2xl flex items-center justify-between">
            <div>
              <span className="text-[10px] text-indigo-300 font-bold uppercase tracking-wider block">SPONSORSHIP PARTNER</span>
              <strong className="font-heading text-xl font-extrabold">{selectedBiz.name}</strong>
              <div className="text-xs text-slate-300">Partnered with: {selectedCommittee.name}</div>
            </div>

            <div className="text-right">
              <span className="text-[10px] text-indigo-300 font-bold uppercase tracking-wider block">TOTAL INVESTMENT</span>
              <strong className="font-heading text-2xl font-extrabold text-amber-300">₹{selectedBiz.adSpend.toLocaleString()}</strong>
            </div>
          </div>

          {/* Measurable ROI Table */}
          <div className="space-y-3">
            <h3 className="font-heading font-extrabold text-lg text-slate-900">Measurable Digital Impact & ROI</h3>
            
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-sans">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                <span className="text-slate-400 font-bold uppercase text-[10px] block">DIGITAL IMPRESSIONS</span>
                <strong className="font-heading text-2xl font-extrabold text-slate-900">{selectedBiz.impressions.toLocaleString()}</strong>
              </div>

              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200">
                <span className="text-slate-400 font-bold uppercase text-[10px] block">OFFER CLICKS</span>
                <strong className="font-heading text-2xl font-extrabold text-indigo-600">{selectedBiz.clicks.toLocaleString()}</strong>
              </div>

              <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200">
                <span className="text-emerald-800 font-bold uppercase text-[10px] block">WHATSAPP LEADS</span>
                <strong className="font-heading text-2xl font-extrabold text-emerald-600">{selectedBiz.whatsappEnquiries} Leads</strong>
              </div>

              <div className="p-4 bg-rose-50 rounded-2xl border border-rose-200">
                <span className="text-rose-800 font-bold uppercase text-[10px] block">MAPS DIRECTIONS</span>
                <strong className="font-heading text-2xl font-extrabold text-rose-600">{selectedBiz.directionsClicks} Clicks</strong>
              </div>
            </div>
          </div>

          {/* Certificate Stamp */}
          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-center text-xs text-slate-600 font-medium">
            Verified & Certified by GrowGlobal Digital Analytics Engine • Durgapur Edition 2026
          </div>

        </div>
      ) : (
        /* DIGITAL PUJA 2026 REPORT */
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-2xl space-y-6 max-w-4xl mx-auto font-sans text-slate-900">
          <div className="border-b border-slate-200 pb-4">
            <h2 className="font-heading font-black text-2xl">Digital Puja 2026 Performance Report</h2>
            <p className="text-xs text-slate-500">{selectedCommittee.name} — Durgapur</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
            <div className="p-4 bg-slate-50 rounded-2xl">
              <span className="text-[10px] text-slate-400 uppercase font-bold block">2025 Visitors</span>
              <strong className="text-slate-900 text-lg font-heading">24,000</strong>
            </div>
            <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-200">
              <span className="text-[10px] text-indigo-600 uppercase font-bold block">2026 Digital Visitors</span>
              <strong className="text-indigo-900 text-lg font-heading">42,850 (+78.5%)</strong>
            </div>
            <div className="p-4 bg-slate-50 rounded-2xl">
              <span className="text-[10px] text-slate-400 uppercase font-bold block">2025 Sponsors</span>
              <strong className="text-slate-900 text-lg font-heading">4 Sponsors</strong>
            </div>
            <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-200">
              <span className="text-[10px] text-emerald-800 uppercase font-bold block">2026 Digital Sponsors</span>
              <strong className="text-emerald-950 text-lg font-heading">8 Sponsors (+100%)</strong>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
