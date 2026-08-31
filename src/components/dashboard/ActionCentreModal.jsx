import React from 'react';
import { usePujaConnect } from '../../context/PujaConnectContext';
import { X, Handshake, Calendar, AlertCircle, Building2, Flame, MessageSquare } from 'lucide-react';

export const ActionCentreModal = () => {
  const { actionCentreFilter, setActionCentreFilter, sponsorLeads, committees, setActiveTab, setSelectedCommitteeId } = usePujaConnect();

  if (!actionCentreFilter) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4 font-sans">
      <div className="bg-white rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl space-y-6 max-h-[90vh] overflow-y-auto text-slate-900 border border-slate-200">
        
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold">
              <Flame className="w-5 h-5 fill-rose-600" />
            </div>
            <div>
              <h3 className="font-heading font-extrabold text-xl text-slate-900">
                Action Centre: {actionCentreFilter.title}
              </h3>
              <p className="text-xs text-slate-500">{actionCentreFilter.desc}</p>
            </div>
          </div>

          <button
            onClick={() => setActionCentreFilter(null)}
            className="p-2 rounded-full hover:bg-slate-100 text-slate-500 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Views based on card clicked */}
        {actionCentreFilter.type === 'leads' && (
          <div className="space-y-3 font-sans text-xs">
            <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider block">
              12 NEW SPONSOR ENQUIRIES RECEIVED TODAY
            </span>
            <div className="space-y-2 max-h-96 overflow-y-auto pr-1">
              {sponsorLeads.map(lead => (
                <div key={lead.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-slate-900 text-sm">{lead.businessName}</span>
                    <p className="text-slate-500 text-[11px] mt-0.5">Enquired for: {lead.opportunityTitle} ({lead.committeeName})</p>
                    <span className="text-[10px] text-slate-400">Submitted: {lead.createdDate} | Contact: {lead.phone}</span>
                  </div>
                  <button
                    onClick={() => { setActionCentreFilter(null); setActiveTab('sponsorship'); }}
                    className="px-4 py-2 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs uppercase"
                  >
                    Open Pipeline →
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {actionCentreFilter.type === 'followups' && (
          <div className="space-y-3 font-sans text-xs">
            <span className="text-[10px] font-bold text-rose-600 uppercase tracking-wider block">
              5 SPONSOR FOLLOW-UPS DUE TODAY
            </span>
            <div className="space-y-2">
              {sponsorLeads.filter(l => l.stage === 'NEGOTIATION' || l.stage === 'CONTACTED').map(lead => (
                <div key={lead.id} className="p-4 rounded-2xl bg-rose-50/50 border border-rose-200 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-slate-900 text-sm">{lead.businessName}</span>
                    <p className="text-rose-700 text-[11px] font-medium mt-0.5">Stage: {lead.stage} | Due: {lead.nextFollowup}</p>
                    <span className="text-[10px] text-slate-500">Assigned Salesperson: {lead.assignedTo}</span>
                  </div>
                  <button
                    onClick={() => { setActionCentreFilter(null); setActiveTab('sponsorship'); }}
                    className="px-4 py-2 rounded-full bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs uppercase"
                  >
                    Call Now →
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {actionCentreFilter.type === 'incomplete' && (
          <div className="space-y-3 font-sans text-xs">
            <span className="text-[10px] font-bold text-amber-600 uppercase tracking-wider block">
              8 COMMITTEES WITH INCOMPLETE PROFILES
            </span>
            <div className="space-y-2">
              {committees.filter(c => c.status === 'Pending').map(comm => (
                <div key={comm.id} className="p-4 rounded-2xl bg-amber-50/50 border border-amber-200 flex items-center justify-between">
                  <div>
                    <span className="font-bold text-slate-900 text-sm">{comm.name}</span>
                    <p className="text-amber-800 text-[11px] mt-0.5">Area: {comm.area} | Phone: {comm.phone}</p>
                    <span className="text-[10px] text-slate-500">Missing: Theme Image, Bhog Timings & President Contact</span>
                  </div>
                  <button
                    onClick={() => {
                      setSelectedCommitteeId(comm.id);
                      setActionCentreFilter(null);
                      setActiveTab('committee_detail');
                    }}
                    className="px-4 py-2 rounded-full bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs uppercase"
                  >
                    Edit Profile →
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Fallback default */}
        {actionCentreFilter.type !== 'leads' && actionCentreFilter.type !== 'followups' && actionCentreFilter.type !== 'incomplete' && (
          <div className="py-8 text-center space-y-3 font-sans">
            <p className="text-sm text-slate-600">Viewing detail records for <strong>{actionCentreFilter.title}</strong>.</p>
            <button
              onClick={() => { setActionCentreFilter(null); setActiveTab('sponsorship'); }}
              className="px-6 py-3 rounded-full bg-indigo-600 text-white font-bold text-xs uppercase"
            >
              Open Module View
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
