import React, { useState } from 'react';
import { usePujaConnect } from '../../context/PujaConnectContext';
import { SponsorInventory } from './SponsorInventory';
import { Handshake, Plus, ArrowRight, DollarSign, Building2, User, Phone, CheckCircle2, AlertCircle } from 'lucide-react';

export const SponsorPipeline = () => {
  const { sponsorLeads, updateSponsorLeadStage, addSponsorLead, committees } = usePujaConnect();
  const [activeSubTab, setActiveSubTab] = useState('kanban'); // 'kanban' | 'inventory'
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const [newLeadForm, setNewLeadForm] = useState({
    businessName: "",
    contactPerson: "",
    phone: "+91 ",
    committeeId: committees[0]?.id || 'puj-001',
    committeeName: committees[0]?.name || 'City Centre Sarbojanin Durga Puja',
    opportunityTitle: "Main Gate Sponsor",
    amount: 50000,
    assignedTo: "Rahul Sharma (Sales Exec)"
  });

  const stages = [
    { key: 'NEW', label: '1. NEW', bg: 'bg-amber-50 text-amber-800 border-amber-200', bar: 'bg-amber-500' },
    { key: 'CONTACTED', label: '2. CONTACTED', bg: 'bg-blue-50 text-blue-800 border-blue-200', bar: 'bg-blue-500' },
    { key: 'PROPOSAL SENT', label: '3. PROPOSAL SENT', bg: 'bg-purple-50 text-purple-800 border-purple-200', bar: 'bg-purple-500' },
    { key: 'NEGOTIATION', label: '4. NEGOTIATION', bg: 'bg-orange-50 text-orange-800 border-orange-200', bar: 'bg-orange-500' },
    { key: 'CONFIRMED', label: '5. CONFIRMED', bg: 'bg-emerald-50 text-emerald-800 border-emerald-200', bar: 'bg-emerald-500' }
  ];

  const handleAddSubmit = (e) => {
    e.preventDefault();
    const comm = committees.find(c => c.id === newLeadForm.committeeId);
    addSponsorLead({
      ...newLeadForm,
      committeeName: comm ? comm.name : newLeadForm.committeeName
    });
    setIsAddModalOpen(false);
  };

  const totalPipelineValue = sponsorLeads.reduce((sum, l) => sum + Number(l.amount), 0);
  const confirmedValue = sponsorLeads.filter(l => l.stage === 'CONFIRMED').reduce((sum, l) => sum + Number(l.amount), 0);

  return (
    <div className="max-w-[1600px] mx-auto p-4 sm:p-6 space-y-6 font-sans">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-4 gap-4">
        <div>
          <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider block">SPONSORSHIP ENGINE</span>
          <h1 className="font-heading text-3xl font-extrabold text-slate-900">
            Sponsorship Management & Pipeline
          </h1>
          <p className="text-xs text-slate-500 mt-1">Manage sponsor enquiries, pipeline stages & committee branding opportunities</p>
        </div>

        <div className="flex items-center space-x-3">
          <div className="flex items-center bg-slate-100 p-1 rounded-full text-xs font-bold uppercase">
            <button
              onClick={() => setActiveSubTab('kanban')}
              className={`px-4 py-2 rounded-full transition ${activeSubTab === 'kanban' ? 'bg-indigo-600 text-white shadow' : 'text-slate-600 hover:text-slate-900'}`}
            >
              Kanban Pipeline
            </button>
            <button
              onClick={() => setActiveSubTab('inventory')}
              className={`px-4 py-2 rounded-full transition ${activeSubTab === 'inventory' ? 'bg-indigo-600 text-white shadow' : 'text-slate-600 hover:text-slate-900'}`}
            >
              Sponsor Inventory
            </button>
          </div>

          <button
            onClick={() => setIsAddModalOpen(true)}
            className="px-5 py-2.5 rounded-full bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs uppercase tracking-wider transition shadow-lg flex items-center space-x-1.5 shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>ADD SPONSOR LEAD</span>
          </button>
        </div>
      </div>

      {/* KPI Ribbon */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs font-sans">
        <div className="saas-card p-4 rounded-2xl border-l-4 border-l-indigo-600">
          <span className="text-slate-400 font-bold uppercase text-[10px] block">TOTAL LEADS</span>
          <strong className="font-heading text-2xl font-extrabold text-slate-900">{sponsorLeads.length} Leads</strong>
        </div>
        <div className="saas-card p-4 rounded-2xl border-l-4 border-l-orange-500">
          <span className="text-slate-400 font-bold uppercase text-[10px] block">IN NEGOTIATION</span>
          <strong className="font-heading text-2xl font-extrabold text-orange-600">
            {sponsorLeads.filter(l => l.stage === 'NEGOTIATION').length} Deals
          </strong>
        </div>
        <div className="saas-card p-4 rounded-2xl border-l-4 border-l-emerald-600">
          <span className="text-slate-400 font-bold uppercase text-[10px] block">CONFIRMED VALUE</span>
          <strong className="font-heading text-2xl font-extrabold text-emerald-600">₹{confirmedValue.toLocaleString()}</strong>
        </div>
        <div className="saas-card p-4 rounded-2xl border-l-4 border-l-indigo-500">
          <span className="text-slate-400 font-bold uppercase text-[10px] block">TOTAL PIPELINE VALUE</span>
          <strong className="font-heading text-2xl font-extrabold text-indigo-600">₹{totalPipelineValue.toLocaleString()}</strong>
        </div>
      </div>

      {activeSubTab === 'inventory' ? (
        <SponsorInventory />
      ) : (
        /* KANBAN BOARD STAGE COLUMNS */
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 items-start font-sans text-xs">
          {stages.map(stage => {
            const stageLeads = sponsorLeads.filter(l => l.stage === stage.key);
            const stageSum = stageLeads.reduce((sum, l) => sum + Number(l.amount), 0);

            return (
              <div key={stage.key} className="bg-slate-100/70 p-3 rounded-2xl border border-slate-200 space-y-3 min-h-[500px]">
                
                {/* Column Header */}
                <div className="flex justify-between items-center border-b border-slate-200 pb-2 px-1">
                  <div>
                    <div className="font-heading font-extrabold text-slate-900 text-xs">{stage.label}</div>
                    <span className="text-[10px] text-slate-500 font-mono">₹{stageSum.toLocaleString()}</span>
                  </div>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${stage.bg}`}>
                    {stageLeads.length}
                  </span>
                </div>

                {/* Cards Container */}
                <div className="space-y-3">
                  {stageLeads.map(lead => (
                    <div key={lead.id} className="saas-card p-4 rounded-2xl space-y-2 border border-slate-200 shadow-sm hover:shadow-md transition bg-white">
                      
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="font-heading font-bold text-slate-900 text-sm">{lead.businessName}</h4>
                          <span className="text-[10px] text-slate-400 font-semibold block">{lead.contactPerson} ({lead.phone})</span>
                        </div>
                        <span className="font-extrabold text-indigo-600 text-xs">₹{lead.amount.toLocaleString()}</span>
                      </div>

                      <div className="p-2.5 bg-slate-50 rounded-xl space-y-0.5 text-[11px] text-slate-600">
                        <div className="font-bold text-slate-800 line-clamp-1">{lead.opportunityTitle}</div>
                        <div className="text-[10px] text-slate-500 truncate">{lead.committeeName}</div>
                      </div>

                      <div className="text-[10px] text-slate-400 pt-1 flex justify-between items-center">
                        <span>Owner: {lead.assignedTo.split(' ')[0]}</span>
                        <span className="font-bold text-rose-600">{lead.nextFollowup}</span>
                      </div>

                      {/* Stage Advancement Action Bar */}
                      <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px]">
                        <span className="text-slate-400">Move stage:</span>
                        <div className="flex items-center space-x-1">
                          {stage.key !== 'CONFIRMED' && (
                            <button
                              onClick={() => {
                                const nextMap = { 'NEW': 'CONTACTED', 'CONTACTED': 'PROPOSAL SENT', 'PROPOSAL SENT': 'NEGOTIATION', 'NEGOTIATION': 'CONFIRMED' };
                                updateSponsorLeadStage(lead.id, nextMap[stage.key]);
                              }}
                              className="px-2 py-1 rounded bg-indigo-600 hover:bg-indigo-700 text-white font-bold transition"
                            >
                              Advance →
                            </button>
                          )}
                        </div>
                      </div>

                    </div>
                  ))}

                  {stageLeads.length === 0 && (
                    <div className="p-8 text-center text-slate-400 border border-dashed border-slate-300 rounded-2xl text-[11px]">
                      No leads in {stage.label.toLowerCase()}
                    </div>
                  )}
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* Add Sponsor Lead Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4 font-sans">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl border border-slate-200 text-slate-900 text-xs">
            <h3 className="font-heading font-extrabold text-xl">Add New Sponsor Lead</h3>
            <form onSubmit={handleAddSubmit} className="space-y-3">
              <div>
                <label className="text-slate-600 font-bold block mb-1">Business Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Royal Bengal Restaurant"
                  value={newLeadForm.businessName}
                  onChange={(e) => setNewLeadForm({ ...newLeadForm, businessName: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900"
                />
              </div>

              <div>
                <label className="text-slate-600 font-bold block mb-1">Contact Person & Phone *</label>
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Contact Person"
                    value={newLeadForm.contactPerson}
                    onChange={(e) => setNewLeadForm({ ...newLeadForm, contactPerson: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5"
                  />
                  <input
                    type="text"
                    required
                    value={newLeadForm.phone}
                    onChange={(e) => setNewLeadForm({ ...newLeadForm, phone: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5"
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-600 font-bold block mb-1">Puja Committee *</label>
                <select
                  value={newLeadForm.committeeId}
                  onChange={(e) => setNewLeadForm({ ...newLeadForm, committeeId: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 font-semibold"
                >
                  {committees.map(c => (
                    <option key={c.id} value={c.id}>{c.name} ({c.area})</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-slate-600 font-bold block mb-1">Opportunity Title</label>
                  <input
                    type="text"
                    value={newLeadForm.opportunityTitle}
                    onChange={(e) => setNewLeadForm({ ...newLeadForm, opportunityTitle: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5"
                  />
                </div>
                <div>
                  <label className="text-slate-600 font-bold block mb-1">Budget Amount (₹)</label>
                  <input
                    type="number"
                    value={newLeadForm.amount}
                    onChange={(e) => setNewLeadForm({ ...newLeadForm, amount: Number(e.target.value) })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 font-bold"
                  />
                </div>
              </div>

              <div className="pt-3 flex justify-end space-x-2">
                <button type="button" onClick={() => setIsAddModalOpen(false)} className="px-4 py-2 rounded-full bg-slate-100 text-slate-700">Cancel</button>
                <button type="submit" className="px-6 py-2.5 rounded-full bg-indigo-600 text-white font-bold uppercase">Save Lead</button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
