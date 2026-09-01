import React from 'react';
import { usePujaConnect } from '../../context/PujaConnectContext';
import { Home, Flame, Calendar, Heart, Utensils, HelpCircle, Car, MessageSquare, BarChart3, AlertCircle, QrCode, Settings, ShieldCheck, DollarSign, Building2 } from 'lucide-react';

export const Sidebar = () => {
  const { activeRole, activeTab, setActiveTab, unansweredQuestions } = usePujaConnect();

  const committeeMenuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'profile', label: 'Puja Profile', icon: Flame },
    { id: 'schedule', label: 'Schedule', icon: Calendar },
    { id: 'anjali', label: 'Anjali Info', icon: Heart },
    { id: 'bhog', label: 'Bhog Info', icon: Utensils },
    { id: 'faqs', label: 'FAQs', icon: HelpCircle },
    { id: 'parking_emergency', label: 'Parking & Emergency', icon: Car },
    { id: 'chatbot_simulator', label: 'Chatbot Simulator', icon: MessageSquare },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
    { id: 'unanswered', label: 'Unanswered Questions', icon: AlertCircle, badge: unansweredQuestions.length },
    { id: 'qr_code', label: 'QR Code', icon: QrCode },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const superAdminMenuItems = [
    { id: 'super_admin_dashboard', label: 'Dashboard', icon: Home },
    { id: 'super_admin_committees', label: 'Puja Committees', icon: Building2 },
    { id: 'super_admin_chatbots', label: 'All Chatbots', icon: MessageSquare },
    { id: 'super_admin_analytics', label: 'Platform Analytics', icon: BarChart3 },
    { id: 'super_admin_unanswered', label: 'Unanswered Queue', icon: AlertCircle, badge: unansweredQuestions.length },
    { id: 'super_admin_packages', label: 'Packages & Pricing', icon: DollarSign },
  ];

  const menuItems = activeRole === 'super_admin' ? superAdminMenuItems : committeeMenuItems;

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 min-h-screen p-4 flex flex-col justify-between hidden md:flex shrink-0 select-none font-sans">
      <div className="space-y-6">
        
        {/* Role Badge Indicator */}
        <div className="p-3 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-1">
          <span className="text-[9px] font-bold text-indigo-400 uppercase tracking-widest block">ACTIVE PERSONA</span>
          <div className="text-xs font-extrabold text-white uppercase tracking-wider">
            {activeRole === 'super_admin' ? 'GROWGLOBAL SUPER ADMIN' : 'COMMITTEE ADMIN'}
          </div>
        </div>

        {/* Navigation List */}
        <nav className="space-y-1">
          {menuItems.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs font-semibold transition ${
                  isActive
                    ? 'bg-indigo-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>

                {item.badge > 0 && (
                  <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                    isActive ? 'bg-white text-indigo-700' : 'bg-rose-600 text-white'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

      </div>

      {/* Footer Powered By Branding */}
      <div className="pt-4 border-t border-slate-800 text-[10px] text-slate-500 font-mono text-center">
        Powered by GrowGlobal Strategies Pvt. Ltd.
      </div>
    </aside>
  );
};
