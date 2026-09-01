import React, { useState } from 'react';
import { usePujaConnect } from '../../context/PujaConnectContext';
import { Flame, ShieldCheck, Building2, Eye, ChevronDown, Bell } from 'lucide-react';

export const Header = () => {
  const {
    activeRole,
    loginAsRole,
    committees,
    selectedCommitteeId,
    setSelectedCommitteeId,
    selectedCommittee,
    setActiveTab,
    unansweredQuestions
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
                Puja Bot 2026
              </div>
              <div className="text-[10px] font-bold text-indigo-600 tracking-wider uppercase mt-0.5">
                Powered by GrowGlobal
              </div>
            </div>
          </button>

          {/* Committee Switcher Selector */}
          {activeRole === 'committee_admin' && (
            <div className="hidden lg:flex items-center space-x-2 pl-4 border-l border-slate-200">
              <span className="text-xs text-slate-400 font-medium">Selected Puja:</span>
              <select
                value={selectedCommitteeId}
                onChange={(e) => setSelectedCommitteeId(e.target.value)}
                className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1 text-xs font-bold text-slate-900 focus:outline-none focus:border-indigo-600"
              >
                {committees.map(c => (
                  <option key={c.id} value={c.id}>{c.name} ({c.area})</option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* Right Actions & Persona Switcher */}
        <div className="flex items-center space-x-3">
          
          {/* Public Chatbot Preview Link */}
          <button
            onClick={() => { loginAsRole('public'); setActiveTab('public_chatbot'); }}
            className="hidden md:flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold hover:bg-indigo-100 transition"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>OPEN VISITOR CHATBOT</span>
          </button>

          {/* Unanswered Queue Notification Badge */}
          <button
            onClick={() => setActiveTab('unanswered')}
            className="p-2 rounded-full text-slate-600 hover:bg-slate-100 transition relative"
            title="Unanswered Questions Queue"
          >
            <Bell className="w-5 h-5" />
            <span className="absolute top-1 right-1 bg-rose-600 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              {unansweredQuestions.length}
            </span>
          </button>

          {/* Role Switcher Pill */}
          <div className="relative">
            <button
              onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
              className="flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition shadow-sm"
            >
              {activeRole === 'super_admin' ? <ShieldCheck className="w-3.5 h-3.5 text-rose-400" /> : <Building2 className="w-3.5 h-3.5 text-indigo-400" />}
              <span>{activeRole === 'super_admin' ? 'Super Admin' : 'Committee Admin'}</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {roleDropdownOpen && (
              <div className="absolute right-0 mt-2 w-64 bg-white border border-slate-200 rounded-2xl shadow-2xl p-2 z-50 text-xs font-sans space-y-1">
                <div className="p-2 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                  Switch Active Role Persona:
                </div>
                
                <button
                  onClick={() => { loginAsRole('committee_admin'); setRoleDropdownOpen(false); }}
                  className={`w-full p-2 rounded-xl text-left flex items-center space-x-2 transition ${
                    activeRole === 'committee_admin' ? 'bg-indigo-50 text-indigo-700 font-bold' : 'hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <Building2 className="w-4 h-4 text-indigo-600" />
                  <div>
                    <div className="font-semibold">Committee Admin</div>
                    <div className="text-[10px] text-slate-500">admin@pujabot.demo</div>
                  </div>
                </button>

                <button
                  onClick={() => { loginAsRole('super_admin'); setRoleDropdownOpen(false); }}
                  className={`w-full p-2 rounded-xl text-left flex items-center space-x-2 transition ${
                    activeRole === 'super_admin' ? 'bg-rose-50 text-rose-700 font-bold' : 'hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <ShieldCheck className="w-4 h-4 text-rose-600" />
                  <div>
                    <div className="font-semibold">GrowGlobal Super Admin</div>
                    <div className="text-[10px] text-slate-500">superadmin@growglobal.demo</div>
                  </div>
                </button>

                <button
                  onClick={() => { loginAsRole('public'); setActiveTab('public_chatbot'); setRoleDropdownOpen(false); }}
                  className="w-full p-2 rounded-xl text-left flex items-center space-x-2 text-slate-700 hover:bg-slate-50 transition"
                >
                  <Eye className="w-4 h-4 text-emerald-600" />
                  <div>
                    <div className="font-semibold">Public Visitor Chatbot</div>
                    <div className="text-[10px] text-slate-500">Mobile Chat Window</div>
                  </div>
                </button>
              </div>
            )}
          </div>

        </div>

      </div>
    </header>
  );
};
