import React, { useState } from 'react';
import { useEmergency } from '../../context/EmergencyContext';
import { FileText, Save, CheckCircle2, Clock, Stethoscope, Heart, ShieldCheck, User } from 'lucide-react';

export const EpcrForm = () => {
  const { demoCase, setDemoCase, addAuditLog } = useEmergency();
  const [saved, setSaved] = useState(false);
  const [formData, setFormData] = useState({
    chiefComplaint: demoCase.epcr.chiefComplaint,
    initialAssessment: demoCase.epcr.initialAssessment,
    oxygenAdministered: demoCase.epcr.oxygenAdministered,
    medicationsGiven: demoCase.epcr.medicationsGiven,
    procedures: demoCase.epcr.procedures,
    clinicalNotes: demoCase.epcr.clinicalNotes
  });

  const handleSave = (e) => {
    e.preventDefault();
    setDemoCase(prev => ({
      ...prev,
      epcr: { ...prev.epcr, ...formData }
    }));
    setSaved(true);
    addAuditLog('EPCR_UPDATED', 'Paramedic updated clinical assessment and treatment notes', 'EMT Paramedic');
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-2">
          <FileText className="w-5 h-5 text-sky-400" />
          <h3 className="text-base font-extrabold text-white font-mono uppercase">
            ELECTRONIC PATIENT CARE REPORT (ePCR)
          </h3>
        </div>
        <span className="px-2.5 py-1 text-xs font-mono bg-sky-950 text-sky-400 rounded border border-sky-800">
          Case #{demoCase.id}
        </span>
      </div>

      <form onSubmit={handleSave} className="space-y-4 text-xs font-mono">
        {/* Demographics Card */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
          <span className="text-slate-400 uppercase font-bold block text-[10px] text-sky-400">Patient Demographics</span>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-slate-200">
            <div>Name: <strong className="text-white">{demoCase.patient.name}</strong></div>
            <div>Age/Sex: <strong className="text-white">{demoCase.patient.age} / {demoCase.patient.gender}</strong></div>
            <div>Blood: <strong className="text-emerald-400">{demoCase.patient.bloodGroup}</strong></div>
            <div>ABHA ID: <strong className="text-sky-300">{demoCase.patient.abhaId}</strong></div>
          </div>
        </div>

        {/* Clinical Assessments */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-slate-400 block mb-1">Chief Complaint</label>
            <textarea
              rows="2"
              value={formData.chiefComplaint}
              onChange={(e) => setFormData({ ...formData, chiefComplaint: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-sky-500"
            ></textarea>
          </div>

          <div>
            <label className="text-slate-400 block mb-1">Initial Physical Assessment</label>
            <textarea
              rows="2"
              value={formData.initialAssessment}
              onChange={(e) => setFormData({ ...formData, initialAssessment: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-sky-500"
            ></textarea>
          </div>
        </div>

        {/* Treatments & Medications */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-slate-400 block mb-1">Oxygen & Airway</label>
            <input
              type="text"
              value={formData.oxygenAdministered}
              onChange={(e) => setFormData({ ...formData, oxygenAdministered: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-sky-500"
            />
          </div>

          <div>
            <label className="text-slate-400 block mb-1">Medications Administered</label>
            <input
              type="text"
              value={formData.medicationsGiven}
              onChange={(e) => setFormData({ ...formData, medicationsGiven: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-sky-500"
            />
          </div>

          <div>
            <label className="text-slate-400 block mb-1">Procedures Performed</label>
            <input
              type="text"
              value={formData.procedures}
              onChange={(e) => setFormData({ ...formData, procedures: e.target.value })}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-sky-500"
            />
          </div>
        </div>

        <div>
          <label className="text-slate-400 block mb-1">Clinical Notes & Handover Recommendations</label>
          <textarea
            rows="3"
            value={formData.clinicalNotes}
            onChange={(e) => setFormData({ ...formData, clinicalNotes: e.target.value })}
            className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:outline-none focus:border-sky-500"
          ></textarea>
        </div>

        {/* Save button */}
        <div className="flex items-center justify-between pt-2">
          {saved && (
            <span className="text-emerald-400 flex items-center font-bold">
              <CheckCircle2 className="w-4 h-4 mr-1" />
              ePCR Saved & Transmitted
            </span>
          )}
          <button
            type="submit"
            className="ml-auto px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs shadow-lg shadow-sky-600/30 transition flex items-center space-x-1.5"
          >
            <Save className="w-4 h-4" />
            <span>SAVE DIGITAL ePCR</span>
          </button>
        </div>
      </form>
    </div>
  );
};
