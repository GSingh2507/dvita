import React, { useState } from 'react';
import { useEmergency } from '../../context/EmergencyContext';
import { Truck, MapPin, Navigation, ShieldCheck, CheckCircle2, Clock, AlertTriangle, PhoneCall } from 'lucide-react';

export const DriverApp = () => {
  const { ambulances, updateAmbulanceStatus, demoCase, advanceDemoStep, setCurrentRole } = useEmergency();
  const activeAmb = ambulances.find(a => a.id === 'amb-01') || ambulances[0];

  const statuses = [
    'AVAILABLE',
    'ASSIGNED',
    'EN_ROUTE',
    'ARRIVED',
    'PATIENT_ONBOARD',
    'AT_HOSPITAL',
    'COMPLETED'
  ];

  return (
    <div className="max-w-xl mx-auto p-4 space-y-6">
      {/* Mobile Driver Header */}
      <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-xl flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-sky-600/20 border border-sky-500/40 flex items-center justify-center">
            <Truck className="w-6 h-6 text-sky-400" />
          </div>
          <div>
            <h2 className="text-lg font-black text-white font-mono">{activeAmb.code} ({activeAmb.regNumber})</h2>
            <p className="text-xs text-slate-400">Driver: {activeAmb.driver}</p>
          </div>
        </div>

        <span className="px-3 py-1 rounded-full bg-emerald-950 border border-emerald-800 text-emerald-400 font-mono text-xs font-bold">
          {activeAmb.status}
        </span>
      </div>

      {/* ACTIVE EMERGENCY DISPATCH CARD */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-2xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <span className="text-xs font-mono font-bold text-sky-400 uppercase">Assigned Emergency Dispatch</span>
          <span className="text-xs font-mono text-amber-300">ETA: 7 mins to patient</span>
        </div>

        <div className="space-y-3 text-xs">
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <div className="text-slate-400 font-mono">Patient Pickup Address:</div>
            <div className="font-extrabold text-white text-sm flex items-start">
              <MapPin className="w-4 h-4 text-red-500 mr-1.5 shrink-0 mt-0.5" />
              {demoCase.patient.locationName}
            </div>
            <div className="text-slate-300 font-medium pt-1">
              Patient: {demoCase.patient.name} ({demoCase.patient.age}M) | Phone: {demoCase.patient.phone}
            </div>
          </div>

          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
            <div className="text-slate-400 font-mono">Target Destination Hospital:</div>
            <div className="font-extrabold text-sky-400 text-sm flex items-start">
              <Navigation className="w-4 h-4 text-sky-400 mr-1.5 shrink-0 mt-0.5" />
              {demoCase.hospitalName}
            </div>
            <div className="text-emerald-400 font-mono font-bold">
              Reserved Bed: {demoCase.bedId}
            </div>
          </div>
        </div>

        {/* STATUS LIFECYCLE CONTROLS */}
        <div className="space-y-2 pt-2">
          <label className="text-xs font-mono text-slate-400 font-bold block uppercase">
            Update Trip Status Lifecycle:
          </label>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {statuses.map(st => {
              const isActive = activeAmb.status === st;
              return (
                <button
                  key={st}
                  onClick={() => {
                    updateAmbulanceStatus(activeAmb.id, st);
                    if (st === 'EN_ROUTE') advanceDemoStep(3);
                    if (st === 'ARRIVED') advanceDemoStep(7);
                    if (st === 'AT_HOSPITAL') {
                      advanceDemoStep(7);
                      setCurrentRole('emt');
                    }
                  }}
                  className={`py-2 px-3 rounded-xl text-[11px] font-mono font-bold transition ${
                    isActive
                      ? 'bg-sky-600 text-white shadow-lg ring-2 ring-sky-300'
                      : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-slate-800'
                  }`}
                >
                  {st}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* AMBULANCE READINESS EQUIPMENT CHECKLIST */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-sm font-bold text-white font-mono uppercase flex items-center">
            <ShieldCheck className="w-4 h-4 text-emerald-400 mr-2" />
            Ambulance Readiness Checklist
          </h3>
          <span className="px-2 py-0.5 text-[10px] font-mono bg-emerald-950 text-emerald-400 rounded border border-emerald-800 font-bold">
            READY FOR DISPATCH
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs font-mono">
          {activeAmb.equipment.map((eq, i) => (
            <div key={i} className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 flex items-center justify-between text-emerald-400">
              <span>{eq}</span>
              <CheckCircle2 className="w-3.5 h-3.5" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
