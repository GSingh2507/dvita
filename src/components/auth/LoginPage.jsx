import React, { useState } from 'react';
import { usePujaConnect } from '../../context/PujaConnectContext';
import { ShieldCheck, Flame, ArrowRight, Lock, UserCheck, Store, Building2, Eye } from 'lucide-react';

export const LoginPage = ({ onLoginSuccess }) => {
  const { loginAsRole } = usePujaConnect();

  const [email, setEmail] = useState('admin@growglobal.demo');
  const [password, setPassword] = useState('demo1234');
  const [selectedRole, setSelectedRole] = useState('super_admin');

  const handleFormSubmit = (e) => {
    e.preventDefault();
    loginAsRole(selectedRole);
    if (onLoginSuccess) onLoginSuccess();
  };

  const handleQuickLogin = (roleKey) => {
    loginAsRole(roleKey);
    if (onLoginSuccess) onLoginSuccess();
  };

  return (
    <div className="min-h-screen bg-[#0F172A] text-white flex flex-col justify-between selection:bg-[#4F46E5] selection:text-white font-sans relative overflow-hidden">
      
      {/* Background Decorative Lighting */}
      <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#4F46E5]/10 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-[#E11D48]/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Top Header Bar */}
      <header className="p-6 max-w-7xl mx-auto w-full flex items-center justify-between relative z-10">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-[#4F46E5] to-[#E11D48] flex items-center justify-center shadow-lg text-white font-black text-xl">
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

        <button
          onClick={() => handleQuickLogin('public')}
          className="px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-semibold text-white transition flex items-center space-x-2"
        >
          <Eye className="w-3.5 h-3.5 text-indigo-300" />
          <span>VIEW PUBLIC PUJA PAGE</span>
        </button>
      </header>

      {/* Main Login Stage */}
      <div className="max-w-6xl mx-auto px-4 py-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Column: Branding Statement */}
        <div className="lg:col-span-6 space-y-6">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-indigo-950/80 border border-indigo-700/50 text-indigo-300 text-xs font-semibold uppercase tracking-wider">
            <Flame className="w-3.5 h-3.5 text-amber-400" />
            <span>Durgapur's Premier Digital Puja Platform</span>
          </div>

          <h1 className="font-heading text-4xl sm:text-5xl font-black text-white leading-tight">
            Your Puja. Your People.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-amber-300 to-rose-400">
              Your Digital Community.
            </span>
          </h1>

          <p className="text-slate-300 text-sm leading-relaxed max-w-lg">
            Empowering Durga Puja and Kali Puja committees across Durgapur to attract sponsors, engage visitors via WhatsApp chatbot, run local business ad campaigns, and track digital ROI.
          </p>

          <div className="pt-4 grid grid-cols-3 gap-4 border-t border-slate-800 text-xs text-slate-300 font-sans">
            <div>
              <strong className="text-white text-lg font-heading block">30+</strong>
              <span className="text-slate-400 text-[11px]">Puja Committees</span>
            </div>
            <div>
              <strong className="text-amber-400 text-lg font-heading block">₹48.5L</strong>
              <span className="text-slate-400 text-[11px]">Sponsor Pipeline</span>
            </div>
            <div>
              <strong className="text-indigo-400 text-lg font-heading block">42,850+</strong>
              <span className="text-slate-400 text-[11px]">WhatsApp Users</span>
            </div>
          </div>
        </div>

        {/* Right Column: Demo Login Card */}
        <div className="lg:col-span-6 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 backdrop-blur-md">
          <div className="space-y-1">
            <h2 className="font-heading text-2xl font-bold text-white">Platform Login</h2>
            <p className="text-xs text-slate-400">Sign in to access your dashboard or select a 1-click demo persona.</p>
          </div>

          {/* 1-Click Demo Accounts Quick Bar */}
          <div className="space-y-2">
            <span className="text-[11px] font-bold text-indigo-300 uppercase tracking-wider block">
              1-Click Demo Persona Accounts:
            </span>

            <div className="grid grid-cols-1 gap-2">
              <button
                onClick={() => handleQuickLogin('super_admin')}
                className="p-3 rounded-2xl bg-indigo-950/60 border border-indigo-700/60 hover:bg-indigo-900 transition flex items-center justify-between text-left group"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white group-hover:text-indigo-200">Super Admin (GrowGlobal HQ)</div>
                    <div className="text-[10px] text-indigo-300">admin@growglobal.demo</div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-indigo-400 group-hover:translate-x-1 transition" />
              </button>

              <button
                onClick={() => handleQuickLogin('committee_admin')}
                className="p-3 rounded-2xl bg-slate-800/80 border border-slate-700 hover:bg-slate-800 transition flex items-center justify-between text-left group"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-xl bg-rose-600 text-white flex items-center justify-center">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white group-hover:text-rose-200">Committee Admin (City Centre Puja)</div>
                    <div className="text-[10px] text-slate-400">committee@growglobal.demo</div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition" />
              </button>

              <button
                onClick={() => handleQuickLogin('business_user')}
                className="p-3 rounded-2xl bg-slate-800/80 border border-slate-700 hover:bg-slate-800 transition flex items-center justify-between text-left group"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-xl bg-amber-600 text-white flex items-center justify-center">
                    <Store className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white group-hover:text-amber-200">Business Partner (ABC Jewellery)</div>
                    <div className="text-[10px] text-slate-400">business@growglobal.demo</div>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition" />
              </button>
            </div>
          </div>

          {/* Form Login */}
          <form onSubmit={handleFormSubmit} className="pt-2 border-t border-slate-800 space-y-4">
            <div>
              <label className="text-xs text-slate-400 block mb-1 font-medium">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500"
                required
              />
            </div>

            <div>
              <label className="text-xs text-slate-400 block mb-1 font-medium">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-white placeholder-slate-600 focus:outline-none focus:border-indigo-500"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-rose-600 hover:from-indigo-500 hover:to-rose-500 text-white font-bold text-xs uppercase tracking-wider transition shadow-xl flex items-center justify-center space-x-2"
            >
              <Lock className="w-4 h-4" />
              <span>SIGN IN TO DASHBOARD</span>
            </button>
          </form>

        </div>

      </div>

      {/* Footer */}
      <footer className="p-6 border-t border-slate-800 text-center text-xs text-slate-500 relative z-10">
        © 2026 GrowGlobal Strategies Pvt. Ltd. All rights reserved. • Puja Connect Durgapur Edition
      </footer>

    </div>
  );
};
