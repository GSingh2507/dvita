import React, { useState } from 'react';
import { useEmergency } from '../../context/EmergencyContext';
import { Activity, Clock, CheckCircle2, AlertTriangle, Stethoscope, BedDouble, Truck, UserCheck, ShieldAlert, ArrowRight } from 'lucide-react';

export const ErDashboard = () => {
  const { demoCase, advanceDemoStep, setCurrentRole, updateBedStatus } = useEmergency();
  const [alertAccepted, setAlertAccepted] = useState(demoCase.stepIndex >= 4);

  const handleAcceptPreAlert = () => {
    setAlertAccepted(true);
    advanceDemoStep(4); // Mark ER alerted
  };

  const handleHandoverPatient = () => {
    advanceDemoStep(8); // Patient Handover
    setTimeout(() => {
      advanceDemoStep(9); // Bed Occupied
      setCurrentRole('superAdmin'); // Route to analytics / invoice
    }, 1000);
  };

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-rose-600/20 border border-rose-500/40 flex items-center justify-center">
            <Activity className="w-6 h-6 text-rose-400" />
          </div>
          <div>
            <h2 className="text-xl font-extrabold text-white font-mono tracking-tight">
              VEDA HOSPITAL — EMERGENCY DEPARTMENT (ER)
            </h2>
            <p className="text-xs text-slate-400">
              Live Pre-Arrival Alerts, Trauma Bay Assignment & Digital Handover Console
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-2">
          <span className="px-3 py-1 text-xs font-mono font-bold bg-emerald-950 text-emerald-400 rounded-full border border-emerald-800">
            Trauma Bay 2 Active
          </span>
        </div>
      </div>

      {/* SECTION 1: INCOMING PRE-ARRIVAL ALERT CARD */}
      <div className="bg-gradient-to-r from-red-950/80 via-slate-900 to-slate-900 border-2 border-red-500/60 p-6 rounded-3xl shadow-2xl space-y-5 relative overflow-hidden">
        <div className="flex items-center justify-between border-b border-red-900/60 pb-3">
          <div className="flex items-center space-x-2">
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
            </span>
            <h3 className="text-base font-extrabold text-red-400 font-mono tracking-wider uppercase">
              INCOMING EMERGENCY PRE-ARRIVAL ALERT
            </h3>
          </div>
          <div className="flex items-center space-x-2">
            <Clock className="w-4 h-4 text-amber-400 animate-pulse" />
            <span className="text-sm font-mono font-bold text-amber-300">ETA: 16 MINUTES</span>
          </div>
        </div>

        {/* Patient Summary Breakdown */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 bg-slate-950/90 p-4 rounded-2xl border border-slate-800 text-xs">
          <div>
            <span className="text-slate-400 font-mono block">Patient Profile:</span>
            <div className="font-extrabold text-white text-sm mt-0.5">{demoCase.patient.name} ({demoCase.patient.age}M)</div>
            <span className="text-[11px] text-amber-300 font-mono">Blood: {demoCase.patient.bloodGroup}</span>
          </div>
          <div>
            <span className="text-slate-400 font-mono block">Emergency Triage:</span>
            <div className="font-bold text-rose-400 mt-0.5">{demoCase.emergencyCategory}</div>
            <p className="text-[11px] text-slate-300 line-clamp-1">{demoCase.symptoms}</p>
          </div>
          <div>
            <span className="text-slate-400 font-mono block">Assigned Bed:</span>
            <div className="font-mono font-extrabold text-emerald-400 text-sm mt-0.5">{demoCase.bedId}</div>
            <span className="text-[11px] text-slate-400 font-mono">Res ID: {demoCase.reservationId}</span>
          </div>
          <div>
            <span className="text-slate-400 font-mono block">Clinical Team:</span>
            <div className="font-bold text-sky-400 mt-0.5">{demoCase.assignedDoctor}</div>
            <span className="text-[11px] text-emerald-400 font-mono">Cath Lab Prepared</span>
          </div>
        </div>

        {/* Action Buttons Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div className="flex items-center space-x-2 text-xs font-mono text-slate-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Requirements: Cardiac Monitor, Defibrillator, Cath Lab On-Call</span>
          </div>

          <div className="flex items-center space-x-2">
            {!alertAccepted ? (
              <button
                onClick={handleAcceptPreAlert}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-xs shadow-lg shadow-emerald-600/30 transition transform active:scale-95 flex items-center space-x-1.5"
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>ACCEPT PATIENT & PREPARE BAY</span>
              </button>
            ) : (
              <button
                onClick={handleHandoverPatient}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-sky-600 to-emerald-600 hover:from-sky-500 hover:to-emerald-500 text-white font-extrabold text-xs shadow-lg shadow-sky-600/30 transition transform active:scale-95 flex items-center space-x-1.5"
              >
                <UserCheck className="w-4 h-4" />
                <span>CONFIRM DIGITAL PATIENT HANDOVER</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* SECTION 2: LIVE ER QUEUE & BED ASSIGNMENTS */}
      <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-xl space-y-4">
        <h3 className="text-sm font-extrabold text-white font-mono uppercase">
          Active ER Bay Queue & Pre-Arrival Status
        </h3>

        <div className="space-y-3">
          <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl flex items-center justify-between text-xs">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 rounded-lg bg-sky-950 border border-sky-800 flex items-center justify-center font-bold text-sky-400">
                01
              </div>
              <div>
                <div className="font-bold text-white text-sm">{demoCase.patient.name}</div>
                <div className="text-slate-400">Case #{demoCase.id} | Ambulance: {demoCase.ambulanceCode}</div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <span className="font-mono text-emerald-400 font-bold">BED: {demoCase.bedId}</span>
              <span className="px-2.5 py-1 rounded bg-amber-950 text-amber-300 font-mono font-bold text-[10px]">
                {demoCase.status}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
