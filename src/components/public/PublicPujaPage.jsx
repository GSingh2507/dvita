import React from 'react';
import { usePujaConnect } from '../../context/PujaConnectContext';
import { Flame, MapPin, Calendar, Clock, MessageSquare, Handshake, Heart, Store, Share2, Sparkles, Navigation } from 'lucide-react';

export const PublicPujaPage = () => {
  const { selectedCommittee, events, sponsorInventory, businesses, setActiveTab } = usePujaConnect();

  const linkedEvents = events.filter(e => e.committeeId === selectedCommittee.id || e.committeeName === selectedCommittee.name);

  return (
    <div className="min-h-screen bg-slate-900 text-white font-sans pb-24 selection:bg-[#E11D48] selection:text-white relative">
      
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-rose-950 via-slate-950 to-indigo-950 p-4 border-b border-white/10 flex justify-between items-center text-xs">
        <div className="flex items-center space-x-2">
          <Flame className="w-5 h-5 fill-amber-300 text-amber-300 animate-pulse" />
          <span className="font-heading font-extrabold text-sm text-white">GrowGlobal Puja Connect 2026</span>
        </div>

        <button
          onClick={() => setActiveTab('dashboard')}
          className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-bold text-[11px] transition"
        >
          BACK TO ADMIN DASHBOARD
        </button>
      </div>

      {/* Hero Header */}
      <div className="relative h-80 sm:h-96 overflow-hidden">
        <img src={selectedCommittee.coverImage} alt="" className="w-full h-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>

        <div className="absolute bottom-6 left-4 right-4 max-w-4xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-rose-600/80 backdrop-blur-md text-white text-xs font-extrabold uppercase">
            <Flame className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
            <span>{selectedCommittee.pujaType} • {selectedCommittee.area}, Durgapur</span>
          </div>

          <h1 className="font-heading text-3xl sm:text-5xl font-black text-white leading-tight">
            {selectedCommittee.name}
          </h1>

          <p className="text-xs sm:text-sm text-amber-200 font-medium italic">
            Theme: "{selectedCommittee.theme}"
          </p>

          {/* Countdown Pill */}
          <div className="pt-2 flex flex-wrap gap-2 text-xs font-mono">
            <span className="px-3 py-1 rounded-xl bg-slate-900/90 border border-slate-700 text-amber-300 font-bold">
              ⏳ 45 DAYS TO MAHA SASTHI
            </span>
          </div>
        </div>
      </div>

      {/* Main Content Stage */}
      <div className="max-w-4xl mx-auto px-4 py-8 space-y-8 text-xs font-sans">
        
        {/* Quick Action Floating Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <button
            onClick={() => setActiveTab('whatsapp')}
            className="p-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition flex items-center justify-center space-x-2 shadow-lg"
          >
            <MessageSquare className="w-4 h-4" />
            <span>ASK ON WHATSAPP</span>
          </button>

          <button
            onClick={() => alert(`Opening Google Maps for ${selectedCommittee.address}`)}
            className="p-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition flex items-center justify-center space-x-2 shadow-lg"
          >
            <Navigation className="w-4 h-4" />
            <span>GET DIRECTIONS</span>
          </button>

          <button
            onClick={() => setActiveTab('whatsapp')}
            className="p-3.5 rounded-2xl bg-amber-600 hover:bg-amber-500 text-white font-bold transition flex items-center justify-center space-x-2 shadow-lg"
          >
            <Handshake className="w-4 h-4" />
            <span>SPONSOR PUJA</span>
          </button>

          <button
            onClick={() => setActiveTab('whatsapp')}
            className="p-3.5 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-bold transition flex items-center justify-center space-x-2 shadow-lg"
          >
            <Heart className="w-4 h-4 fill-white" />
            <span>DONATE ONLINE</span>
          </button>
        </div>

        {/* Timings Card */}
        <div className="bg-slate-800/80 border border-slate-700 p-6 rounded-3xl space-y-4 shadow-xl">
          <h2 className="font-heading text-xl font-extrabold text-white flex items-center space-x-2">
            <Clock className="w-5 h-5 text-indigo-400" />
            <span>Maha Anjali & Bhog Timings</span>
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 bg-slate-900/90 rounded-2xl border border-slate-700 space-y-1">
              <span className="text-[10px] text-indigo-300 font-bold uppercase block">Maha Ashtami Anjali</span>
              <strong className="text-base text-white font-heading">{selectedCommittee.anjaliTime}</strong>
              <p className="text-[11px] text-slate-400">Devotees are requested to arrive 15 mins prior in traditional attire.</p>
            </div>

            <div className="p-4 bg-slate-900/90 rounded-2xl border border-slate-700 space-y-1">
              <span className="text-[10px] text-emerald-300 font-bold uppercase block">Grand Bhog Distribution</span>
              <strong className="text-base text-white font-heading">{selectedCommittee.bhogTime}</strong>
              <p className="text-[11px] text-slate-400">Bhog coupons available at pandal office & via WhatsApp.</p>
            </div>
          </div>
        </div>

        {/* Cultural Events Schedule */}
        <div className="space-y-4">
          <h2 className="font-heading text-xl font-extrabold text-white">🎭 Festival Cultural Events</h2>
          
          <div className="space-y-3">
            {linkedEvents.map(evt => (
              <div key={evt.id} className="p-5 bg-slate-800/90 border border-slate-700 rounded-3xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <span className="px-2.5 py-0.5 rounded-full bg-rose-600/30 text-rose-300 text-[10px] font-bold uppercase">
                    📅 {evt.date} • {evt.startTime}
                  </span>
                  <h3 className="font-heading text-lg font-bold text-white">{evt.eventName}</h3>
                  <p className="text-slate-400 text-xs">{evt.description}</p>
                </div>

                <div className="px-3 py-1.5 rounded-2xl bg-slate-900 text-rose-300 font-bold text-xs shrink-0 border border-rose-950">
                  Powered by {evt.sponsorName}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
