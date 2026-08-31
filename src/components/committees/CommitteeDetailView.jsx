import React, { useState } from 'react';
import { usePujaConnect } from '../../context/PujaConnectContext';
import { Flame, MapPin, Phone, Mail, Handshake, Calendar, MessageSquare, QrCode, FileText, ArrowLeft, CheckCircle2, Download, Plus, Share2 } from 'lucide-react';

export const CommitteeDetailView = () => {
  const { selectedCommittee, setActiveTab, sponsorLeads, sponsorInventory, events, businesses } = usePujaConnect();
  const [activeSubTab, setActiveSubTab] = useState('overview'); // overview | events | sponsors | leads | offers | whatsapp | qr | reports

  if (!selectedCommittee) return null;

  // Filter linked data for this committee
  const linkedLeads = sponsorLeads.filter(l => l.committeeId === selectedCommittee.id || l.committeeName === selectedCommittee.name);
  const linkedInventory = sponsorInventory.filter(i => i.committeeId === selectedCommittee.id || i.committeeName === selectedCommittee.name);
  const linkedEvents = events.filter(e => e.committeeId === selectedCommittee.id || e.committeeName === selectedCommittee.name);

  return (
    <div className="max-w-[1600px] mx-auto p-4 sm:p-6 space-y-6 font-sans">
      
      {/* Top Navigation Back Button & Status Header */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setActiveTab('committees')}
          className="flex items-center space-x-1.5 text-xs font-bold text-slate-600 hover:text-indigo-600 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>BACK TO COMMITTEE DIRECTORY</span>
        </button>

        <div className="flex items-center space-x-2">
          <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold">
            🟢 ACTIVE PUJA PROFILE
          </span>
          <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 text-xs font-bold">
            Package: {selectedCommittee.package} (₹{selectedCommittee.packagePrice.toLocaleString()})
          </span>
        </div>
      </div>

      {/* Hero Cover & Profile Header Card */}
      <div className="saas-card rounded-3xl overflow-hidden shadow-xl border border-slate-200">
        <div className="h-48 sm:h-64 relative overflow-hidden bg-slate-900">
          <img
            src={selectedCommittee.coverImage}
            alt={selectedCommittee.name}
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>

          {/* Profile Overlay */}
          <div className="absolute bottom-6 left-6 right-6 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 text-white">
            <div className="space-y-1">
              <div className="flex items-center space-x-2 text-indigo-300 text-xs font-bold uppercase tracking-wider">
                <MapPin className="w-4 h-4 text-indigo-400" />
                <span>{selectedCommittee.area}, Durgapur • {selectedCommittee.pujaType}</span>
              </div>
              <h1 className="font-heading text-2xl sm:text-4xl font-extrabold text-white">
                {selectedCommittee.name}
              </h1>
              <p className="text-xs sm:text-sm text-slate-300 italic max-w-2xl">
                Theme: "{selectedCommittee.theme}"
              </p>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={() => setActiveTab('public_landing')}
                className="px-4 py-2 rounded-full bg-white text-slate-900 font-bold text-xs hover:bg-indigo-50 transition shadow"
              >
                PUBLIC VISITOR PAGE
              </button>
            </div>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white border-t border-slate-100 p-3 flex items-center space-x-2 overflow-x-auto text-xs font-bold uppercase tracking-wider">
          {[
            { id: 'overview', label: 'Overview', icon: Flame },
            { id: 'events', label: `Events (${linkedEvents.length})`, icon: Calendar },
            { id: 'sponsors', label: `Sponsors (${selectedCommittee.sponsorsCount})`, icon: Handshake },
            { id: 'leads', label: `Sponsor Leads (${linkedLeads.length})`, icon: Handshake },
            { id: 'offers', label: 'Business Offers', icon: Store },
            { id: 'whatsapp', label: 'WhatsApp Bot', icon: MessageSquare },
            { id: 'qr', label: 'QR Analytics', icon: QrCode },
            { id: 'reports', label: 'Reports', icon: FileText }
          ].map(t => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setActiveSubTab(t.id)}
                className={`flex items-center space-x-1.5 px-4 py-2 rounded-full whitespace-nowrap transition ${
                  activeSubTab === t.id ? 'bg-indigo-600 text-white' : 'bg-slate-50 text-slate-600 hover:text-slate-900'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{t.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: OVERVIEW */}
      {activeSubTab === 'overview' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8 space-y-6">
            <div className="saas-card p-6 rounded-3xl space-y-4">
              <h3 className="font-heading text-xl font-extrabold text-slate-900">Puja Schedule & Timings</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-sans">
                <div className="p-3 bg-slate-50 rounded-xl">
                  <span className="text-slate-400 block uppercase font-bold text-[10px]">Start Date</span>
                  <strong className="text-slate-900">{selectedCommittee.startDate}</strong>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl">
                  <span className="text-slate-400 block uppercase font-bold text-[10px]">End Date</span>
                  <strong className="text-slate-900">{selectedCommittee.endDate}</strong>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl">
                  <span className="text-slate-400 block uppercase font-bold text-[10px]">Maha Anjali Time</span>
                  <strong className="text-indigo-600">{selectedCommittee.anjaliTime}</strong>
                </div>
                <div className="p-3 bg-slate-50 rounded-xl">
                  <span className="text-slate-400 block uppercase font-bold text-[10px]">Bhog Distribution</span>
                  <strong className="text-emerald-600">{selectedCommittee.bhogTime}</strong>
                </div>
              </div>
            </div>

            <div className="saas-card p-6 rounded-3xl space-y-3">
              <h3 className="font-heading text-xl font-extrabold text-slate-900">Office Bearers & Contacts</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
                <div className="p-4 bg-slate-50 rounded-2xl">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">President</span>
                  <strong className="text-slate-900 text-sm">{selectedCommittee.president}</strong>
                </div>
                <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-2xl">
                  <span className="text-[10px] text-indigo-600 uppercase font-bold block">Secretary (Primary)</span>
                  <strong className="text-indigo-950 text-sm">{selectedCommittee.secretary}</strong>
                  <div className="text-indigo-700 mt-1 font-mono">{selectedCommittee.phone}</div>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl">
                  <span className="text-[10px] text-slate-400 uppercase font-bold block">Treasurer</span>
                  <strong className="text-slate-900 text-sm">{selectedCommittee.treasurer}</strong>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="saas-card p-6 rounded-3xl space-y-4">
              <h3 className="font-heading text-xl font-extrabold text-slate-900">Digital Impact Stats</h3>
              <div className="space-y-3 text-xs">
                <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
                  <span>WhatsApp Conversations:</span>
                  <strong className="text-indigo-600 text-sm">{selectedCommittee.whatsappUsers.toLocaleString()}</strong>
                </div>
                <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
                  <span>QR Scans at Pandal:</span>
                  <strong className="text-slate-900 text-sm">{selectedCommittee.qrScans.toLocaleString()}</strong>
                </div>
                <div className="flex justify-between items-center p-3 bg-slate-50 rounded-xl">
                  <span>Sponsorship Generated:</span>
                  <strong className="text-emerald-600 text-sm">₹{selectedCommittee.sponsorValue.toLocaleString()}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: EVENTS */}
      {activeSubTab === 'events' && (
        <div className="saas-card p-6 rounded-3xl space-y-4">
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <h3 className="font-heading text-xl font-extrabold text-slate-900">Puja Cultural & Ritual Events</h3>
            <button onClick={() => setActiveTab('events')} className="px-4 py-2 rounded-full bg-indigo-600 text-white font-bold text-xs uppercase">
              + Add Event
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            {linkedEvents.map(evt => (
              <div key={evt.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                <span className="text-[10px] text-indigo-600 font-bold uppercase">{evt.date} • {evt.startTime}</span>
                <h4 className="font-bold text-sm text-slate-900">{evt.eventName}</h4>
                <p className="text-slate-500 text-[11px]">{evt.description}</p>
                <div className="pt-2 text-rose-600 font-bold">Sponsored by: {evt.sponsorName}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: SPONSORS */}
      {activeSubTab === 'sponsors' && (
        <div className="saas-card p-6 rounded-3xl space-y-4 font-sans text-xs">
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <h3 className="font-heading text-xl font-extrabold text-slate-900">Confirmed Sponsors ({selectedCommittee.sponsorsCount})</h3>
            <span className="text-emerald-600 font-extrabold text-lg">Total ₹{selectedCommittee.sponsorValue.toLocaleString()}</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {linkedInventory.filter(i => i.availability === 'Booked').map(sp => (
              <div key={sp.id} className="p-4 bg-emerald-50/60 rounded-2xl border border-emerald-200 space-y-2">
                <span className="text-[10px] text-emerald-800 font-bold uppercase">{sp.category}</span>
                <h4 className="font-bold text-sm text-slate-900">{sp.title}</h4>
                <div className="text-emerald-900 font-bold">Sponsor: {sp.bookedBy}</div>
                <div className="text-slate-600 font-extrabold text-sm">Value: ₹{sp.price.toLocaleString()}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 4: SPONSOR LEADS */}
      {activeSubTab === 'leads' && (
        <div className="saas-card p-6 rounded-3xl space-y-4 text-xs">
          <div className="flex justify-between items-center border-b border-slate-100 pb-3">
            <h3 className="font-heading text-xl font-extrabold text-slate-900">Sponsor Leads Pipeline</h3>
            <button onClick={() => setActiveTab('sponsorship')} className="text-indigo-600 font-bold">
              View All Leads →
            </button>
          </div>

          <div className="space-y-2">
            {linkedLeads.map(l => (
              <div key={l.id} className="p-3 bg-slate-50 rounded-xl flex items-center justify-between">
                <div>
                  <div className="font-bold text-slate-900 text-sm">{l.businessName}</div>
                  <div className="text-slate-500 text-[11px]">{l.opportunityTitle} • ₹{l.amount.toLocaleString()}</div>
                </div>
                <span className="px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 font-bold text-[10px]">
                  {l.stage}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 6: WHATSAPP */}
      {activeSubTab === 'whatsapp' && (
        <div className="saas-card p-6 rounded-3xl space-y-4">
          <div className="border-b border-slate-100 pb-3">
            <h3 className="font-heading text-xl font-extrabold text-slate-900">WhatsApp Chatbot Configurations</h3>
          </div>
          <p className="text-xs text-slate-600">Visitors scan QR code at {selectedCommittee.name} pandal to automatically receive timetables, Bhog schedule, sponsor offers, and donation links.</p>
          <button onClick={() => setActiveTab('whatsapp')} className="px-6 py-3 rounded-full bg-emerald-600 text-white font-bold text-xs uppercase">
            LAUNCH WHATSAPP BOT SIMULATOR
          </button>
        </div>
      )}

    </div>
  );
};
