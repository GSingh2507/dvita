import React from 'react';
import { usePujaConnect } from '../../context/PujaConnectContext';
import { Store, TrendingUp, Eye, MousePointer, MessageSquare, MapPin, Handshake } from 'lucide-react';

export const AdCampaigns = () => {
  const { businesses } = usePujaConnect();

  return (
    <div className="space-y-6 font-sans">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-200 pb-4 gap-4">
        <div>
          <span className="text-xs font-semibold text-rose-600 uppercase tracking-wider block">BUSINESS PROMOTION ENGINE</span>
          <h2 className="font-heading text-2xl font-extrabold text-slate-900">
            Advertising Campaigns & Campaign ROI
          </h2>
          <p className="text-xs text-slate-500 mt-1">Track digital ad campaign impressions, WhatsApp leads, and sponsorship conversion ROI</p>
        </div>
      </div>

      {/* Ad Packages Tiers Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="saas-card p-6 rounded-3xl space-y-3 border-t-4 border-t-slate-600">
          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">TIER 1</span>
          <h3 className="font-heading font-extrabold text-xl text-slate-900">LOCAL PARTNER</h3>
          <div className="font-heading font-extrabold text-3xl text-slate-900">₹3,000</div>
          <p className="text-xs text-slate-500">Listed in Marketplace + 1 Puja WhatsApp Bot Menu placement + 10,000 Ad Impressions.</p>
        </div>

        <div className="saas-card p-6 rounded-3xl space-y-3 border-t-4 border-t-indigo-600 relative overflow-hidden">
          <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider block">TIER 2 (POPULAR)</span>
          <h3 className="font-heading font-extrabold text-xl text-slate-900">PUJA PARTNER</h3>
          <div className="font-heading font-extrabold text-3xl text-indigo-600">₹7,500</div>
          <p className="text-xs text-slate-500">Marketplace Featured Badge + 3 Puja WhatsApp Bot Placements + 25,000 Ad Impressions + Direct Call CTA.</p>
        </div>

        <div className="saas-card p-6 rounded-3xl space-y-3 border-t-4 border-t-rose-600">
          <span className="text-[10px] font-bold text-rose-600 uppercase tracking-wider block">TIER 3 (PREMIUM)</span>
          <h3 className="font-heading font-extrabold text-xl text-slate-900">FESTIVAL PARTNER</h3>
          <div className="font-heading font-extrabold text-3xl text-rose-600">₹15,000</div>
          <p className="text-xs text-slate-500">All-Puja City Coverage + Top Chatbot Banner + 40,000+ Impressions + Priority Sponsor Facilitation.</p>
        </div>
      </div>

      {/* Campaign ROI Metrics Table */}
      <div className="saas-card rounded-3xl overflow-hidden border border-slate-200 shadow-lg">
        <div className="p-4 bg-slate-900 text-white font-heading font-extrabold text-sm uppercase tracking-wider">
          Active Local Business Ad Campaign ROI
        </div>

        <table className="w-full text-left text-xs font-sans">
          <thead className="bg-slate-100 text-slate-700 font-bold uppercase text-[10px] tracking-wider border-b border-slate-200">
            <tr>
              <th className="p-4">Business Name</th>
              <th className="p-4">Package</th>
              <th className="p-4">Spend</th>
              <th className="p-4">Impressions</th>
              <th className="p-4">Clicks</th>
              <th className="p-4">WhatsApp Leads</th>
              <th className="p-4">Directions</th>
              <th className="p-4">Sponsor Enquiries</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {businesses.map(b => (
              <tr key={b.id} className="hover:bg-slate-50">
                <td className="p-4 font-bold text-slate-900">{b.name}</td>
                <td className="p-4 font-semibold text-indigo-600">{b.adPackage}</td>
                <td className="p-4 font-extrabold text-slate-900">₹{b.adSpend.toLocaleString()}</td>
                <td className="p-4 text-slate-600 font-semibold">{b.impressions.toLocaleString()}</td>
                <td className="p-4 text-slate-600 font-semibold">{b.clicks.toLocaleString()}</td>
                <td className="p-4 font-bold text-emerald-600">{b.whatsappEnquiries} Leads</td>
                <td className="p-4 text-slate-600">{b.directionsClicks}</td>
                <td className="p-4 font-bold text-rose-600">{b.sponsorEnquiriesSubmitted} Leads</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
