import React, { useState } from 'react';
import { usePujaConnect } from '../../context/PujaConnectContext';
import { Handshake, Plus, CheckCircle2, DollarSign, Calendar, Flame, Tag } from 'lucide-react';

export const SponsorInventory = () => {
  const { sponsorInventory, committees, addSponsorLead, setActiveTab } = usePujaConnect();
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  const categories = ['ALL', 'Main Gate', 'Stage', 'Bhog', 'Pandal Branding', 'Digital Sponsor'];

  const filteredInventory = sponsorInventory.filter(i => {
    if (selectedCategory !== 'ALL' && i.category !== selectedCategory) return false;
    return true;
  });

  const handleEnquire = (item) => {
    addSponsorLead({
      businessName: "Local Business Partner",
      contactPerson: "Manager",
      phone: "+91 98321 00000",
      committeeId: item.committeeId,
      committeeName: item.committeeName,
      opportunityTitle: item.title,
      amount: item.price,
      stage: "NEW",
      assignedTo: "Rahul Sharma (Sales Exec)",
      notes: `Submitted enquiry for ${item.title} (₹${item.price.toLocaleString()})`
    });
    setActiveTab('sponsorship');
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-4 gap-4">
        <div>
          <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider block">SPONSORSHIP OPPORTUNITIES</span>
          <h2 className="font-heading text-2xl font-extrabold text-slate-900">
            Committee Branding Inventory ({filteredInventory.length})
          </h2>
          <p className="text-xs text-slate-500 mt-1">High-visibility physical & digital sponsorship spots across Durgapur pandals</p>
        </div>

        <div className="flex items-center space-x-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold transition ${
                selectedCategory === cat ? 'bg-indigo-600 text-white shadow' : 'bg-white text-slate-700 border border-slate-200 hover:border-indigo-400'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredInventory.map(item => (
          <div key={item.id} className="saas-card p-6 rounded-3xl space-y-4 border border-slate-200 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-700 text-[10px] font-bold uppercase tracking-wider">
                  {item.category}
                </span>
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                  item.availability === 'Booked' ? 'bg-slate-100 text-slate-500' : 'bg-emerald-100 text-emerald-800'
                }`}>
                  {item.availability === 'Booked' ? '🔒 BOOKED' : '🟢 AVAILABLE'}
                </span>
              </div>

              <div>
                <span className="text-[10px] text-slate-400 font-bold uppercase block">{item.committeeName}</span>
                <h3 className="font-heading font-extrabold text-lg text-slate-900 mt-0.5">{item.title}</h3>
                <div className="font-heading font-extrabold text-2xl text-indigo-600 mt-1">₹{item.price.toLocaleString()}</div>
              </div>

              <div className="p-3 bg-slate-50 rounded-xl space-y-1 text-xs text-slate-600">
                <span className="font-bold text-slate-800 block">Sponsor Benefits:</span>
                <p className="text-[11px] leading-relaxed">{item.benefits}</p>
              </div>
            </div>

            <div className="pt-2">
              {item.availability === 'Booked' ? (
                <div className="p-2.5 rounded-xl bg-slate-100 text-slate-600 text-center font-bold text-xs">
                  Sponsored by: {item.bookedBy}
                </div>
              ) : (
                <button
                  onClick={() => handleEnquire(item)}
                  className="w-full py-3 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs uppercase tracking-wider transition shadow-lg flex items-center justify-center space-x-2"
                >
                  <Handshake className="w-4 h-4" />
                  <span>ENQUIRE FOR SPONSORSHIP</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
