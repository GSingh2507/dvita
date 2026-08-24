import React from 'react';
import { useEmergency } from '../../context/EmergencyContext';
import { FileText, Printer, CheckCircle2, CreditCard, ShieldCheck } from 'lucide-react';

export const BillingModule = () => {
  const { demoCase } = useEmergency();
  const billing = demoCase.billing;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-2">
          <FileText className="w-5 h-5 text-emerald-400" />
          <h3 className="text-base font-extrabold text-white font-mono uppercase">
            DIGITAL INVOICE & AMBULANCE BILLING MODULE
          </h3>
        </div>
        <button
          onClick={() => window.print()}
          className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-mono text-xs font-bold flex items-center space-x-1.5 border border-slate-700 transition"
        >
          <Printer className="w-4 h-4 text-sky-400" />
          <span>Print / Export PDF</span>
        </button>
      </div>

      {/* Invoice Document Box */}
      <div className="bg-slate-950 p-6 rounded-2xl border border-slate-800 space-y-6 text-xs font-mono">
        <div className="flex justify-between border-b border-slate-800 pb-4">
          <div>
            <div className="text-base font-black text-white">Sahayk Emergency Services</div>
            <div className="text-slate-400">Powered by GrowGlobal Strategies Pvt. Ltd.</div>
            <div className="text-slate-400">GSTIN: 19AABCG1234F1Z0</div>
          </div>
          <div className="text-right">
            <div className="text-sm font-bold text-sky-400">INVOICE #INV-2026-00482</div>
            <div className="text-slate-400">Date: 2026-08-21</div>
            <div className="text-emerald-400 font-bold">Status: GENERATED</div>
          </div>
        </div>

        {/* Patient & Case Details */}
        <div className="grid grid-cols-2 gap-4 bg-slate-900 p-4 rounded-xl border border-slate-800">
          <div>
            <span className="text-slate-400 block">Billed To:</span>
            <div className="font-bold text-white text-sm">{demoCase.patient.name}</div>
            <div className="text-slate-300">ABHA: {demoCase.patient.abhaId}</div>
          </div>
          <div>
            <span className="text-slate-400 block">Emergency Details:</span>
            <div className="font-bold text-sky-400">Unit {demoCase.ambulanceCode} (ALS)</div>
            <div className="text-slate-300">Target: Veda Hospital (CCU Bed #07)</div>
          </div>
        </div>

        {/* Line Items Table */}
        <table className="w-full text-left">
          <thead className="border-b border-slate-800 text-slate-400">
            <tr>
              <th className="py-2">Service Line Item</th>
              <th className="py-2 text-right">Amount (₹)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-900 text-slate-300">
            <tr>
              <td className="py-2">Base Emergency Dispatch Fee</td>
              <td className="py-2 text-right">₹{billing.baseFare.toFixed(2)}</td>
            </tr>
            <tr>
              <td className="py-2">Distance Charge ({billing.distanceKm} km @ ₹50/km)</td>
              <td className="py-2 text-right">₹{billing.distanceCharge.toFixed(2)}</td>
            </tr>
            {billing.equipmentCharges.map((eq, i) => (
              <tr key={i}>
                <td className="py-2 text-slate-400">+ {eq.name}</td>
                <td className="py-2 text-right">₹{eq.cost.toFixed(2)}</td>
              </tr>
            ))}
            <tr>
              <td className="py-2 text-slate-400">+ ICU Bed Pre-Reservation & Sanitization</td>
              <td className="py-2 text-right">₹{billing.icuPrepCharge.toFixed(2)}</td>
            </tr>
          </tbody>
          <tfoot className="border-t-2 border-slate-800 font-bold text-white">
            <tr>
              <td className="py-2">Subtotal</td>
              <td className="py-2 text-right">₹{(billing.totalAmount / 1.05).toFixed(2)}</td>
            </tr>
            <tr>
              <td className="py-2 text-slate-400">GST ({billing.taxPercentage}%)</td>
              <td className="py-2 text-right font-normal text-slate-400">₹{(billing.totalAmount - (billing.totalAmount / 1.05)).toFixed(2)}</td>
            </tr>
            <tr className="text-sm font-mono text-emerald-400 border-t border-slate-800">
              <td className="py-3">TOTAL PAYABLE AMOUNT</td>
              <td className="py-3 text-right">₹{billing.totalAmount.toFixed(2)}</td>
            </tr>
          </tfoot>
        </table>
      </div>
    </div>
  );
};
