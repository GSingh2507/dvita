import React, { useState } from 'react';
import { usePujaConnect } from '../../context/PujaConnectContext';
import { Flame, ArrowRight, CheckCircle2, ShieldCheck, MessageSquare, Handshake, Store, QrCode, Sparkles, Building2 } from 'lucide-react';

export const LandingPage = () => {
  const { loginAsRole, setActiveTab } = usePujaConnect();

  return (
    <div className="min-h-screen bg-[#0F172A] text-white font-sans selection:bg-[#4F46E5] selection:text-white relative overflow-hidden">
      
      {/* Background Lighting */}
      <div className="absolute top-0 left-1/3 w-[800px] h-[800px] bg-[#4F46E5]/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute top-1/2 right-10 w-[600px] h-[600px] bg-[#E11D48]/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Header Bar */}
      <header className="p-6 max-w-7xl mx-auto flex items-center justify-between relative z-10">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#4F46E5] to-[#E11D48] flex items-center justify-center shadow-lg font-black text-xl text-white">
            <Flame className="w-6 h-6 fill-amber-300 text-amber-300" />
          </div>
          <div>
            <span className="font-heading font-extrabold text-2xl tracking-tight text-white block leading-none">
              GrowGlobal
            </span>
            <span className="text-[10px] text-indigo-300 tracking-widest uppercase font-semibold block mt-0.5">
              Puja Connect 2026
            </span>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={() => loginAsRole('super_admin')}
            className="px-5 py-2.5 rounded-full bg-gradient-to-r from-indigo-600 to-rose-600 hover:from-indigo-500 hover:to-rose-500 text-white font-bold text-xs uppercase tracking-wider transition shadow-lg flex items-center space-x-1.5"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>LAUNCH PLATFORM DEMO</span>
          </button>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="max-w-6xl mx-auto px-4 py-16 sm:py-24 text-center space-y-8 relative z-10">
        <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full bg-indigo-950/80 border border-indigo-700/60 text-indigo-300 text-xs font-semibold uppercase tracking-wider">
          <Flame className="w-4 h-4 text-amber-400" />
          <span>DURGAPUR'S DIGITAL PUJA ECOSYSTEM</span>
        </div>

        <h1 className="font-heading text-4xl sm:text-6xl font-black text-white leading-tight max-w-4xl mx-auto">
          Turn Your Puja Into a <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-amber-300 to-rose-400">
            Digital Community
          </span>
        </h1>

        <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
          Engage visitors. Attract sponsors. Promote local businesses. Measure your Puja's digital impact in real time across Durgapur.
        </p>

        <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
          <button
            onClick={() => loginAsRole('super_admin')}
            className="px-8 py-4 rounded-full bg-gradient-to-r from-indigo-600 to-rose-600 hover:from-indigo-500 hover:to-rose-500 text-white font-bold text-xs uppercase tracking-wider transition shadow-2xl flex items-center space-x-2"
          >
            <span>REGISTER YOUR PUJA</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={() => { loginAsRole('public'); setActiveTab('public_puja'); }}
            className="px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs uppercase tracking-wider transition"
          >
            VIEW VISITOR PUJA PAGE
          </button>
        </div>
      </section>

      {/* PRICING SECTION */}
      <section className="max-w-6xl mx-auto px-4 py-16 border-t border-slate-800 space-y-12 relative z-10">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold text-indigo-400 uppercase tracking-widest block">SUBSCRIPTION PACKAGES</span>
          <h2 className="font-heading text-3xl sm:text-4xl font-extrabold text-white">Choose Your Committee Package</h2>
          <p className="text-xs text-slate-400">Transparent pricing for Durga Puja & Kali Puja committees in Durgapur</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* BASIC */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-xs font-bold text-slate-400 uppercase">BASIC</span>
              <div className="font-heading font-extrabold text-4xl text-white">₹7,500</div>
              <p className="text-xs text-slate-400">Essential digital presence for community Pujas.</p>
              
              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Digital Puja Profile & Location</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Custom Pandal QR Code</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>WhatsApp Timings & Event Info</span>
                </li>
              </ul>
            </div>

            <button onClick={() => loginAsRole('super_admin')} className="w-full py-3 rounded-full bg-slate-800 text-white font-bold text-xs uppercase">Get Started</button>
          </div>

          {/* SMART */}
          <div className="bg-gradient-to-b from-indigo-950/80 to-slate-900 border-2 border-indigo-500 rounded-3xl p-8 space-y-6 flex flex-col justify-between shadow-2xl relative">
            <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-indigo-600 text-white text-[10px] font-bold uppercase tracking-wider">
              MOST POPULAR
            </span>

            <div className="space-y-4">
              <span className="text-xs font-bold text-indigo-300 uppercase">SMART</span>
              <div className="font-heading font-extrabold text-4xl text-indigo-400">₹15,000</div>
              <p className="text-xs text-slate-300">Full sponsorship & business ad facilitation engine.</p>
              
              <ul className="space-y-2 text-xs text-slate-200">
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Everything in Basic</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Sponsorship Pipeline & Lead Manager</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Business Offers & Marketplace Ads</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Online Donation Gateway Integration</span>
                </li>
              </ul>
            </div>

            <button onClick={() => loginAsRole('super_admin')} className="w-full py-3.5 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs uppercase tracking-wider shadow-lg">Get Started</button>
          </div>

          {/* AI PRO */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-xs font-bold text-rose-400 uppercase">AI PRO</span>
              <div className="font-heading font-extrabold text-4xl text-rose-400">₹25,000</div>
              <p className="text-xs text-slate-400">AI Assistant + Multi-lingual WhatsApp Bot.</p>
              
              <ul className="space-y-2 text-xs text-slate-300">
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Everything in Smart</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>AI WhatsApp Assistant (Bengali + English)</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>AI Announcement & Proposal Writer</span>
                </li>
                <li className="flex items-center space-x-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Downloadable PDF Sponsor Reports</span>
                </li>
              </ul>
            </div>

            <button onClick={() => loginAsRole('super_admin')} className="w-full py-3 rounded-full bg-slate-800 text-white font-bold text-xs uppercase">Get Started</button>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="p-8 border-t border-slate-800 text-center text-xs text-slate-500">
        © 2026 GrowGlobal Strategies Pvt. Ltd. • Durgapur West Bengal
      </footer>

    </div>
  );
};
