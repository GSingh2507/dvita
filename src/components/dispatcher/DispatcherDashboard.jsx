import React, { useState } from 'react';
import { useEmergency } from '../../context/EmergencyContext';
import { Activity, Truck, Hospital, BedDouble, ShieldCheck, Zap, AlertCircle, Clock, CheckCircle2, ChevronRight, PhoneCall } from 'lucide-react';
import { LiveMap } from '../map/LiveMap';
import { EmergencyMatchCard } from '../common/EmergencyMatchCard';

export const DispatcherDashboard = () => {
  const { demoCase, advanceDemoStep, setCurrentRole, ambulances, hospitals, beds } = useEmergency();
  const [selectedCaseId, setSelectedCaseId] = useState(demoCase.id);

  // Compute live counts
  const availableAmbulancesCount = ambulances.filter(a => a.status === 'AVAILABLE').length;
  const enRouteAmbulancesCount = ambulances.filter(a => a.status === 'EN_ROUTE' || a.status === 'ASSIGNED').length;
  
  const availableIcuBeds = beds.filter(b => b.departmentId === 'dept-icu' && b.status === 'AVAILABLE').length;
  const availableCcuBeds = beds.filter(b => b.departmentId === 'dept-ccu' && b.status === 'AVAILABLE').length;
  const availableErBeds = beds.filter(b => b.departmentId === 'dept-er' && b.status === 'AVAILABLE').length;

  return (
    <div className="max-w-[1600px] mx-auto p-4 space-y-6">
      {/* Top Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-xl">
        <div>
          <div className="flex items-center space-x-2">
            <h2 className="text-xl font-black text-white tracking-tight font-mono">
              EMERGENCY COMMAND CENTRE
            </h2>
            <span className="px-2.5 py-0.5 text-xs font-mono bg-sky-950 text-sky-400 rounded-full border border-sky-800 font-bold">
              LIVE DISPATCH MATRIX
            </span>
          </div>
          <p className="text-xs text-slate-400">
            Real-Time Ambulance Dispatching, GIS Tracking & Hospital Bed Capacity Management
          </p>
        </div>

        {/* Dispatch Action Trigger */}
        <div className="flex items-center space-x-3">
          <button
            onClick={() => advanceDemoStep(1)}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-gradient-to-r from-sky-600 to-emerald-600 hover:from-sky-500 hover:to-emerald-500 text-white font-bold text-xs shadow-lg shadow-sky-600/30 transition transform active:scale-95"
          >
            <Zap className="w-4 h-4" />
            <span>CALCULATE SMART MATCH FOR ACTIVE CASE</span>
          </button>
        </div>
      </div>

      {/* Enterprise KPI Summary Ribbon */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-3">
        {[
          { label: 'Active Cases', val: '24', color: 'text-amber-400', border: 'border-amber-900/50' },
          { label: 'Available Fleet', val: `${availableAmbulancesCount}`, color: 'text-emerald-400', border: 'border-emerald-900/50' },
          { label: 'Fleet En Route', val: `${enRouteAmbulancesCount}`, color: 'text-sky-400', border: 'border-sky-900/50' },
          { label: 'Avg Response', val: '6.4 min', color: 'text-slate-200', border: 'border-slate-800' },
          { label: 'Avg Dispatch', val: '1.2 min', color: 'text-slate-200', border: 'border-slate-800' },
          { label: 'Available ICU', val: `${availableIcuBeds}`, color: 'text-emerald-400', border: 'border-emerald-900/50' },
          { label: 'Available CCU', val: `${availableCcuBeds}`, color: 'text-emerald-400', border: 'border-emerald-900/50' },
          { label: 'Available ER', val: `${availableErBeds}`, color: 'text-emerald-400', border: 'border-emerald-900/50' },
        ].map((kpi, i) => (
          <div key={i} className={`bg-slate-900/90 border ${kpi.border} p-3 rounded-xl shadow-lg flex flex-col justify-between`}>
            <span className="text-[10px] font-mono text-slate-400 uppercase font-semibold">{kpi.label}</span>
            <div className={`text-lg font-mono font-extrabold ${kpi.color}`}>{kpi.val}</div>
          </div>
        ))}
      </div>

      {/* Main Grid: GIS Map + Active Queue */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Live Map & Emergency Match Card */}
        <div className="lg:col-span-2 space-y-6">
          {/* Smart Match Recommendation Card */}
          <EmergencyMatchCard
            onConfirmDispatch={() => {
              advanceDemoStep(2); // Reserve Bed
              setTimeout(() => {
                advanceDemoStep(3); // Dispatch Ambulance
                setCurrentRole('er'); // Route to ER Pre-alert
              }, 800);
            }}
          />

          {/* Interactive GIS Live Map */}
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-2xl space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <h3 className="text-sm font-mono font-bold text-slate-200 uppercase flex items-center">
                <Truck className="w-4 h-4 text-sky-400 mr-2" />
                Live Fleet Positioning & Route Telemetry
              </h3>
              <span className="text-xs text-slate-400 font-mono">Durgapur Metropolitan Sector</span>
            </div>
            <LiveMap selectedAmbulanceId="amb-01" height="420px" />
          </div>
        </div>

        {/* Right 1 Col: Active Emergency Queue Panel */}
        <div className="space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-extrabold text-white uppercase font-mono flex items-center">
                <AlertCircle className="w-4 h-4 text-red-400 mr-2" />
                Active Emergency Queue (24)
              </h3>
              <span className="px-2 py-0.5 text-[10px] font-mono bg-red-950 text-red-400 rounded border border-red-800 font-bold">
                PRIORITY TRIAGE
              </span>
            </div>

            {/* Emergency Cards List */}
            <div className="space-y-3 max-h-[700px] overflow-y-auto pr-1">
              {/* Primary Active Demo Case Card */}
              <div className="bg-slate-950 border-2 border-sky-500/60 p-4 rounded-xl space-y-2 shadow-lg relative">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-extrabold text-sky-400">#{demoCase.id}</span>
                  <span className="px-2 py-0.5 text-[10px] font-mono font-bold bg-amber-950 text-amber-300 rounded border border-amber-800">
                    {demoCase.status}
                  </span>
                </div>
                <div className="font-extrabold text-white text-sm">
                  {demoCase.patient.name} ({demoCase.patient.age}M)
                </div>
                <p className="text-xs text-amber-300 font-medium">{demoCase.emergencyCategory}</p>
                <p className="text-[11px] text-slate-400 leading-snug">{demoCase.symptoms}</p>
                
                <div className="pt-2 border-t border-slate-900 text-[11px] font-mono space-y-1">
                  <div className="flex justify-between text-slate-300">
                    <span>Rec. Ambulance:</span>
                    <span className="font-bold text-sky-400">{demoCase.ambulanceCode} (ALS)</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Target Hospital:</span>
                    <span className="font-bold text-white font-mono">{demoCase.hospitalName.split(' ')[0]}</span>
                  </div>
                  <div className="flex justify-between text-slate-300">
                    <span>Reserved Bed:</span>
                    <span className="font-bold text-emerald-400">{demoCase.bedId}</span>
                  </div>
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    onClick={() => {
                      advanceDemoStep(2);
                      advanceDemoStep(3);
                      setCurrentRole('er');
                    }}
                    className="px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs shadow transition flex items-center space-x-1"
                  >
                    <span>Dispatch & Notify ER</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Mock Queue Item 2 */}
              <div className="bg-slate-950 border border-slate-800 p-3.5 rounded-xl space-y-1 opacity-80">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-slate-300">#EMG-2026-00483</span>
                  <span className="px-2 py-0.5 text-[10px] font-mono bg-emerald-950 text-emerald-400 rounded border border-emerald-800">EN_ROUTE</span>
                </div>
                <div className="font-bold text-white text-xs">Amina Khatun (34F)</div>
                <p className="text-[11px] text-slate-400">Road Traffic Accident (Polytrauma)</p>
                <div className="text-[10px] font-mono text-slate-400">Apex Trauma | Bed APEX-ER-002</div>
              </div>

              {/* Mock Queue Item 3 */}
              <div className="bg-slate-950 border border-slate-800 p-3.5 rounded-xl space-y-1 opacity-80">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-slate-300">#EMG-2026-00484</span>
                  <span className="px-2 py-0.5 text-[10px] font-mono bg-sky-950 text-sky-400 rounded border border-sky-800 font-bold">DISPATCHED</span>
                </div>
                <div className="font-bold text-white text-xs">Prakash Roy (51M)</div>
                <p className="text-[11px] text-slate-400">Acute Respiratory Failure</p>
                <div className="text-[10px] font-mono text-slate-400">MetroCare | Bed METRO-ICU-004</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
