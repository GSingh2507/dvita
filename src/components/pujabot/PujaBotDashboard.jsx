import React from 'react';
import { usePujaConnect } from '../../context/PujaConnectContext';
import { Flame, MessageSquare, Users, HelpCircle, QrCode, TrendingUp, Sparkles, Plus, AlertCircle, Calendar, Heart, Utensils, Eye, Printer, ArrowRight } from 'lucide-react';

export const PujaBotDashboard = () => {
  const { selectedCommittee, unansweredQuestions, setActiveTab } = usePujaConnect();

  return (
    <div className="max-w-[1600px] mx-auto p-4 sm:p-6 space-y-8 font-sans">
      
      {/* Header Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-8 rounded-3xl shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden">
        <div className="space-y-2 relative z-10">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
            <span>OFFICIAL PUJA CHATBOT CONTROL CENTER</span>
          </div>

          <h1 className="font-heading text-3xl sm:text-4xl font-black text-white">
            Welcome to Your Puja Dashboard 🪔
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xl">
            Managing chatbot knowledge base, schedule, Anjali & Bhog information for <strong>{selectedCommittee.name}</strong> ({selectedCommittee.area}, Durgapur).
          </p>
        </div>

        {/* Quick Action Shortcuts */}
        <div className="flex flex-wrap items-center gap-3 relative z-10">
          <button
            onClick={() => setActiveTab('schedule')}
            className="px-4 py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs uppercase tracking-wider transition shadow-lg flex items-center space-x-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>ADD EVENT SCHEDULE</span>
          </button>

          <button
            onClick={() => setActiveTab('faqs')}
            className="px-4 py-2.5 rounded-full bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs uppercase tracking-wider transition shadow-lg flex items-center space-x-1.5"
          >
            <Plus className="w-4 h-4" />
            <span>ADD FAQ</span>
          </button>

          <button
            onClick={() => setActiveTab('public_chatbot')}
            className="px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs uppercase tracking-wider transition flex items-center space-x-1.5"
          >
            <Eye className="w-4 h-4 text-indigo-300" />
            <span>TEST CHATBOT</span>
          </button>
        </div>
      </div>

      {/* 6 TOP KPI CARDS GRID */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        
        {/* 1. Total Conversations */}
        <div className="saas-card p-4 rounded-2xl space-y-1 border-l-4 border-l-indigo-600">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider">Conversations</span>
            <MessageSquare className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="font-heading text-2xl font-extrabold text-slate-900">{selectedCommittee.totalConversations.toLocaleString()}</div>
          <span className="text-[10px] text-emerald-600 font-bold">+18% Today</span>
        </div>

        {/* 2. Unique Visitors */}
        <div className="saas-card p-4 rounded-2xl space-y-1 border-l-4 border-l-emerald-600">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider">Unique Visitors</span>
            <Users className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="font-heading text-2xl font-extrabold text-slate-900">{selectedCommittee.uniqueVisitors.toLocaleString()}</div>
          <span className="text-[10px] text-emerald-600 font-bold">Verified Scans</span>
        </div>

        {/* 3. Questions Asked */}
        <div className="saas-card p-4 rounded-2xl space-y-1 border-l-4 border-l-amber-600">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider">Questions Asked</span>
            <HelpCircle className="w-4 h-4 text-amber-600" />
          </div>
          <div className="font-heading text-2xl font-extrabold text-slate-900">{selectedCommittee.questionsAsked.toLocaleString()}</div>
          <span className="text-[10px] text-amber-600 font-bold">98% Auto-Answered</span>
        </div>

        {/* 4. QR Scans */}
        <div className="saas-card p-4 rounded-2xl space-y-1 border-l-4 border-l-rose-600">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider">QR Scans</span>
            <QrCode className="w-4 h-4 text-rose-600" />
          </div>
          <div className="font-heading text-2xl font-extrabold text-slate-900">{selectedCommittee.qrScans.toLocaleString()}</div>
          <span className="text-[10px] text-rose-600 font-bold">Pandal Touches</span>
        </div>

        {/* 5. Today's Conversations */}
        <div className="saas-card p-4 rounded-2xl space-y-1 border-l-4 border-l-indigo-500">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider">Today's Traffic</span>
            <TrendingUp className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="font-heading text-2xl font-extrabold text-indigo-600">{selectedCommittee.todayConversations}</div>
          <span className="text-[10px] text-slate-500">Active Peak Hours</span>
        </div>

        {/* 6. Most Asked Question */}
        <div className="saas-card p-4 rounded-2xl space-y-1 border-l-4 border-l-amber-500">
          <div className="flex justify-between items-center text-slate-400">
            <span className="text-[10px] font-bold uppercase tracking-wider">Top Question</span>
            <Flame className="w-4 h-4 text-amber-500" />
          </div>
          <div className="font-heading text-sm font-extrabold text-slate-900 truncate mt-1">"{selectedCommittee.mostAskedQuestion}"</div>
          <span className="text-[10px] text-indigo-600 font-bold">1,120 Devotees</span>
        </div>

      </div>

      {/* QUICK MANAGEMENT TILES GRID */}
      <div className="space-y-4">
        <h2 className="font-heading text-2xl font-black text-slate-900">
          ⚡ Quick Management & Knowledge Base
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 font-sans text-xs">
          
          {/* Tile 1: Puja Profile */}
          <div
            onClick={() => setActiveTab('profile')}
            className="saas-card p-6 rounded-3xl cursor-pointer hover:scale-[1.02] transition space-y-3 group border border-slate-200"
          >
            <div className="flex justify-between items-center">
              <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <Flame className="w-5 h-5 fill-indigo-600" />
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase">EDITABLE PROFILE</span>
            </div>
            <div>
              <h3 className="font-heading font-extrabold text-lg text-slate-900 group-hover:text-indigo-600 transition">
                Puja Profile & Info
              </h3>
              <p className="text-slate-500 text-xs mt-0.5">Edit committee name, area, theme, Google Maps link & phone numbers.</p>
            </div>
            <div className="text-indigo-600 font-bold flex items-center pt-2">
              <span>Manage Profile</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition" />
            </div>
          </div>

          {/* Tile 2: Event Schedule */}
          <div
            onClick={() => setActiveTab('schedule')}
            className="saas-card p-6 rounded-3xl cursor-pointer hover:scale-[1.02] transition space-y-3 group border border-slate-200"
          >
            <div className="flex justify-between items-center">
              <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center">
                <Calendar className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold text-rose-600 uppercase">CULTURAL EVENTS</span>
            </div>
            <div>
              <h3 className="font-heading font-extrabold text-lg text-slate-900 group-hover:text-rose-600 transition">
                Event Schedule Manager
              </h3>
              <p className="text-slate-500 text-xs mt-0.5">Add & edit Saptami Anjali, Dhunuchi Dance, Sandhyarati & Baul Sangeet.</p>
            </div>
            <div className="text-rose-600 font-bold flex items-center pt-2">
              <span>Manage Schedule</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition" />
            </div>
          </div>

          {/* Tile 3: Anjali & Bhog */}
          <div
            onClick={() => setActiveTab('anjali')}
            className="saas-card p-6 rounded-3xl cursor-pointer hover:scale-[1.02] transition space-y-3 group border border-slate-200"
          >
            <div className="flex justify-between items-center">
              <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <Utensils className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold text-emerald-600 uppercase">DEVOTEES SERVICES</span>
            </div>
            <div>
              <h3 className="font-heading font-extrabold text-lg text-slate-900 group-hover:text-emerald-600 transition">
                Anjali & Bhog Timings
              </h3>
              <p className="text-slate-500 text-xs mt-0.5">Update Ashtami Anjali schedule, Bhog coupon rules & dining location.</p>
            </div>
            <div className="text-emerald-600 font-bold flex items-center pt-2">
              <span>Manage Anjali & Bhog</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition" />
            </div>
          </div>

          {/* Tile 4: Unanswered Questions Queue */}
          <div
            onClick={() => setActiveTab('unanswered')}
            className="saas-card p-6 rounded-3xl cursor-pointer hover:scale-[1.02] transition space-y-3 group border-l-4 border-l-rose-600"
          >
            <div className="flex justify-between items-center">
              <div className="w-10 h-10 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center">
                <AlertCircle className="w-5 h-5" />
              </div>
              <span className="px-2 py-0.5 rounded-full bg-rose-600 text-white font-bold text-[10px]">
                {unansweredQuestions.length} NEED ATTENTION
              </span>
            </div>
            <div>
              <h3 className="font-heading font-extrabold text-lg text-slate-900 group-hover:text-rose-600 transition">
                Unanswered Questions Queue
              </h3>
              <p className="text-slate-500 text-xs mt-0.5">View visitor questions the bot couldn't answer and click 1-click to add to FAQ!</p>
            </div>
            <div className="text-rose-600 font-bold flex items-center pt-2">
              <span>Review Unanswered Questions</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition" />
            </div>
          </div>

          {/* Tile 5: QR Code Campaign */}
          <div
            onClick={() => setActiveTab('qr_code')}
            className="saas-card p-6 rounded-3xl cursor-pointer hover:scale-[1.02] transition space-y-3 group border border-slate-200"
          >
            <div className="flex justify-between items-center">
              <div className="w-10 h-10 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center">
                <QrCode className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold text-indigo-600 uppercase">PRINT & DOWNLOAD</span>
            </div>
            <div>
              <h3 className="font-heading font-extrabold text-lg text-slate-900 group-hover:text-indigo-600 transition">
                Pandal QR Code Manager
              </h3>
              <p className="text-slate-500 text-xs mt-0.5">Generate printable QR posters for Main Gate, Pandal, and Posters.</p>
            </div>
            <div className="text-indigo-600 font-bold flex items-center pt-2">
              <span>Print / Download QR</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition" />
            </div>
          </div>

          {/* Tile 6: Visitor Chatbot Simulator */}
          <div
            onClick={() => setActiveTab('chatbot_simulator')}
            className="saas-card p-6 rounded-3xl cursor-pointer hover:scale-[1.02] transition space-y-3 group border border-slate-200"
          >
            <div className="flex justify-between items-center">
              <div className="w-10 h-10 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                <MessageSquare className="w-5 h-5" />
              </div>
              <span className="text-[10px] font-bold text-emerald-600 uppercase">TEST BOT</span>
            </div>
            <div>
              <h3 className="font-heading font-extrabold text-lg text-slate-900 group-hover:text-emerald-600 transition">
                Visitor Chatbot Simulator
              </h3>
              <p className="text-slate-500 text-xs mt-0.5">Test Bengali & English bot responses live inside simulated mobile window.</p>
            </div>
            <div className="text-emerald-600 font-bold flex items-center pt-2">
              <span>Launch Simulator</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1 group-hover:translate-x-1 transition" />
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};
