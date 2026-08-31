import React, { useState } from 'react';
import { usePujaConnect } from '../../context/PujaConnectContext';
import { Flame, Bell, UserCheck, ShieldCheck, Building2, Store, Eye, RefreshCcw, Download, Sparkles, ChevronDown } from 'lucide-react';

export const Header = () => {
  const {
    activeRole,
    loginAsRole,
    currentUser,
    setActiveTab,
    loadDemoData,
    resetDemoData,
    actionCentre
  } = usePujaConnect();

  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200 px-4 sm:px-6 py-3 shadow-xs">
      <div className="max-w-[1600px] mx-auto flex items-center justify-between">
        
        {/* Left Brand Identifier */}
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setActiveTab('dashboard')}
            className="flex items-center space-x-3 group focus:outline-none"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#4F46E5] to-[#E11D48] flex items-center justify-center text-white shadow-md font-black">
              <Flame className="w-5 h-5 fill-amber-300 text-amber-300" />
            </div>
            <div className="text-left">
              <div className="font-heading font-extrabold text-xl text-slate-900 leading-none">
                GrowGlobal
              </div>
              <div className="text-[10px] font-bold text-indigo-600 tracking-wider uppercase mt-0.5">
                Puja Connect 2026
              </div>
            </div>
          </button>

          {/* Quick Demo Data Controls for Super Admin */}
          {activeRole === 'super_admin' && (
            <div className="hidden xl:flex items-center space-x-1 pl-4 border-l border-slate-200 text-xs">
              <button
                onClick={loadDemoData}
                className="px-2.5 py-1 rounded-lg bg-indigo-50 text-indigo-700 font-semibold hover:bg-indigo-100 transition flex items-center space-x-1"
                title="Reload Durgapur Demo Dataset"
              >
                <RefreshCcw className="w-3 h-3" />
                <span>LOAD DEMO DATA</span>
              </button>
              <button
                onClick={resetDemoData}
                className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-600 font-medium hover:bg-slate-200 transition text-[11px]"
              >
                Reset
              </button>
            </div>
          )}
        </div>

        {/* Center / Right Role Switcher & User Profile */}
        <div className="flex items-center space-x-3">
          
          {/* Public Page Quick Preview */}
          <button
            onClick={() => setActiveTab('public_landing')}
            className="hidden md:flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-slate-200 transition"
          >
            <Eye className="w-3.5 h-3.5 text-indigo-600" />
            <span>Public Page</span>
          </button>

          {/* Notifications Bell */}
          <button
            onClick={() => setActiveTab('notifications')}
            className="p-2 rounded-full text-slate-600 hover:bg-slate-100 transition relative"
            title="Notifications"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 bg-rose-600 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              {actionCentre.newSponsorLeads}
            </span>
          </button>

          {/* Role Switcher Pill Dropdown */}
          <div className="relative">
            <button
              onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
              className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition shadow-sm"
            >
              {activeRole === 'super_admin' && <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />}
              {activeRole === 'committee_admin' && <Building2 className="w-3.5 h-3.5 text-rose-400" />}
              {activeRole === 'business_user' && <Store className="w-3.5 h-3.5 text-amber-400" />}
              {activeRole === 'public' && <Eye className="w-3.5 h-3.5 text-emerald-400" />}
              
              <span className="max-w-[130px] truncate">{currentUser.roleName.split(' ')[0]} Mode</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {/* Dropdown Menu */}
            {roleDropdownOpen && (
              <div className="absolute right-0 mt-2 w-64 bg-white border border-slate-200 rounded-2xl shadow-2xl p-2 z-50 text-xs font-sans space-y-1">
                <div className="p-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Switch Active Role Persona:
                </div>
                
                <button
                  onClick={() => { loginAsRole('super_admin'); setRoleDropdownOpen(false); }}
                  className={`w-full p-2 rounded-xl text-left flex items-center space-x-2 transition ${
                    activeRole === 'super_admin' ? 'bg-indigo-50 text-indigo-700 font-bold' : 'hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <ShieldCheck className="w-4 h-4 text-indigo-600" />
                  <div>
                    <div className="font-semibold">Super Admin (GrowGlobal)</div>
                    <div className="text-[10px] text-slate-500">admin@growglobal.demo</div>
                  </div>
                </button>

                <button
                  onClick={() => { loginAsRole('committee_admin'); setRoleDropdownOpen(false); }}
                  className={`w-full p-2 rounded-xl text-left flex items-center space-x-2 transition ${
                    activeRole === 'committee_admin' ? 'bg-rose-50 text-rose-700 font-bold' : 'hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <Building2 className="w-4 h-4 text-rose-600" />
                  <div>
                    <div className="font-semibold">Committee Admin</div>
                    <div className="text-[10px] text-slate-500">committee@growglobal.demo</div>
                  </div>
                </button>

                <button
                  onClick={() => { loginAsRole('business_user'); setRoleDropdownOpen(false); }}
                  className={`w-full p-2 rounded-xl text-left flex items-center space-x-2 transition ${
                    activeRole === 'business_user' ? 'bg-amber-50 text-amber-700 font-bold' : 'hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <Store className="w-4 h-4 text-amber-600" />
                  <div>
                    <div className="font-semibold">Business Partner</div>
                    <div className="text-[10px] text-slate-500">business@growglobal.demo</div>
                  </div>
                </button>

                <button
                  onClick={() => { loginAsRole('public'); setRoleDropdownOpen(false); }}
                  className={`w-full p-2 rounded-xl text-left flex items-center space-x-2 transition ${
                    activeRole === 'public' ? 'bg-emerald-50 text-emerald-700 font-bold' : 'hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <Eye className="w-4 h-4 text-emerald-600" />
                  <div>
                    <div className="font-semibold">Public Visitor View</div>
                    <div className="text-[10px] text-slate-500">Puja Visitor Landing</div>
                  </div>
                </button>

                <div className="border-t border-slate-100 pt-1">
                  <button
                    onClick={() => { loginAsRole('super_admin'); setRoleDropdownOpen(false); setActiveTab('login'); }}
                    className="w-full p-2 rounded-xl text-left text-slate-500 hover:text-rose-600 hover:bg-rose-50 font-medium transition"
                  >
                    Log Out / Sign In Screen
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* User Profile Avatar */}
          <div className="hidden sm:flex items-center space-x-2 pl-2 border-l border-slate-200">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-8 h-8 rounded-full object-cover border border-slate-300"
            />
            <div className="text-left hidden lg:block text-xs">
              <div className="font-bold text-slate-800 leading-tight">{currentUser.name}</div>
              <div className="text-[10px] text-slate-500 font-mono">{currentUser.email}</div>
            </div>
          </div>

        </div>

      </div>
    </header>
  );
};
