import React from 'react';
import { useEmergency } from '../../context/EmergencyContext';
import { ShieldCheck, Truck, Hospital, BedDouble, Stethoscope, CheckCircle2, Clock, MapPin, Zap, AlertCircle } from 'lucide-react';

export const EmergencyMatchCard = ({ onConfirmDispatch }) => {
  const { demoCase } = useEmergency();

  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-900 to-sky-950 border-2 border-sky-500/40 rounded-2xl p-5 shadow-2xl relative overflow-hidden">
      {/* Glow Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-sky-500/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none"></div>

      {/* Header Badge */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
        <div className="flex items-center space-x-2">
          <span className="flex h-3 w-3 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </span>
          <h3 className="font-extrabold text-sm tracking-wider uppercase text-emerald-400 font-mono">
            RECOMMENDED EMERGENCY DESTINATION (EMERGENCY MATCH™)
          </h3>
        </div>
        <span className="px-2.5 py-1 text-[11px] font-mono bg-sky-950 text-sky-300 rounded-full border border-sky-800 font-bold">
          AI SCORE: 98/100
        </span>
      </div>

      {/* Main 3-Way Combination Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        {/* Ambulance Card */}
        <div className="bg-slate-950/80 border border-slate-800 p-3.5 rounded-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono text-slate-400 font-semibold uppercase flex items-center">
                <Truck className="w-3.5 h-3.5 text-sky-400 mr-1" />
                Best Ambulance
              </span>
              <span className="text-xs font-mono font-bold text-sky-400">ETA 7 mins</span>
            </div>
            <div className="text-base font-bold text-white mb-1">
              ALS-04 <span className="text-xs text-slate-400 font-normal">({demoCase.ambulanceId})</span>
            </div>
            <p className="text-xs text-slate-300 mb-2">Advanced Life Support (ALS)</p>
            <div className="flex flex-wrap gap-1">
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800">Defibrillator</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800">12-Lead ECG</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-950 text-emerald-400 border border-emerald-800">Qualified EMT</span>
            </div>
          </div>
          <div className="mt-3 pt-2 border-t border-slate-900 text-[11px] text-slate-400">
            Driver: {demoCase.driverName}
          </div>
        </div>

        {/* Hospital Card */}
        <div className="bg-slate-950/80 border border-slate-800 p-3.5 rounded-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono text-slate-400 font-semibold uppercase flex items-center">
                <Hospital className="w-3.5 h-3.5 text-sky-400 mr-1" />
                Best Hospital
              </span>
              <span className="text-xs font-mono font-bold text-amber-400">Hospital ETA 16 mins</span>
            </div>
            <div className="text-base font-bold text-white mb-1">
              Veda Hospital & Hub
            </div>
            <p className="text-xs text-slate-300 mb-2 flex items-center">
              <MapPin className="w-3 h-3 text-slate-400 mr-1 shrink-0" />
              City Centre, Durgapur (8.4 km)
            </p>
            <div className="flex flex-wrap gap-1">
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-sky-950 text-sky-300 border border-sky-800">Cath Lab Ready</span>
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-sky-950 text-sky-300 border border-sky-800">Cardiologist On Duty</span>
            </div>
          </div>
          <div className="mt-3 pt-2 border-t border-slate-900 text-[11px] text-slate-400 flex items-center">
            <Stethoscope className="w-3 h-3 text-emerald-400 mr-1" />
            {demoCase.assignedDoctor}
          </div>
        </div>

        {/* Reserved Bed Card */}
        <div className="bg-slate-950/80 border border-slate-800 p-3.5 rounded-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-mono text-slate-400 font-semibold uppercase flex items-center">
                <BedDouble className="w-3.5 h-3.5 text-emerald-400 mr-1" />
                Matched Bed
              </span>
              <span className="px-1.5 py-0.5 text-[10px] font-mono bg-emerald-950 text-emerald-300 rounded border border-emerald-800 font-bold">
                RESERVED
              </span>
            </div>
            <div className="text-lg font-mono font-extrabold text-emerald-400 mb-1">
              BED #VEDA-CCU-007
            </div>
            <p className="text-xs text-slate-300 mb-2">Cardiac Care Unit (CCU)</p>
            <div className="text-[11px] font-mono text-slate-400 space-y-0.5">
              <div>Reservation ID: <strong className="text-sky-300">VEDA-ER-00482</strong></div>
              <div>Ventilator: <span className="text-emerald-400">AVAILABLE</span></div>
            </div>
          </div>
          <div className="mt-3 pt-2 border-t border-slate-900 text-[11px] text-slate-400">
            Auto-held for 30 minutes
          </div>
        </div>
      </div>

      {/* Decision Support Disclaimer */}
      <div className="bg-slate-950/60 border border-slate-800/80 rounded-xl p-3 flex items-start space-x-2.5 mb-4">
        <ShieldCheck className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
        <div className="text-xs text-slate-300 leading-relaxed">
          <strong className="text-sky-400">Clinical Decision Support Rationale:</strong> Patient identified with acute STEMI indicators. Candidate Ambulance B (ALS-04) chosen over nearer BLS units due to cardiac monitor & defibrillator requirement. Candidate Hospital (Veda Hospital) selected due to immediate CCU bed availability and active Cath Lab.
          <span className="block text-[11px] text-slate-400 mt-1 font-mono">
            * AI recommendation is decision support only. Trained dispatcher remains responsible for final dispatch authorization.
          </span>
        </div>
      </div>

      {/* Action Button */}
      {onConfirmDispatch && (
        <div className="flex justify-end">
          <button
            onClick={onConfirmDispatch}
            className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/30 transition transform active:scale-95"
          >
            <Zap className="w-4 h-4" />
            <span>CONFIRM DISPATCH & RESERVE BED VEDA-CCU-007</span>
          </button>
        </div>
      )}
    </div>
  );
};
