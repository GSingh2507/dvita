import React from 'react';
import { useEmergency } from '../../context/EmergencyContext';
import { Truck, ShieldAlert, AlertTriangle, CheckCircle2, Wrench, Fuel, Calendar } from 'lucide-react';

export const FleetManagement = () => {
  const { ambulances } = useEmergency();

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <h3 className="text-sm font-extrabold text-white font-mono uppercase flex items-center">
          <Truck className="w-4 h-4 text-sky-400 mr-2" />
          Fleet Maintenance & Compliance Registry
        </h3>
        <span className="px-2.5 py-1 text-xs font-mono bg-amber-950 text-amber-300 rounded border border-amber-800 font-bold">
          1 VEHICLE EXPIRING SOON
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs text-left font-mono">
          <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] border-b border-slate-800">
            <tr>
              <th className="p-3">Ambulance ID</th>
              <th className="p-3">Type</th>
              <th className="p-3">Driver / EMT</th>
              <th className="p-3">Status</th>
              <th className="p-3">Fuel</th>
              <th className="p-3">Mileage</th>
              <th className="p-3">Insurance Expiry</th>
              <th className="p-3">Fitness Expiry</th>
              <th className="p-3">Readiness</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 text-slate-300">
            {ambulances.map(amb => {
              const isExpiringSoon = amb.insuranceExpiry.includes('2026-08') || amb.insuranceExpiry.includes('2026-09');
              return (
                <tr key={amb.id} className="hover:bg-slate-950/60">
                  <td className="p-3 font-bold text-white">
                    {amb.code} <span className="text-[10px] text-slate-400">({amb.regNumber})</span>
                  </td>
                  <td className="p-3 text-sky-400 font-bold">{amb.type}</td>
                  <td className="p-3">
                    <div className="text-white">{amb.driver}</div>
                    <div className="text-[10px] text-slate-400">{amb.emt}</div>
                  </td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-950 text-emerald-400 border border-emerald-800">
                      {amb.status}
                    </span>
                  </td>
                  <td className="p-3 text-emerald-400 font-bold">{amb.fuelLevel}</td>
                  <td className="p-3 text-slate-400">{amb.mileage}</td>
                  <td className={`p-3 ${isExpiringSoon ? 'text-amber-400 font-bold' : 'text-slate-300'}`}>
                    {amb.insuranceExpiry} {isExpiringSoon && '⚠️'}
                  </td>
                  <td className="p-3 text-slate-300">{amb.fitnessExpiry}</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-950 text-emerald-400 border border-emerald-800">
                      {amb.readinessStatus}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
