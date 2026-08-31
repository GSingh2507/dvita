import React from 'react';
import { usePujaConnect } from '../../context/PujaConnectContext';
import { Home, Flame, Handshake, Store, MessageSquare, Calendar, QrCode, BarChart3, DollarSign, Bot, FileText, Bell, Settings, Target } from 'lucide-react';

export const Sidebar = () => {
  const { activeRole, activeTab, setActiveTab, actionCentre } = usePujaConnect();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, roles: ['super_admin'] },
    { id: 'committee_detail', label: 'My Puja Portal', icon: Flame, roles: ['committee_admin'] },
    { id: 'committees', label: 'Puja Committees', icon: Flame, roles: ['super_admin'] },
    { id: 'sponsorship', label: 'Sponsorship Pipeline', icon: Handshake, badge: actionCentre.newSponsorLeads, roles: ['super_admin', 'committee_admin', 'business_user'] },
    { id: 'marketplace', label: 'Business Marketplace', icon: Store, roles: ['super_admin', 'committee_admin', 'business_user'] },
    { id: 'whatsapp', label: 'WhatsApp Assistant', icon: MessageSquare, roles: ['super_admin', 'committee_admin'] },
    { id: 'events', label: 'Event Manager', icon: Calendar, roles: ['super_admin', 'committee_admin'] },
    { id: 'qr_campaigns', label: 'QR Campaigns', icon: QrCode, roles: ['super_admin', 'committee_admin'] },
    { id: 'revenue', label: 'Revenue Overview', icon: DollarSign, roles: ['super_admin'] },
    { id: 'ai_assistant', label: 'Puja AI Assistant', icon: Bot, roles: ['super_admin', 'committee_admin'] },
    { id: 'reports', label: 'Reports Generator', icon: FileText, roles: ['super_admin', 'committee_admin', 'business_user'] },
    { id: 'sales_crm', label: 'Sales CRM', icon: Target, roles: ['super_admin'] },
    { id: 'notifications', label: 'Notifications', icon: Bell, badge: actionCentre.newSponsorLeads, roles: ['super_admin', 'committee_admin', 'business_user'] },
    { id: 'settings', label: 'Settings', icon: Settings, roles: ['super_admin'] },
  ];

  // Filter items visible to active role
  const visibleItems = menuItems.filter(item => item.roles.includes(activeRole));

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 min-h-screen p-4 flex flex-col justify-between hidden md:flex shrink-0 select-none font-sans">
      <div className="space-y-6">
        
        {/* Role Badge Indicator */}
        <div className="p-3 rounded-2xl bg-slate-800/80 border border-slate-700 space-y-1">
          <span className="text-[9px] font-bold text-indigo-400 uppercase tracking-widest block">ACTIVE PERSONA</span>
          <div className="text-xs font-extrabold text-white uppercase tracking-wider">
            {activeRole.replace('_', ' ')} MODE
          </div>
        </div>

        {/* Navigation List */}
        <nav className="space-y-1">
          {visibleItems.map(item => {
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
                    isActive ? 'bg-white text-indigo-700' : 'bg-indigo-900 text-indigo-300'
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
