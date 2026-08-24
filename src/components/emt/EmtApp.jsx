import React from 'react';
import { useEmergency } from '../../context/EmergencyContext';
import { Stethoscope, Video, Wifi, WifiOff, RefreshCw, Activity, FileText, CheckCircle2 } from 'lucide-react';
import { VitalsMonitor } from './VitalsMonitor';
import { EpcrForm } from './EpcrForm';
import { TelemedicineModal } from './TelemedicineModal';

export const EmtApp = () => {
  const { demoCase, setTelemedicineModalOpen, isOffline, syncStatus, toggleOfflineMode, advanceDemoStep, setCurrentRole } = useEmergency();

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      {/* Header Banner & Offline Sync Toggle */}
      <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-teal-600/20 border border-teal-500/40 flex items-center justify-center">
            <Stethoscope className="w-6 h-6 text-teal-400" />
          </div>
          <div>
            <h2 className="text-lg font-black text-white font-mono">PARAMEDIC / EMT CLINICAL CONSOLE</h2>
            <p className="text-xs text-slate-400">Paramedic: {demoCase.emtName} | Unit: {demoCase.ambulanceCode}</p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-3">
          {/* Offline Sync Button */}
          <button
            onClick={toggleOfflineMode}
            className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl border text-xs font-mono font-bold transition ${
              isOffline
                ? 'bg-amber-950/80 border-amber-700 text-amber-300'
                : 'bg-emerald-950/80 border-emerald-800 text-emerald-400'
            }`}
          >
            {isOffline ? <WifiOff className="w-3.5 h-3.5" /> : <Wifi className="w-3.5 h-3.5" />}
            <span>STATUS: {syncStatus}</span>
          </button>

          {/* Telemedicine Trigger */}
          <button
            onClick={() => {
              setTelemedicineModalOpen(true);
              advanceDemoStep(6); // Telemedicine active
            }}
            className="flex items-center space-x-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-teal-600 to-emerald-600 hover:from-teal-500 hover:to-emerald-500 text-white font-extrabold text-xs shadow-lg shadow-teal-600/30 transition transform active:scale-95"
          >
            <Video className="w-4 h-4" />
            <span>LAUNCH TELEMEDICINE</span>
          </button>
        </div>
      </div>

      {/* LIVE VITALS TELEMETRY STREAM */}
      <VitalsMonitor vitals={demoCase.vitals} />

      {/* DIGITAL ePCR FORM */}
      <EpcrForm />

      {/* Handover Button */}
      <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-xl flex justify-between items-center">
        <div className="text-xs text-slate-400 font-mono">
          Ready for ER Arrival & Handover?
        </div>
        <button
          onClick={() => {
            advanceDemoStep(7); // Arrival at hospital
            setCurrentRole('er'); // Switch to ER for digital handover confirmation
          }}
          className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-xs shadow-lg shadow-emerald-600/30 transition"
        >
          PROCEED TO ER HANDOVER (STEP 8)
        </button>
      </div>

      {/* Telemedicine Modal Window */}
      <TelemedicineModal />
    </div>
  );
};
