import React, { useState } from 'react';
import { useEmergency } from '../../context/EmergencyContext';
import { BedDouble, CheckCircle2, AlertTriangle, RefreshCw, Lock, Sparkles, Filter, Search } from 'lucide-react';

export const BedGrid = ({ beds, selectedHospitalId, updateBedStatus }) => {
  const [selectedDept, setSelectedDept] = useState('ALL');
  const [selectedStatus, setSelectedStatus] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredBeds = beds.filter(b => {
    if (selectedHospitalId && b.hospitalId !== selectedHospitalId) return false;
    if (selectedDept !== 'ALL' && b.departmentId !== selectedDept) return false;
    if (selectedStatus !== 'ALL' && b.status !== selectedStatus) return false;
    if (searchTerm && !b.id.toLowerCase().includes(searchTerm.toLowerCase()) && !(b.patientName || '').toLowerCase().includes(searchTerm.toLowerCase())) return false;
    return true;
  });

  const getStatusBadgeProps = (status) => {
    switch (status) {
      case 'AVAILABLE':
        return { bg: 'bg-emerald-950/80', border: 'border-emerald-700', text: 'text-emerald-400', label: 'AVAILABLE' };
      case 'RESERVED':
        return { bg: 'bg-amber-950/80', border: 'border-amber-700', text: 'text-amber-300', label: 'RESERVED' };
      case 'OCCUPIED':
        return { bg: 'bg-red-950/80', border: 'border-red-800', text: 'text-red-400', label: 'OCCUPIED' };
      case 'CLEANING':
        return { bg: 'bg-blue-950/80', border: 'border-blue-700', text: 'text-blue-400', label: 'CLEANING' };
      case 'BLOCKED':
        return { bg: 'bg-slate-900', border: 'border-slate-700', text: 'text-slate-500', label: 'BLOCKED' };
      default:
        return { bg: 'bg-slate-900', border: 'border-slate-800', text: 'text-slate-400', label: status };
    }
  };

  return (
    <div className="space-y-4">
      {/* Controls & Filter bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-950 p-3.5 rounded-xl border border-slate-800">
        <div className="flex items-center space-x-2 w-full sm:w-auto">
          <Filter className="w-4 h-4 text-sky-400 shrink-0" />
          <select
            value={selectedDept}
            onChange={(e) => setSelectedDept(e.target.value)}
            className="bg-slate-900 border border-slate-800 text-xs text-slate-200 rounded-lg p-2 focus:outline-none"
          >
            <option value="ALL">All Departments</option>
            <option value="dept-er">Emergency (ER)</option>
            <option value="dept-icu">ICU</option>
            <option value="dept-ccu">CCU (Cardiac Care)</option>
            <option value="dept-hdu">HDU</option>
            <option value="dept-nicu">NICU</option>
            <option value="dept-gen">General Ward</option>
            <option value="dept-priv">Private Suite</option>
            <option value="dept-iso">Isolation Ward</option>
          </select>

          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="bg-slate-900 border border-slate-800 text-xs text-slate-200 rounded-lg p-2 focus:outline-none"
          >
            <option value="ALL">All Statuses</option>
            <option value="AVAILABLE">AVAILABLE (Green)</option>
            <option value="RESERVED">RESERVED (Yellow)</option>
            <option value="OCCUPIED">OCCUPIED (Red)</option>
            <option value="CLEANING">CLEANING (Blue)</option>
            <option value="BLOCKED">BLOCKED (Grey)</option>
          </select>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-3" />
          <input
            type="text"
            placeholder="Search bed ID or patient..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-8 pr-3 py-1.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-500"
          />
        </div>
      </div>

      {/* Bed Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
        {filteredBeds.map(bed => {
          const badge = getStatusBadgeProps(bed.status);
          const isDemoBed = bed.id === 'VEDA-CCU-007';

          return (
            <div
              key={bed.id}
              className={`${badge.bg} border ${badge.border} ${isDemoBed ? 'ring-2 ring-sky-400 shadow-xl' : ''} p-3 rounded-xl flex flex-col justify-between space-y-2 transition hover:scale-[1.02]`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-bold text-white">{bed.bedNumber}</span>
                  <span className={`px-1.5 py-0.5 text-[9px] font-mono font-bold rounded border ${badge.text} ${badge.border}`}>
                    {badge.label}
                  </span>
                </div>
                <div className="text-[10px] font-mono text-slate-400 truncate mt-1">
                  {bed.id}
                </div>
                <div className="text-xs font-semibold text-slate-300 truncate">
                  {bed.departmentName.split(' ')[0]}
                </div>
              </div>

              {/* Patient or Details */}
              <div className="text-[10px] text-slate-400 font-mono space-y-0.5">
                {bed.patientName && (
                  <div className="text-white font-bold truncate">👤 {bed.patientName}</div>
                )}
                {bed.reservationId && (
                  <div className="text-amber-300 font-bold truncate">📌 {bed.reservationId}</div>
                )}
                <div className="flex items-center space-x-1 text-slate-400">
                  {bed.hasVentilator && <span className="text-sky-300">🫁 Vent</span>}
                  {bed.hasCardiacMonitor && <span className="text-rose-400">⚡ Monitor</span>}
                </div>
              </div>

              {/* State Transition Action Buttons */}
              <div className="pt-2 border-t border-slate-900/80 flex items-center justify-between text-[10px]">
                {bed.status === 'AVAILABLE' && (
                  <button
                    onClick={() => updateBedStatus(bed.id, 'RESERVED')}
                    className="w-full py-1 rounded bg-amber-600/30 hover:bg-amber-600/50 text-amber-300 font-bold font-mono transition text-center"
                  >
                    Reserve Bed
                  </button>
                )}
                {bed.status === 'RESERVED' && (
                  <button
                    onClick={() => updateBedStatus(bed.id, 'OCCUPIED')}
                    className="w-full py-1 rounded bg-red-600/30 hover:bg-red-600/50 text-red-300 font-bold font-mono transition text-center"
                  >
                    Mark Occupied
                  </button>
                )}
                {bed.status === 'OCCUPIED' && (
                  <button
                    onClick={() => updateBedStatus(bed.id, 'CLEANING')}
                    className="w-full py-1 rounded bg-blue-600/30 hover:bg-blue-600/50 text-blue-300 font-bold font-mono transition text-center"
                  >
                    Send to Cleaning
                  </button>
                )}
                {bed.status === 'CLEANING' && (
                  <button
                    onClick={() => updateBedStatus(bed.id, 'AVAILABLE')}
                    className="w-full py-1 rounded bg-emerald-600/30 hover:bg-emerald-600/50 text-emerald-300 font-bold font-mono transition text-center"
                  >
                    Mark Available
                  </button>
                )}
                {bed.status === 'BLOCKED' && (
                  <button
                    onClick={() => updateBedStatus(bed.id, 'AVAILABLE')}
                    className="w-full py-1 rounded bg-slate-700 text-slate-200 font-bold font-mono transition text-center"
                  >
                    Unblock
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
