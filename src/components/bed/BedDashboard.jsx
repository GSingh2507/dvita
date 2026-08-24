import React, { useState } from 'react';
import { useEmergency } from '../../context/EmergencyContext';
import { Building2, BedDouble, CheckCircle2, Clock, AlertTriangle, RefreshCw, Layers } from 'lucide-react';
import { BedGrid } from './BedGrid';

export const BedDashboard = () => {
  const { beds, hospitals, updateBedStatus } = useEmergency();
  const [selectedHospitalId, setSelectedHospitalId] = useState('hosp-1');

  const selectedHospital = hospitals.find(h => h.id === selectedHospitalId) || hospitals[0];

  // Calculate bed metrics for selected hospital
  const hospitalBeds = beds.filter(b => b.hospitalId === selectedHospitalId);
  const totalCount = hospitalBeds.length;
  const availableCount = hospitalBeds.filter(b => b.status === 'AVAILABLE').length;
  const reservedCount = hospitalBeds.filter(b => b.status === 'RESERVED').length;
  const occupiedCount = hospitalBeds.filter(b => b.status === 'OCCUPIED').length;
  const cleaningCount = hospitalBeds.filter(b => b.status === 'CLEANING').length;
  const blockedCount = hospitalBeds.filter(b => b.status === 'BLOCKED').length;

  const occupancyRate = Math.round((occupiedCount / (totalCount || 1)) * 100);

  return (
    <div className="max-w-[1600px] mx-auto p-4 space-y-6">
      {/* Header Banner & Hospital Selector */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-xl">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center">
            <BedDouble className="w-6 h-6 text-emerald-400" />
          </div>
          <div>
            <h2 className="text-xl font-black text-white font-mono tracking-tight">
              HOSPITAL BED CAPACITY COMMAND CENTRE
            </h2>
            <p className="text-xs text-slate-400">
              Real-time department bed allocation, reservations, and state lifecycle transitions
            </p>
          </div>
        </div>

        {/* Hospital Switcher */}
        <div className="flex items-center space-x-2 bg-slate-950 p-2 rounded-xl border border-slate-800">
          <span className="text-xs font-mono text-slate-400">Hospital:</span>
          <select
            value={selectedHospitalId}
            onChange={(e) => setSelectedHospitalId(e.target.value)}
            className="bg-slate-900 border border-slate-700 text-xs font-bold text-sky-400 rounded-lg p-2 focus:outline-none"
          >
            {hospitals.map(h => (
              <option key={h.id} value={h.id}>{h.name}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Top Metric Cards Ribbon */}
      <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl shadow-lg">
          <span className="text-xs font-mono text-slate-400 uppercase font-semibold">Total Capacity</span>
          <div className="text-xl font-mono font-extrabold text-white mt-1">{totalCount} Beds</div>
        </div>
        <div className="bg-slate-900 border border-emerald-800/60 p-4 rounded-xl shadow-lg">
          <span className="text-xs font-mono text-emerald-400 uppercase font-bold">AVAILABLE</span>
          <div className="text-xl font-mono font-extrabold text-emerald-400 mt-1">{availableCount} Beds</div>
        </div>
        <div className="bg-slate-900 border border-amber-800/60 p-4 rounded-xl shadow-lg">
          <span className="text-xs font-mono text-amber-300 uppercase font-bold">RESERVED</span>
          <div className="text-xl font-mono font-extrabold text-amber-300 mt-1">{reservedCount} Beds</div>
        </div>
        <div className="bg-slate-900 border border-red-800/60 p-4 rounded-xl shadow-lg">
          <span className="text-xs font-mono text-red-400 uppercase font-bold">OCCUPIED</span>
          <div className="text-xl font-mono font-extrabold text-red-400 mt-1">{occupiedCount} Beds</div>
        </div>
        <div className="bg-slate-900 border border-blue-800/60 p-4 rounded-xl shadow-lg">
          <span className="text-xs font-mono text-blue-400 uppercase font-bold">CLEANING</span>
          <div className="text-xl font-mono font-extrabold text-blue-400 mt-1">{cleaningCount} Beds</div>
        </div>
        <div className="bg-slate-900 border border-slate-800 p-4 rounded-xl shadow-lg">
          <span className="text-xs font-mono text-slate-400 uppercase font-semibold">Occupancy Rate</span>
          <div className="text-xl font-mono font-extrabold text-sky-400 mt-1">{occupancyRate}%</div>
        </div>
      </div>

      {/* Main Bed Grid Area */}
      <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-sm font-extrabold text-white uppercase font-mono flex items-center">
            <Layers className="w-4 h-4 text-sky-400 mr-2" />
            Live Bed Matrix — {selectedHospital.name}
          </h3>
          <span className="text-xs text-slate-400 font-mono">
            Click status button on any bed card to transition state
          </span>
        </div>

        <BedGrid
          beds={beds}
          selectedHospitalId={selectedHospitalId}
          updateBedStatus={updateBedStatus}
        />
      </div>
    </div>
  );
};
