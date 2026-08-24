import React, { useState } from 'react';
import { ShieldCheck, Database, FileCode, CheckCircle2, Search, Link } from 'lucide-react';
import { useEmergency } from '../../context/EmergencyContext';

export const AbdmInteroperability = () => {
  const { demoCase } = useEmergency();
  const [abhaInput, setAbhaInput] = useState(demoCase.patient.abhaId);
  const [fhirJson, setFhirJson] = useState(JSON.stringify({
    resourceType: "Bundle",
    type: "document",
    entry: [
      {
        resource: {
          resourceType: "Patient",
          id: demoCase.patient.abhaId,
          name: [{ text: demoCase.patient.name }],
          gender: "male",
          birthDate: "1964-05-12"
        }
      },
      {
        resource: {
          resourceType: "Encounter",
          status: "in-progress",
          class: { code: "EMER", display: "emergency" },
          subject: { reference: `Patient/${demoCase.patient.abhaId}` }
        }
      }
    ]
  }, null, 2));

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-2">
          <ShieldCheck className="w-5 h-5 text-emerald-400" />
          <h3 className="text-base font-extrabold text-white font-mono uppercase">
            ABDM / HL7 FHIR HEALTHCARE INTEROPERABILITY HUB
          </h3>
        </div>
        <span className="px-2.5 py-1 text-xs font-mono bg-emerald-950 text-emerald-400 rounded border border-emerald-800 font-bold">
          INTEGRATION READY
        </span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* ABHA ID Lookup Mock */}
        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-4">
          <h4 className="text-xs font-mono uppercase text-sky-400 font-bold flex items-center">
            <Search className="w-4 h-4 mr-1.5" />
            Ayushman Bharat Health Account (ABHA) Verification
          </h4>

          <div className="flex space-x-2">
            <input
              type="text"
              value={abhaInput}
              onChange={(e) => setAbhaInput(e.target.value)}
              className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white font-mono focus:outline-none"
            />
            <button className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-mono text-xs font-bold">
              VERIFY ABHA
            </button>
          </div>

          <div className="p-3 bg-slate-900 rounded-xl border border-emerald-800/60 text-xs font-mono space-y-1">
            <div className="text-emerald-400 font-bold flex items-center">
              <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
              ABHA Verified Active
            </div>
            <div className="text-slate-300">Holder: {demoCase.patient.name}</div>
            <div className="text-slate-400">Linked EHR Provider: Veda Health Network</div>
          </div>
        </div>

        {/* FHIR Bundle Preview */}
        <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
          <h4 className="text-xs font-mono uppercase text-emerald-400 font-bold flex items-center">
            <FileCode className="w-4 h-4 mr-1.5" />
            HL7 FHIR R4 Bundle Payload Validator
          </h4>

          <textarea
            rows="8"
            readOnly
            value={fhirJson}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl p-3 text-[11px] font-mono text-emerald-300 focus:outline-none"
          ></textarea>
        </div>
      </div>
    </div>
  );
};
