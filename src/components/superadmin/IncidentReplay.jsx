import React, { useState } from 'react';
import { useEmergency } from '../../context/EmergencyContext';
import { Play, Pause, RotateCcw, Clock, CheckCircle2, MapPin, Truck, Hospital, BedDouble } from 'lucide-react';

export const IncidentReplay = () => {
  const { demoCase } = useEmergency();
  const [replayStep, setReplayStep] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const timelineSteps = [
    { time: '12:30:00', title: 'Emergency SOS Received', desc: 'Call initiated by patient Rabindra Nath Sen (+91 98301 22998) in Steel Township.', role: 'PATIENT' },
    { time: '12:31:05', title: 'Smart Match Engine Evaluated', desc: 'CDSS selected Veda Hospital CCU-07 Bed + ALS-04 Ambulance (Score 98/100).', role: 'CDSS AI' },
    { time: '12:31:40', title: 'Bed VEDA-CCU-007 Reserved', desc: 'Reservation ID VEDA-ER-00482 auto-generated and locked for 30 minutes.', role: 'BED MANAGER' },
    { time: '12:32:00', title: 'Ambulance ALS-04 Dispatched', desc: 'Driver Ramesh Sharma acknowledged route navigation. Live GPS stream active.', role: 'DISPATCHER' },
    { time: '12:32:30', title: 'ER Pre-Arrival Alert Accepted', desc: 'Dr. Anirban Roy notified; Cath Lab team placed on active standby.', role: 'ER HOSPITAL' },
    { time: '12:37:15', title: 'Paramedic Live Telemetry Stream', desc: 'STEMI ECG pattern transmuted via 5G telemetry; Aspirin 325mg administered.', role: 'EMT' },
    { time: '12:46:00', title: 'Ambulance Arrival & Digital Handover', desc: 'Patient received at Veda ER Bay 2. Digital handover signed.', role: 'ER & DRIVER' },
    { time: '12:47:00', title: 'Bed Occupied & Case Archived', desc: 'Bed CCU-07 state updated to OCCUPIED. Invoice #INV-00482 generated.', role: 'SYSTEM' }
  ];

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-2">
          <Clock className="w-5 h-5 text-sky-400" />
          <h3 className="text-base font-extrabold text-white font-mono uppercase">
            INCIDENT REPLAY & GIS TIMELINE AUDIT
          </h3>
        </div>
        <span className="px-2.5 py-1 text-xs font-mono bg-sky-950 text-sky-300 rounded border border-sky-800">
          Case #EMG-2026-00482
        </span>
      </div>

      {/* Replay Controls */}
      <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setReplayStep(prev => (prev + 1) % timelineSteps.length)}
            className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs flex items-center space-x-1.5 transition"
          >
            <Play className="w-4 h-4 fill-white" />
            <span>Step Forward ({replayStep + 1}/{timelineSteps.length})</span>
          </button>

          <button
            onClick={() => setReplayStep(0)}
            className="p-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700 transition"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        </div>

        <span className="text-xs font-mono text-sky-400 font-bold">
          Active Replay Timestamp: {timelineSteps[replayStep].time}
        </span>
      </div>

      {/* Timeline Steps Display */}
      <div className="relative border-l-2 border-slate-800 pl-6 space-y-6">
        {timelineSteps.map((step, idx) => {
          const isActive = idx === replayStep;
          const isPassed = idx <= replayStep;
          return (
            <div key={idx} className="relative">
              {/* Dot icon */}
              <div className={`absolute -left-[31px] top-0 w-4 h-4 rounded-full border-2 ${
                isActive ? 'bg-sky-500 border-white ring-4 ring-sky-500/30' : isPassed ? 'bg-emerald-500 border-slate-900' : 'bg-slate-900 border-slate-700'
              }`}></div>

              <div className={`p-4 rounded-xl border transition ${
                isActive ? 'bg-slate-950 border-sky-500 shadow-lg' : 'bg-slate-950/60 border-slate-800/80'
              }`}>
                <div className="flex items-center justify-between mb-1">
                  <span className="font-mono text-xs font-bold text-sky-400">{step.time}</span>
                  <span className="px-2 py-0.5 text-[9px] font-mono font-bold bg-slate-900 text-slate-300 rounded border border-slate-800">
                    {step.role}
                  </span>
                </div>
                <div className="font-bold text-white text-sm">{step.title}</div>
                <p className="text-xs text-slate-300 mt-1">{step.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
