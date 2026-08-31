import React, { useState } from 'react';
import { usePujaConnect } from '../../context/PujaConnectContext';
import { QrCode, Download, Printer, Copy, Check, Eye, Flame, MapPin, Share2 } from 'lucide-react';

export const QrCampaignManager = () => {
  const { selectedCommittee, committees } = usePujaConnect();
  const [source, setSource] = useState('Pandal Main Gate Arch');
  const [copied, setCopied] = useState(false);

  const qrSources = [
    'Pandal Main Gate Arch',
    'Cultural Stage Banner',
    'Maha Bhog Dining Hall',
    'Puja Poster & Flex',
    'Social Media Page'
  ];

  const handleCopyLink = () => {
    navigator.clipboard.writeText(`https://pujaconnect.in/qr/${selectedCommittee.id}?source=${encodeURIComponent(source)}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="max-w-[1600px] mx-auto p-4 sm:p-6 space-y-6 font-sans">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-4 gap-4">
        <div>
          <span className="text-xs font-semibold text-rose-600 uppercase tracking-wider block font-heading font-bold">DIGITAL PHYSICAL TOUCHPOINTS</span>
          <h1 className="font-heading text-3xl font-extrabold text-slate-900">
            QR Campaign Manager
          </h1>
          <p className="text-xs text-slate-500 mt-1">Generate & track unique QR codes for {selectedCommittee.name}</p>
        </div>
      </div>

      {/* QR Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 font-sans text-xs">
        <div className="saas-card p-4 rounded-2xl border-l-4 border-l-rose-600">
          <span className="text-slate-400 font-bold uppercase text-[10px] block">TOTAL QR SCANS</span>
          <strong className="font-heading text-2xl font-extrabold text-slate-900">{selectedCommittee.qrScans.toLocaleString()} Scans</strong>
        </div>
        <div className="saas-card p-4 rounded-2xl border-l-4 border-l-emerald-600">
          <span className="text-slate-400 font-bold uppercase text-[10px] block">WHATSAPP OPENS</span>
          <strong className="font-heading text-2xl font-extrabold text-emerald-600">{selectedCommittee.whatsappUsers.toLocaleString()} Users</strong>
        </div>
        <div className="saas-card p-4 rounded-2xl border-l-4 border-l-indigo-600">
          <span className="text-slate-400 font-bold uppercase text-[10px] block">MAIN GATE ARCH SCANS</span>
          <strong className="font-heading text-2xl font-extrabold text-indigo-600">62% Share</strong>
        </div>
        <div className="saas-card p-4 rounded-2xl border-l-4 border-l-amber-600">
          <span className="text-slate-400 font-bold uppercase text-[10px] block">SPONSOR BANNER SCANS</span>
          <strong className="font-heading text-2xl font-extrabold text-amber-600">38% Share</strong>
        </div>
      </div>

      {/* QR Generator & Printable Display Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left 5 Cols: QR Source Selector */}
        <div className="lg:col-span-5 saas-card p-6 rounded-3xl space-y-4">
          <h3 className="font-heading font-extrabold text-lg text-slate-900">Select Placement Source</h3>
          
          <div className="space-y-2 text-xs">
            {qrSources.map(s => (
              <button
                key={s}
                onClick={() => setSource(s)}
                className={`w-full p-3 rounded-2xl text-left font-bold transition flex items-center justify-between ${
                  source === s ? 'bg-indigo-600 text-white shadow' : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
                }`}
              >
                <span>{s}</span>
                {source === s && <Check className="w-4 h-4 text-amber-300" />}
              </button>
            ))}
          </div>
        </div>

        {/* Right 7 Cols: Printable QR Card Frame */}
        <div className="lg:col-span-7 flex justify-center">
          <div className="bg-white p-8 rounded-3xl border-4 border-slate-900 shadow-2xl space-y-6 max-w-md w-full text-center font-sans">
            
            {/* Poster Header */}
            <div className="space-y-1">
              <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-rose-50 text-rose-700 text-[10px] font-bold uppercase">
                <Flame className="w-3.5 h-3.5 fill-rose-600" />
                <span>GROWGLOBAL PUJA CONNECT 2026</span>
              </div>
              <h2 className="font-heading font-black text-2xl text-slate-900 leading-tight">
                {selectedCommittee.name}
              </h2>
              <p className="text-xs text-slate-500 font-semibold">{source} Placement</p>
            </div>

            {/* Rendered SVG QR Code Mockup */}
            <div className="p-6 bg-slate-50 rounded-3xl border-2 border-slate-200 inline-block shadow-inner">
              <svg className="w-48 h-48 mx-auto" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="100" height="100" fill="white" />
                {/* QR Code Pattern Boxes */}
                <rect x="10" y="10" width="30" height="30" fill="#0F172A" />
                <rect x="15" y="15" width="20" height="20" fill="white" />
                <rect x="20" y="20" width="10" height="10" fill="#4F46E5" />

                <rect x="60" y="10" width="30" height="30" fill="#0F172A" />
                <rect x="65" y="15" width="20" height="20" fill="white" />
                <rect x="70" y="20" width="10" height="10" fill="#4F46E5" />

                <rect x="10" y="60" width="30" height="30" fill="#0F172A" />
                <rect x="15" y="65" width="20" height="20" fill="white" />
                <rect x="20" y="70" width="10" height="10" fill="#4F46E5" />

                {/* Random QR matrix dots */}
                <rect x="45" y="15" width="8" height="8" fill="#0F172A" />
                <rect x="45" y="30" width="8" height="8" fill="#E11D48" />
                <rect x="15" y="45" width="8" height="8" fill="#0F172A" />
                <rect x="30" y="45" width="8" height="8" fill="#4F46E5" />
                <rect x="60" y="45" width="12" height="12" fill="#0F172A" />
                <rect x="75" y="45" width="8" height="8" fill="#E11D48" />
                <rect x="45" y="60" width="10" height="10" fill="#4F46E5" />
                <rect x="60" y="60" width="8" height="8" fill="#0F172A" />
                <rect x="75" y="75" width="15" height="15" fill="#0F172A" />
              </svg>
            </div>

            <div className="space-y-1">
              <div className="font-extrabold text-sm text-indigo-600">
                📲 SCAN ON WHATSAPP
              </div>
              <p className="text-[11px] text-slate-500">Get Puja Timings, Bhog Schedule, Cultural Events & Local Offers Instantly!</p>
            </div>

            {/* Actions Bar */}
            <div className="pt-2 border-t border-slate-100 flex items-center justify-center space-x-2 text-xs">
              <button
                onClick={handlePrint}
                className="px-4 py-2 rounded-full bg-slate-900 text-white font-bold hover:bg-slate-800 transition flex items-center space-x-1.5"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>PRINT QR</span>
              </button>

              <button
                onClick={handleCopyLink}
                className="px-4 py-2 rounded-full bg-indigo-50 text-indigo-700 font-bold hover:bg-indigo-100 transition flex items-center space-x-1.5"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>COPY LINK</span>
              </button>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
};
