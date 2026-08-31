import React, { useState } from 'react';
import { usePujaConnect } from '../../context/PujaConnectContext';
import { AdCampaigns } from './AdCampaigns';
import { Store, Search, Filter, Phone, MessageSquare, MapPin, Handshake, Sparkles, Tag, Plus, CheckCircle2 } from 'lucide-react';

export const BusinessMarketplace = () => {
  const { businesses, committees, addSponsorLead, setActiveTab } = usePujaConnect();
  const [activeSubTab, setActiveSubTab] = useState('directory'); // 'directory' | 'campaigns'
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [selectedArea, setSelectedArea] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  const [sponsorModalItem, setSponsorModalItem] = useState(null);
  const [selectedCommitteeId, setSelectedCommitteeId] = useState(committees[0]?.id || 'puj-001');

  const categories = [
    'ALL', 'Jewellery', 'Restaurant', 'Clothing', 'Clinic', 'Electronics', 'Coaching', 'Real Estate', 'Bakery', 'Pharmacy', 'Automobile'
  ];

  const filteredBusinesses = businesses.filter(b => {
    if (selectedCategory !== 'ALL' && b.category !== selectedCategory) return false;
    if (selectedArea !== 'ALL' && b.area !== selectedArea) return false;
    if (searchTerm) {
      const q = searchTerm.toLowerCase();
      const matchName = b.name.toLowerCase().includes(q);
      const matchCat = b.category.toLowerCase().includes(q);
      const matchArea = b.area.toLowerCase().includes(q);
      if (!matchName && !matchCat && !matchArea) return false;
    }
    return true;
  });

  const handleOpenSponsorModal = (biz) => {
    setSponsorModalItem(biz);
  };

  const handleSponsorSubmit = (e) => {
    e.preventDefault();
    const comm = committees.find(c => c.id === selectedCommitteeId) || committees[0];
    
    addSponsorLead({
      businessName: sponsorModalItem.name,
      contactPerson: sponsorModalItem.contactPerson,
      phone: sponsorModalItem.phone,
      committeeId: comm.id,
      committeeName: comm.name,
      opportunityTitle: "Pandal Branding / Stage Sponsor",
      amount: 25000,
      stage: "NEW",
      assignedTo: "Rahul Sharma (Sales Exec)",
      notes: `Enquiry submitted via Durgapur Business Marketplace for ${comm.name}.`
    });

    setSponsorModalItem(null);
    setActiveTab('sponsorship');
  };

  return (
    <div className="max-w-[1600px] mx-auto p-4 sm:p-6 space-y-6 font-sans">
      
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-4 gap-4">
        <div>
          <span className="text-xs font-semibold text-amber-600 uppercase tracking-wider block font-heading">LOCAL COMMERCE NETWORK</span>
          <h1 className="font-heading text-3xl font-extrabold text-slate-900">
            Durgapur Business Marketplace ({filteredBusinesses.length})
          </h1>
          <p className="text-xs text-slate-500 mt-1">Discover local Durgapur businesses, special Puja offers, and sponsor opportunities</p>
        </div>

        <div className="flex items-center space-x-2">
          <div className="flex items-center bg-slate-100 p-1 rounded-full text-xs font-bold uppercase">
            <button
              onClick={() => setActiveSubTab('directory')}
              className={`px-4 py-2 rounded-full transition ${activeSubTab === 'directory' ? 'bg-amber-600 text-white shadow' : 'text-slate-600 hover:text-slate-900'}`}
            >
              Business Directory
            </button>
            <button
              onClick={() => setActiveSubTab('campaigns')}
              className={`px-4 py-2 rounded-full transition ${activeSubTab === 'campaigns' ? 'bg-amber-600 text-white shadow' : 'text-slate-600 hover:text-slate-900'}`}
            >
              Ad Campaigns ROI
            </button>
          </div>
        </div>
      </div>

      {activeSubTab === 'campaigns' ? (
        <AdCampaigns />
      ) : (
        <>
          {/* Category Pills & Toolbar */}
          <div className="saas-card p-4 rounded-2xl space-y-3 font-sans text-xs">
            <div className="flex items-center space-x-2 overflow-x-auto pb-1">
              <span className="text-slate-400 font-bold uppercase text-[10px] shrink-0">Categories:</span>
              {categories.map(c => (
                <button
                  key={c}
                  onClick={() => setSelectedCategory(c)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition ${
                    selectedCategory === c ? 'bg-amber-600 text-white shadow' : 'bg-slate-50 text-slate-700 border border-slate-200 hover:border-amber-400'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-slate-100">
              <div className="relative w-full sm:w-80">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
                <input
                  type="text"
                  placeholder="Search business name, offer, area..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-900 focus:outline-none focus:border-amber-600"
                />
              </div>

              <div className="flex items-center space-x-2">
                <span className="text-slate-400 font-medium">Filter Area:</span>
                <select
                  value={selectedArea}
                  onChange={(e) => setSelectedArea(e.target.value)}
                  className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-semibold text-slate-900 focus:outline-none"
                >
                  <option value="ALL">All Durgapur Areas</option>
                  {['Benachity', 'City Centre', 'Bidhannagar', 'A-Zone', 'Muchipara', 'Fuljhore'].map(a => (
                    <option key={a} value={a}>{a}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Business Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredBusinesses.map(biz => (
              <div key={biz.id} className="saas-card p-6 rounded-3xl space-y-4 border border-slate-200 shadow-md hover:shadow-xl transition flex flex-col justify-between bg-white relative">
                
                {biz.isFeatured && (
                  <span className="absolute top-4 right-4 px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 text-[9px] font-extrabold uppercase tracking-wider">
                    ⭐ FEATURED PUJA PARTNER
                  </span>
                )}

                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <img src={biz.logo} alt="" className="w-14 h-14 rounded-2xl object-cover border border-slate-200 shadow-sm" />
                    <div>
                      <span className="text-[10px] text-amber-600 uppercase font-bold tracking-wider">{biz.category} • {biz.area}</span>
                      <h3 className="font-heading font-extrabold text-lg text-slate-900 line-clamp-1">{biz.name}</h3>
                      <p className="text-[11px] text-slate-500 font-mono">{biz.phone}</p>
                    </div>
                  </div>

                  {/* Puja Special Offer Box */}
                  <div className="p-3 bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl border border-amber-200/80 space-y-1">
                    <div className="flex items-center space-x-1.5 text-amber-800 text-[10px] font-bold uppercase">
                      <Tag className="w-3.5 h-3.5 text-amber-600" />
                      <span>PUJA SPECIAL EXCLUSIVE OFFER</span>
                    </div>
                    <p className="font-bold text-slate-900 text-xs">{biz.offerTitle}</p>
                    <span className="inline-block px-2 py-0.5 rounded bg-amber-600 text-white font-extrabold text-[10px]">
                      {biz.offerDiscount}
                    </span>
                  </div>
                </div>

                {/* Actions Grid */}
                <div className="pt-2 border-t border-slate-100 space-y-2">
                  <div className="grid grid-cols-3 gap-1.5 text-[11px]">
                    <a
                      href={`https://wa.me/${biz.phone.replace(/[^0-9]/g, '')}`}
                      target="_blank"
                      rel="noreferrer"
                      className="py-2 rounded-xl bg-emerald-50 text-emerald-700 font-bold hover:bg-emerald-100 transition text-center flex items-center justify-center space-x-1"
                    >
                      <MessageSquare className="w-3 h-3 text-emerald-600" />
                      <span>WhatsApp</span>
                    </a>

                    <a
                      href={`tel:${biz.phone}`}
                      className="py-2 rounded-xl bg-slate-100 text-slate-800 font-bold hover:bg-slate-200 transition text-center flex items-center justify-center space-x-1"
                    >
                      <Phone className="w-3 h-3 text-slate-600" />
                      <span>Call</span>
                    </a>

                    <button
                      onClick={() => alert(`Directions to ${biz.address}`)}
                      className="py-2 rounded-xl bg-slate-100 text-slate-800 font-bold hover:bg-slate-200 transition text-center flex items-center justify-center space-x-1"
                    >
                      <MapPin className="w-3 h-3 text-indigo-600" />
                      <span>Maps</span>
                    </button>
                  </div>

                  <button
                    onClick={() => handleOpenSponsorModal(biz)}
                    className="w-full py-2.5 rounded-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs uppercase tracking-wider transition shadow flex items-center justify-center space-x-1.5"
                  >
                    <Handshake className="w-4 h-4" />
                    <span>ENQUIRE TO SPONSOR A PUJA</span>
                  </button>
                </div>

              </div>
            ))}
          </div>

          {/* Sponsor Opportunity Submission Modal */}
          {sponsorModalItem && (
            <div className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4 font-sans">
              <div className="bg-white rounded-3xl max-w-lg w-full p-6 space-y-4 shadow-2xl border border-slate-200 text-slate-900 text-xs">
                <div className="space-y-1">
                  <span className="text-[10px] text-indigo-600 uppercase font-bold tracking-wider">SUBMIT SPONSOR ENQUIRY</span>
                  <h3 className="font-heading font-extrabold text-xl">{sponsorModalItem.name}</h3>
                </div>

                <form onSubmit={handleSponsorSubmit} className="space-y-3">
                  <div>
                    <label className="text-slate-600 font-bold block mb-1">Select Target Puja Committee *</label>
                    <select
                      value={selectedCommitteeId}
                      onChange={(e) => setSelectedCommitteeId(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 font-semibold text-slate-900"
                    >
                      {committees.map(c => (
                        <option key={c.id} value={c.id}>{c.name} ({c.area})</option>
                      ))}
                    </select>
                  </div>

                  <div className="p-3 bg-slate-50 rounded-xl space-y-1 text-[11px] text-slate-600">
                    <span className="font-bold text-slate-900 block">Lead Details:</span>
                    <p>Contact Person: {sponsorModalItem.contactPerson} ({sponsorModalItem.phone})</p>
                    <p>Category: {sponsorModalItem.category} • Area: {sponsorModalItem.area}</p>
                  </div>

                  <div className="pt-3 flex justify-end space-x-2">
                    <button type="button" onClick={() => setSponsorModalItem(null)} className="px-4 py-2 rounded-full bg-slate-100 text-slate-700">Cancel</button>
                    <button type="submit" className="px-6 py-2.5 rounded-full bg-indigo-600 text-white font-bold uppercase">Submit Lead to Committee</button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </>
      )}

    </div>
  );
};
