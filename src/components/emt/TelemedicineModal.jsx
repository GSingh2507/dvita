import React from 'react';
import { Video, Mic, MicOff, VideoOff, PhoneOff, ShieldCheck, Heart, Stethoscope, MessageSquare } from 'lucide-react';
import { useEmergency } from '../../context/EmergencyContext';

export const TelemedicineModal = () => {
  const { telemedicineModalOpen, setTelemedicineModalOpen, demoCase } = useEmergency();

  if (!telemedicineModalOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-700 rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl space-y-0">
        {/* Header */}
        <div className="bg-slate-950 p-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Video className="w-5 h-5 text-emerald-400 animate-pulse" />
            <h3 className="text-sm font-extrabold text-white font-mono uppercase tracking-wider">
              AMBULANCE-TO-DOCTOR TELEMEDICINE CONSOLE
            </h3>
          </div>
          <span className="px-3 py-1 rounded-full bg-emerald-950 border border-emerald-800 text-emerald-400 text-xs font-mono font-bold">
            ENCRYPTED HD WEBRTC STREAM
          </span>
        </div>

        {/* Main Video View Split */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-0 bg-slate-950 min-h-[380px]">
          {/* Main Video Stream Frame (Doctor & EMT) */}
          <div className="md:col-span-2 relative bg-slate-950 border-r border-slate-800 p-4 flex flex-col justify-between">
            {/* Simulated Video Placeholder */}
            <div className="w-full h-64 bg-slate-900 rounded-2xl border border-slate-800 relative overflow-hidden flex items-center justify-center">
              <div className="text-center space-y-2">
                <div className="w-16 h-16 rounded-full bg-sky-600/30 border border-sky-500/50 mx-auto flex items-center justify-center">
                  <Stethoscope className="w-8 h-8 text-sky-400" />
                </div>
                <div className="font-extrabold text-white text-sm">{demoCase.assignedDoctor}</div>
                <p className="text-xs text-emerald-400 font-mono">Connected • Cardiology Tele-Consult</p>
              </div>

              {/* PiP EMT View */}
              <div className="absolute bottom-3 right-3 w-28 h-20 bg-slate-950 border border-slate-700 rounded-xl p-1 shadow-xl flex items-center justify-center">
                <span className="text-[10px] font-mono text-slate-400 font-bold">EMT Cam</span>
              </div>
            </div>

            {/* Video Control Bar */}
            <div className="flex items-center justify-center space-x-4 pt-3">
              <button className="w-10 h-10 rounded-full bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center transition">
                <Mic className="w-5 h-5 text-emerald-400" />
              </button>
              <button className="w-10 h-10 rounded-full bg-slate-800 hover:bg-slate-700 text-white flex items-center justify-center transition">
                <Video className="w-5 h-5 text-emerald-400" />
              </button>
              <button
                onClick={() => setTelemedicineModalOpen(false)}
                className="w-12 h-12 rounded-full bg-red-600 hover:bg-red-500 text-white flex items-center justify-center shadow-lg transition"
              >
                <PhoneOff className="w-6 h-6" />
              </button>
            </div>
          </div>

          {/* Right Telemetry Overlay Panel */}
          <div className="p-4 bg-slate-900 space-y-4 text-xs font-mono">
            <div className="border-b border-slate-800 pb-2 font-bold text-sky-400 uppercase">
              Shared Patient Vitals
            </div>

            <div className="space-y-2 text-slate-300">
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span>Heart Rate:</span>
                <strong className="text-emerald-400">{demoCase.vitals.hr} bpm</strong>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span>Blood Pressure:</span>
                <strong className="text-rose-400">{demoCase.vitals.bpSystolic}/{demoCase.vitals.bpDiastolic}</strong>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span>SpO2 Saturation:</span>
                <strong className="text-sky-400">{demoCase.vitals.spo2}%</strong>
              </div>
              <div className="flex justify-between py-1 border-b border-slate-800">
                <span>ECG Finding:</span>
                <strong className="text-amber-300 text-[10px]">Anteroseptal STEMI</strong>
              </div>
            </div>

            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1">
              <span className="text-[10px] text-slate-400 block font-bold">Doctor Orders:</span>
              <p className="text-[11px] text-emerald-300">"Administer Aspirin 325mg chewable & maintain O2 at 4L/min. Cath lab ready."</p>
            </div>
          </div>
        </div>

        {/* Disclaimer Bar */}
        <div className="bg-slate-950 p-3 border-t border-slate-800 text-[11px] text-slate-400 text-center font-mono">
          * Authorized doctor consultation portal. All video and clinical audio is encrypted and logged in compliance with healthcare data protection standards.
        </div>
      </div>
    </div>
  );
};
