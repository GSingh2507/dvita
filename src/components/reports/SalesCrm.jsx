import React from 'react';
import { usePujaConnect } from '../../context/PujaConnectContext';
import { Target, UserCheck, DollarSign, TrendingUp, CheckCircle2 } from 'lucide-react';

export const SalesCrm = () => {
  const { salesLeads } = usePujaConnect();

  return (
    <div className="space-y-6 font-sans">
      <div className="flex justify-between items-center border-b border-slate-200 pb-4">
        <div>
          <span className="text-xs font-semibold text-indigo-600 uppercase tracking-wider block font-heading font-bold">INTERNAL SALES MANAGEMENT</span>
          <h2 className="font-heading text-2xl font-extrabold text-slate-900">
            GrowGlobal Sales Pipeline CRM
          </h2>
          <p className="text-xs text-slate-500 mt-1">Track sales executive targets, committee subscription pitches & conversion rates</p>
        </div>
      </div>

      <div className="saas-card rounded-3xl overflow-hidden border border-slate-200 shadow-lg">
        <table className="w-full text-left text-xs font-sans">
          <thead className="bg-slate-900 text-white uppercase text-[10px] tracking-wider font-bold">
            <tr>
              <th className="p-4">Target Puja Name</th>
              <th className="p-4">Area</th>
              <th className="p-4">Contact Person</th>
              <th className="p-4">Proposed Package</th>
              <th className="p-4">Stage</th>
              <th className="p-4">Salesperson</th>
              <th className="p-4 text-right">Expected Value</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {salesLeads.map(lead => (
              <tr key={lead.id} className="hover:bg-slate-50">
                <td className="p-4 font-bold text-slate-900">{lead.pujaName}</td>
                <td className="p-4 text-slate-600">{lead.area}</td>
                <td className="p-4 text-slate-600">{lead.contactPerson} ({lead.phone})</td>
                <td className="p-4 font-bold text-indigo-600">{lead.proposedPackage}</td>
                <td className="p-4">
                  <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                    lead.stage === 'WON' ? 'bg-emerald-100 text-emerald-800' : 'bg-indigo-50 text-indigo-700'
                  }`}>
                    {lead.stage}
                  </span>
                </td>
                <td className="p-4 font-medium text-slate-800">{lead.assignedSalesperson}</td>
                <td className="p-4 text-right font-extrabold text-slate-900">₹{lead.expectedValue.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
