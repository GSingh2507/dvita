import React from 'react';
import { useEmergency } from '../../context/EmergencyContext';
import { Play, RotateCcw, AlertTriangle, CheckCircle2, ChevronRight, ShieldAlert, Activity, ArrowRight } from 'lucide-react';

export const ScenarioBar = () => {
  const { demoCase, advanceDemoStep, currentRole, setCurrentRole } = useEmergency();

  const steps = [
    { num: 0, label: '1. Patient SOS Call', role: 'patient' },
    { num: 1, label: '2. Smart Match Engine', role: 'dispatcher' },
    { num: 2, label: '3. Reserve CCU-07 Bed', role: 'bedManager' },
    { num: 3, label: '4. Dispatch ALS-04', role: 'dispatcher' },
    { num: 4, label: '5. ER Pre-Arrival Alert', role: 'er' },
    { num: 5, label: '6. ePCR & Vitals Stream', role: 'emt' },
    { num: 6, label: '7. Telemedicine Call', role: 'emt' },
    { num: 7, label: '8. Ambulance Arrival', role: 'driver' },
    { num: 8, label: '9. Digital Handover', role: 'er' },
    { num: 9, label: '10. Bed Occupied', role: 'bedManager' },
    { num: 10, label: '11. Invoice & Analytics', role: 'superAdmin' },
  ];

  const currentStepObj = steps.find(s => s.num === demoCase.stepIndex) || steps[0];

  return (
    <div className="bg-slate-900 border-b border-sky-900/50 px-4 py-2.5 shadow-inner">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        {/* Interactive Scenario Title */}
        <div className="flex items-center space-x-2.5">
          <div className="px-2.5 py-1 rounded-md bg-amber-500/10 border border-amber-500/30 flex items-center space-x-1.5 text-amber-400 text-xs font-mono font-bold">
            <Play className="w-3.5 h-3.5 fill-amber-400 animate-pulse" />
            <span>INTERACTIVE DEMO SCENARIO</span>
          </div>
          <span className="text-xs text-slate-300 font-medium hidden lg:inline">
            <strong className="text-sky-300">Case #EMG-2026-00482:</strong> Rabindra Nath Sen (62M, STEMI Cardiac)
          </span>
        </div>

        {/* Step-by-step Quick Actions */}
        <div className="flex items-center space-x-1 overflow-x-auto max-w-full py-1">
          {steps.map((s) => {
            const isDone = demoCase.stepIndex > s.num;
            const isCurrent = demoCase.stepIndex === s.num;
            return (
              <button
                key={s.num}
                onClick={() => {
                  advanceDemoStep(s.num);
                  setCurrentRole(s.role);
                }}
                className={`px-2 py-1 rounded text-[11px] font-mono whitespace-nowrap flex items-center space-x-1 transition-all ${
                  isCurrent
                    ? 'bg-sky-500 text-white font-bold ring-2 ring-sky-300 shadow-md shadow-sky-500/30'
                    : isDone
                    ? 'bg-emerald-950/80 text-emerald-300 border border-emerald-800/60'
                    : 'bg-slate-800/80 text-slate-400 hover:text-slate-200 border border-slate-700/60'
                }`}
              >
                {isDone ? <CheckCircle2 className="w-3 h-3 text-emerald-400" /> : null}
                <span>{s.label}</span>
              </button>
            );
          })}
        </div>

        {/* Next Step / Reset Trigger */}
        <div className="flex items-center space-x-2 shrink-0">
          {demoCase.stepIndex < 10 ? (
            <button
              onClick={() => {
                const nextNum = demoCase.stepIndex + 1;
                const targetRole = steps[nextNum]?.role || currentRole;
                advanceDemoStep(nextNum);
                setCurrentRole(targetRole);
              }}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold shadow-lg shadow-emerald-600/30 transition transform active:scale-95"
            >
              <span>Next Step ({demoCase.stepIndex + 1}/10)</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              onClick={() => {
                advanceDemoStep(0);
                setCurrentRole('patient');
              }}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg bg-sky-700 hover:bg-sky-600 text-white text-xs font-semibold shadow-lg transition"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Restart Demo</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
