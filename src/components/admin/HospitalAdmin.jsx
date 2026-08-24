import React from 'react';
import { useEmergency } from '../../context/EmergencyContext';
import { Building2, Activity, Truck, BedDouble, FileText, CheckCircle2 } from 'lucide-react';
import { FleetManagement } from './FleetManagement';

export const HospitalAdmin = () => {
  const { hospitals, beds } = useEmergency();
  const veda = hospitals[0];

  return (
    <div className="max-w-[1600px] mx-auto p-4 space-y-6">
      <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-sky-600/20 border border-sky-500/40 flex items-center justify-center">
            <Building2 className="w-6 h-6 text-sky-400" />
          </div>
          <div>
            <h2 className="text-xl font-black text-white font-mono">{veda.name} — ADMIN CONSOLE</h2>
            <p className="text-xs text-slate-400">Hospital Resource Optimization, Fleet Audit & Administrative Operations</p>
          </div>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl shadow-lg">
          <span className="text-xs font-mono text-slate-400 uppercase font-semibold">Total Hospital Beds</span>
          <div className="text-2xl font-mono font-extrabold text-white mt-1">130 Beds</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl shadow-lg">
          <span className="text-xs font-mono text-slate-400 uppercase font-semibold">Active Fleet</span>
          <div className="text-2xl font-mono font-extrabold text-emerald-400 mt-1">6 Ambulances</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl shadow-lg">
          <span className="text-xs font-mono text-slate-400 uppercase font-semibold">Monthly Trips</span>
          <div className="text-2xl font-mono font-extrabold text-sky-400 mt-1">482 Cases</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl shadow-lg">
          <span className="text-xs font-mono text-slate-400 uppercase font-semibold">HIS API Status</span>
          <div className="text-2xl font-mono font-extrabold text-emerald-400 mt-1">CONNECTED</div>
        </div>
      </div>

      <FleetManagement />
    </div>
  );
};
