import React from 'react';
import { usePujaConnect } from '../../context/PujaConnectContext';
import { MessageSquare, Users, HelpCircle, QrCode, BarChart3, TrendingUp, Clock } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar } from 'recharts';

export const PujaBotAnalytics = () => {
  const { selectedCommittee } = usePujaConnect();

  const conversationTrendData = [
    { day: "Oct 15", conversations: 120, questions: 280 },
    { day: "Oct 16", conversations: 240, questions: 510 },
    { day: "Oct 17 (Saptami)", conversations: 420, questions: 980 },
    { day: "Oct 18 (Ashtami)", conversations: 890, questions: 1840 },
    { day: "Oct 19 (Navami)", conversations: 640, questions: 1420 },
    { day: "Oct 20 (Dashami)", conversations: 310, questions: 720 }
  ];

  const categoryBreakdownData = [
    { category: "Anjali Timings", count: 1120 },
    { category: "Bhog Schedule", count: 840 },
    { category: "Cultural Events", count: 580 },
    { category: "Parking Info", count: 340 },
    { category: "Location & Directions", count: 290 },
    { category: "Emergency Contacts", count: 120 }
  ];

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header Bar */}
      <div className="flex justify-between items-center border-b border-slate-200 pb-4">
        <div>
          <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider block font-heading">CHATBOT METRICS</span>
          <h2 className="font-heading text-2xl font-extrabold text-slate-900">
            Chatbot Analytics & Engagement
          </h2>
          <p className="text-xs text-slate-500 mt-1">Detailed visitor question trends & peak usage analytics for {selectedCommittee.name}</p>
        </div>
      </div>

      {/* KPI Cards Ribbon */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-sans">
        <div className="saas-card p-4 rounded-2xl border-l-4 border-l-indigo-600">
          <span className="text-slate-400 font-bold uppercase text-[10px] block">TOTAL CONVERSATIONS</span>
          <strong className="font-heading text-2xl font-extrabold text-slate-900">{selectedCommittee.totalConversations.toLocaleString()}</strong>
        </div>

        <div className="saas-card p-4 rounded-2xl border-l-4 border-l-emerald-600">
          <span className="text-slate-400 font-bold uppercase text-[10px] block">UNIQUE VISITORS</span>
          <strong className="font-heading text-2xl font-extrabold text-emerald-600">{selectedCommittee.uniqueVisitors.toLocaleString()}</strong>
        </div>

        <div className="saas-card p-4 rounded-2xl border-l-4 border-l-amber-600">
          <span className="text-slate-400 font-bold uppercase text-[10px] block">QUESTIONS ASKED</span>
          <strong className="font-heading text-2xl font-extrabold text-amber-600">{selectedCommittee.questionsAsked.toLocaleString()}</strong>
        </div>

        <div className="saas-card p-4 rounded-2xl border-l-4 border-l-rose-600">
          <span className="text-slate-400 font-bold uppercase text-[10px] block">MOST ASKED QUESTION</span>
          <strong className="font-heading text-base font-extrabold text-rose-600 truncate block mt-1">"{selectedCommittee.mostAskedQuestion}"</strong>
        </div>
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left 7 Cols: Conversations by Day */}
        <div className="lg:col-span-7 saas-card p-6 rounded-3xl space-y-4">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="font-heading text-xl font-extrabold text-slate-900">Conversations & Questions by Day</h3>
            <p className="text-xs text-slate-500">Visitor volume during Puja days</p>
          </div>

          <div className="h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={conversationTrendData}>
                <defs>
                  <linearGradient id="colorConv" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis dataKey="day" stroke="#64748B" fontSize={11} />
                <YAxis stroke="#64748B" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0F172A', color: '#FFF', borderRadius: '12px', fontSize: '12px' }} />
                <Area type="monotone" dataKey="conversations" name="Conversations" stroke="#4F46E5" fillOpacity={1} fill="url(#colorConv)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Right 5 Cols: Questions by Category */}
        <div className="lg:col-span-5 saas-card p-6 rounded-3xl space-y-4">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="font-heading text-xl font-extrabold text-slate-900">Questions by Category</h3>
            <p className="text-xs text-slate-500">Top topic distribution asked by visitors</p>
          </div>

          <div className="h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryBreakdownData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                <XAxis type="number" stroke="#64748B" fontSize={11} />
                <YAxis dataKey="category" type="category" stroke="#64748B" fontSize={10} width={110} />
                <Tooltip contentStyle={{ backgroundColor: '#0F172A', color: '#FFF', borderRadius: '12px', fontSize: '12px' }} />
                <Bar dataKey="count" name="Questions Count" fill="#E11D48" radius={[0, 8, 8, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

      </div>

    </div>
  );
};
