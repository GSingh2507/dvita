import React from 'react';
import { useEmergency } from '../../context/EmergencyContext';
import { ShieldCheck, Activity, Globe, UserCheck, Stethoscope, Truck, Building2, LayoutDashboard, Shield, AlertTriangle } from 'lucide-react';

export const Header = () => {
  const { currentRole, setCurrentRole, currentLang, setCurrentLang, t, isOffline, setMfaModalOpen } = useEmergency();

  const roles = [
    { id: 'patient', name: 'A. Patient App', icon: UserCheck, category: 'Mobile App' },
    { id: 'driver', name: 'B. Driver App', icon: Truck, category: 'Mobile App' },
    { id: 'emt', name: 'C. EMT / Paramedic App', icon: Stethoscope, category: 'Mobile App' },
    { id: 'er', name: 'D. ER Dept Dashboard', icon: Activity, category: 'Hospital' },
    { id: 'bedManager', name: 'E. Bed Management', icon: Building2, category: 'Hospital' },
    { id: 'dispatcher', name: 'F. Command Centre', icon: LayoutDashboard, category: 'Operations' },
    { id: 'hospitalAdmin', name: 'G. Hospital Admin', icon: Building2, category: 'Management' },
    { id: 'superAdmin', name: 'H. Super Admin', icon: ShieldCheck, category: 'Management' }
  ];

  return (
    <header className="bg-slate-900 border-b border-slate-800 sticky top-0 z-50 shadow-xl">
      {/* Top Banner: Brand & Tagline */}
      <div className="max-w-7xl mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-4">
        {/* Brand identity */}
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-sky-600 via-sky-500 to-teal-400 flex items-center justify-center shadow-lg shadow-sky-500/20 ring-1 ring-white/20">
            <Activity className="w-6 h-6 text-white animate-pulse" />
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <span className="font-black text-xl text-white tracking-tight">Sahayk</span>
              <span className="px-2.5 py-0.5 text-[10px] font-mono bg-gradient-to-r from-sky-950 to-teal-950 text-sky-300 rounded-full border border-sky-700/80 font-bold shadow">
                Powered by GrowGlobal
              </span>
            </div>
            <p className="text-xs text-slate-400 font-medium hidden sm:block">
              {t.tagline}
            </p>
          </div>
        </div>

        {/* Status Indicators & Security */}
        <div className="flex items-center space-x-3">
          {/* ABDM & FHIR Ready Tag */}
          <div className="hidden md:flex items-center space-x-1.5 px-2.5 py-1 rounded-md bg-emerald-950/60 border border-emerald-800/50 text-emerald-400 text-xs font-mono font-medium">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>ABDM / FHIR Ready</span>
          </div>

          {/* Network Status */}
          <div className={`flex items-center space-x-1.5 px-2.5 py-1 rounded-md text-xs font-mono font-medium ${
            isOffline ? 'bg-amber-950/60 border border-amber-800/50 text-amber-400' : 'bg-slate-800 border border-slate-700 text-slate-300'
          }`}>
            <span className={`w-2 h-2 rounded-full ${isOffline ? 'bg-amber-400 animate-ping' : 'bg-emerald-400 pulse-green'}`}></span>
            <span>{isOffline ? 'OFFLINE BUFFER' : 'ONLINE'}</span>
          </div>

          {/* Language Selector */}
          <div className="flex items-center space-x-1 bg-slate-800 border border-slate-700 rounded-lg p-1 text-xs">
            <Globe className="w-3.5 h-3.5 text-slate-400 ml-1" />
            <select
              value={currentLang}
              onChange={(e) => setCurrentLang(e.target.value)}
              className="bg-transparent text-slate-200 focus:outline-none cursor-pointer text-xs font-medium pr-1"
            >
              <option value="en" className="bg-slate-900 text-slate-200">English</option>
              <option value="hi" className="bg-slate-900 text-slate-200">हिंदी (Hindi)</option>
              <option value="bn" className="bg-slate-900 text-slate-200">বাংলা (Bengali)</option>
            </select>
          </div>

          {/* Security MFA button */}
          <button
            onClick={() => setMfaModalOpen(true)}
            className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-sky-950/70 border border-sky-800/60 hover:bg-sky-900 text-sky-300 text-xs font-medium transition"
          >
            <Shield className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">MFA Active</span>
          </button>
        </div>
      </div>

      {/* Role Navigation Bar */}
      <div className="bg-slate-950/90 border-t border-slate-800/80 px-4 py-2 overflow-x-auto">
        <div className="max-w-7xl mx-auto flex items-center space-x-2">
          <span className="text-[11px] font-mono text-slate-400 font-semibold uppercase tracking-wider whitespace-nowrap mr-2 flex items-center">
            <LayoutDashboard className="w-3.5 h-3.5 mr-1 text-sky-400" />
            Portal Role:
          </span>
          {roles.map(r => {
            const Icon = r.icon;
            const isActive = currentRole === r.id;
            return (
              <button
                key={r.id}
                onClick={() => setCurrentRole(r.id)}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-sky-600 text-white shadow-lg shadow-sky-600/30 ring-1 ring-sky-400'
                    : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 hover:bg-slate-800 border border-slate-800/60'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                <span>{r.name}</span>
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
