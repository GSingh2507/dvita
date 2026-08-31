import React from 'react';
import { usePujaConnect } from '../../context/PujaConnectContext';
import { ActionCentreModal } from './ActionCentreModal';
import { Flame, Building2, Store, Handshake, DollarSign, MessageSquare, QrCode, TrendingUp, Sparkles, Plus, Download, ArrowRight, ShieldCheck, AlertCircle, Clock } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar } from 'recharts';

export const SuperAdminDashboard = () => {
  const {
    metrics,
    actionCentre,
    setActiveTab,
    setActionCentreFilter,
    monthlyRevenueData,
    loadDemoData,
    resetDemoData
  } = usePujaConnect();

  return (
    <div className="max-w-[1600px] mx-auto p-4 sm:p-6 space-y-8 font-sans">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-2 relative z-10">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
            <span>GROWGLOBAL PUJA CONNECT 2026 — DURGAPUR EDITION</span>
          </div>

          <h1 className="font-heading text-3xl sm:text-4xl font-extrabold text-white">
            Good Morning, GrowGlobal 👋
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
            Real-time digital Puja ecosystem analytics, sponsorship pipeline monitoring, and local business engagement metrics across Durgapur.
          </p>
        </div>

        {/* Quick Action Buttons */}
        <div className="flex flex-wrap items-center gap-3 relative z-10">
          <button
            onClick={() => setActiveTab('committees')}
            className="px-4 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs uppercase tracking-wider transition shadow-lg flex items-center space-x-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>ADD COMMITTEE</span>
          </button>

          <button
            onClick={() => setActiveTab('sponsorship')}
            className="px-4 py-2.5 rounded-full bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs uppercase tracking-wider transition shadow-lg flex items-center space-x-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>ADD SPONSOR LEAD</span>
          </button>

          <button
            onClick={() => setActiveTab('reports')}
            className="px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs uppercase tracking-wider transition flex items-center space-x-1.5"
          >
            <Download className="w-4 h-4" />
            <span>DOWNLOAD REPORT</span>
          </button>
        </div>
      </div>

      {/* 8 TOP KPI CARDS GRID */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
        
        {/* 1. Total Committees */}
        <div className="saas-card p-4 rounded-2xl space-y-1">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider">Committees</span>
            <Building2 className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="font-heading text-2xl font-extrabold text-slate-900">{metrics.totalCommittees}</div>
          <span className="text-[10px] text-emerald-600 font-bold">+100% Onboarded</span>
        </div>

        {/* 2. Active Committees */}
        <div className="saas-card p-4 rounded-2xl space-y-1">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider">Active</span>
            <Flame className="w-4 h-4 text-rose-600" />
          </div>
          <div className="font-heading text-2xl font-extrabold text-slate-900">{metrics.activeCommittees}</div>
          <span className="text-[10px] text-slate-500">80% Active Rate</span>
        </div>

        {/* 3. Businesses */}
        <div className="saas-card p-4 rounded-2xl space-y-1">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider">Businesses</span>
            <Store className="w-4 h-4 text-amber-600" />
          </div>
          <div className="font-heading text-2xl font-extrabold text-slate-900">{metrics.totalBusinesses}</div>
          <span className="text-[10px] text-emerald-600 font-bold">12 Categories</span>
        </div>

        {/* 4. Sponsor Leads */}
        <div className="saas-card p-4 rounded-2xl space-y-1">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider">Sponsor Leads</span>
            <Handshake className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="font-heading text-2xl font-extrabold text-slate-900">{metrics.totalSponsorLeads}</div>
          <span className="text-[10px] text-indigo-600 font-bold">342 Pipeline Leads</span>
        </div>

        {/* 5. Sponsorship Value */}
        <div className="saas-card p-4 rounded-2xl space-y-1">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider">Sponsor Value</span>
            <DollarSign className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="font-heading text-2xl font-extrabold text-slate-900">₹48.5L</div>
          <span className="text-[10px] text-emerald-600 font-bold">₹31.5L Confirmed</span>
        </div>

        {/* 6. GrowGlobal Revenue */}
        <div className="saas-card p-4 rounded-2xl space-y-1">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider">GG Revenue</span>
            <TrendingUp className="w-4 h-4 text-[#4F46E5]" />
          </div>
          <div className="font-heading text-2xl font-extrabold text-indigo-600">₹8.6L</div>
          <span className="text-[10px] text-indigo-600 font-bold">+24.5% MoM</span>
        </div>

        {/* 7. WhatsApp Users */}
        <div className="saas-card p-4 rounded-2xl space-y-1">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider">WhatsApp</span>
            <MessageSquare className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="font-heading text-2xl font-extrabold text-slate-900">42,850</div>
          <span className="text-[10px] text-emerald-600 font-bold">Unique Users</span>
        </div>

        {/* 8. QR Scans */}
        <div className="saas-card p-4 rounded-2xl space-y-1">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider">QR Scans</span>
            <QrCode className="w-4 h-4 text-rose-600" />
          </div>
          <div className="font-heading text-2xl font-extrabold text-slate-900">76,420</div>
          <span className="text-[10px] text-rose-600 font-bold">Pandal Scans</span>
        </div>

      </div>

      {/* 🔥 TODAY'S ACTION CENTRE SECTION */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-3 h-3 rounded-full bg-rose-600 animate-ping"></div>
            <h2 className="font-heading text-2xl font-black text-slate-900">
              🔥 Today's Action Centre
            </h2>
          </div>
          <span className="text-xs text-slate-500 font-medium">Click any card to open action workflow</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          
          {/* Card 1: 12 New Sponsor Leads */}
          <div
            onClick={() => setActionCentreFilter({ type: 'leads', title: '12 New Sponsor Leads', desc: 'Enquiries submitted via WhatsApp and Business Marketplace today.' })}
            className="saas-card p-5 rounded-2xl border-l-4 border-l-indigo-600 cursor-pointer hover:scale-[1.02] transition space-y-2 group"
          >
            <div className="flex justify-between items-center">
              <span className="font-heading text-xl font-extrabold text-slate-900 group-hover:text-indigo-600 transition">
                12 New Sponsor Leads
              </span>
              <span className="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-bold">
                HIGH PRIORITY
              </span>
            </div>
            <p className="text-xs text-slate-500">Requires salesperson assignment & immediate call back.</p>
            <div className="text-xs font-bold text-indigo-600 flex items-center pt-1">
              <span>Review Leads Now</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition" />
            </div>
          </div>

          {/* Card 2: 5 Sponsor Follow-ups Due */}
          <div
            onClick={() => setActionCentreFilter({ type: 'followups', title: '5 Sponsor Follow-ups Due', desc: 'High-value negotiation deals pending sign-off today.' })}
            className="saas-card p-5 rounded-2xl border-l-4 border-l-rose-600 cursor-pointer hover:scale-[1.02] transition space-y-2 group"
          >
            <div className="flex justify-between items-center">
              <span className="font-heading text-xl font-extrabold text-slate-900 group-hover:text-rose-600 transition">
                5 Sponsor Follow-ups Due
              </span>
              <span className="px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 text-[10px] font-bold">
                DUE TODAY
              </span>
            </div>
            <p className="text-xs text-slate-500">Includes ABC Jewellery ₹50k Main Gate deal discussion.</p>
            <div className="text-xs font-bold text-rose-600 flex items-center pt-1">
              <span>View Negotiation Queue</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition" />
            </div>
          </div>

          {/* Card 3: 3 Advertising Campaigns Ending */}
          <div
            onClick={() => setActionCentreFilter({ type: 'campaigns', title: '3 Advertising Campaigns Ending', desc: 'Campaigns expiring this week requiring renewal.' })}
            className="saas-card p-5 rounded-2xl border-l-4 border-l-amber-600 cursor-pointer hover:scale-[1.02] transition space-y-2 group"
          >
            <div className="flex justify-between items-center">
              <span className="font-heading text-xl font-extrabold text-slate-900 group-hover:text-amber-600 transition">
                3 Campaigns Ending
              </span>
              <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 text-[10px] font-bold">
                RENEWAL DUE
              </span>
            </div>
            <p className="text-xs text-slate-500">Local business ads ending. Pitch Puja Partner package upgrades.</p>
            <div className="text-xs font-bold text-amber-600 flex items-center pt-1">
              <span>View Ad Campaigns</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition" />
            </div>
          </div>

          {/* Card 4: 8 Committees Incomplete */}
          <div
            onClick={() => setActionCentreFilter({ type: 'incomplete', title: '8 Committees Incomplete', desc: 'Puja profiles missing theme photos, Bhog schedule, or officer details.' })}
            className="saas-card p-5 rounded-2xl border-l-4 border-l-amber-500 cursor-pointer hover:scale-[1.02] transition space-y-2 group"
          >
            <div className="flex justify-between items-center">
              <span className="font-heading text-xl font-extrabold text-slate-900 group-hover:text-amber-600 transition">
                8 Committees Incomplete
              </span>
              <span className="px-2.5 py-1 rounded-full bg-amber-50 text-amber-700 text-[10px] font-bold">
                ACTION REQUIRED
              </span>
            </div>
            <p className="text-xs text-slate-500">Send automated WhatsApp reminder to Secretaries.</p>
            <div className="text-xs font-bold text-amber-600 flex items-center pt-1">
              <span>Send WhatsApp Reminders</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition" />
            </div>
          </div>

          {/* Card 5: ₹2.4L Available Sponsorship Inventory */}
          <div
            onClick={() => setActiveTab('sponsorship')}
            className="saas-card p-5 rounded-2xl border-l-4 border-l-emerald-600 cursor-pointer hover:scale-[1.02] transition space-y-2 group"
          >
            <div className="flex justify-between items-center">
              <span className="font-heading text-xl font-extrabold text-slate-900 group-hover:text-emerald-600 transition">
                ₹2.4L Available Inventory
              </span>
              <span className="px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[10px] font-bold">
                UNSOLD SPOTS
              </span>
            </div>
            <p className="text-xs text-slate-500">Unsold Main Gate & Stage branding opportunities across City Centre & Benachity.</p>
            <div className="text-xs font-bold text-emerald-600 flex items-center pt-1">
              <span>Browse Inventory</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition" />
            </div>
          </div>

          {/* Card 6: 4,820 WhatsApp Conversations Today */}
          <div
            onClick={() => setActiveTab('whatsapp')}
            className="saas-card p-5 rounded-2xl border-l-4 border-l-indigo-500 cursor-pointer hover:scale-[1.02] transition space-y-2 group"
          >
            <div className="flex justify-between items-center">
              <span className="font-heading text-xl font-extrabold text-slate-900 group-hover:text-indigo-600 transition">
                4,820 WhatsApp Traffic
              </span>
              <span className="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-bold">
                PEAK TRAFFIC
              </span>
            </div>
            <p className="text-xs text-slate-500">1,280 Bhog enquiries & 184 sponsor clicks logged today.</p>
            <div className="text-xs font-bold text-indigo-600 flex items-center pt-1">
              <span>Open Bot Analytics</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition" />
            </div>
          </div>

        </div>
      </div>

      {/* CHARTS ROW */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left 7 Cols: Revenue Growth Chart */}
        <div className="lg:col-span-7 saas-card p-6 rounded-3xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="font-heading text-xl font-extrabold text-slate-900">GrowGlobal Revenue Growth</h3>
              <p className="text-xs text-slate-500">Monthly revenue breakdown across subscriptions, ads & sponsorship fees</p>
            </div>
            <button
              onClick={() => setActiveTab('revenue')}
              className="text-xs font-bold text-indigo-600 hover:underline"
            >
              View Full Revenue →
            </button>
          </div>

          <div className="h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyRevenueData}>
                <defs>
                  <linearGradient id="colorTotal" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="month" stroke="#64748B" fontSize={11} />
                <YAxis stroke="#64748B" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0F172A', color: '#FFF', borderRadius: '12px', fontSize: '12px' }} />
                <Area type="monotone" dataKey="total" name="Total Revenue (₹)" stroke="#4F46E5" fillOpacity={1} fill="url(#colorTotal)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right 5 Cols: WhatsApp Chatbot Menu Engagement */}
        <div className="lg:col-span-5 saas-card p-6 rounded-3xl space-y-4">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="font-heading text-xl font-extrabold text-slate-900">WhatsApp Chatbot Clicks</h3>
            <p className="text-xs text-slate-500">Top visitor menu button interactions logged today</p>
          </div>

          <div className="space-y-3 text-xs font-sans">
            <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
              <span className="font-bold text-slate-800">🍱 Bhog & Anjali Schedule</span>
              <strong className="text-indigo-600 text-sm">1,480 Clicks</strong>
            </div>

            <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
              <span className="font-bold text-slate-800">🛍️ Nearby Business Offers</span>
              <strong className="text-emerald-600 text-sm">1,120 Clicks</strong>
            </div>

            <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
              <span className="font-bold text-slate-800">🤝 Sponsor Our Puja</span>
              <strong className="text-rose-600 text-sm">342 Leads</strong>
            </div>

            <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
              <span className="font-bold text-slate-800">📍 Pandal Location & Directions</span>
              <strong className="text-amber-600 text-sm">890 Clicks</strong>
            </div>
          </div>
        </div>

      </div>

      {/* Action Centre Modal Popup */}
      <ActionCentreModal />

    </div>
  );
};
