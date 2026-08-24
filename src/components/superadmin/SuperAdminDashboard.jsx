import React, { useState } from 'react';
import { useEmergency } from '../../context/EmergencyContext';
import { ShieldCheck, Sparkles, Clock, Flame, FileText, Lock, Activity, Users, Building2, Truck } from 'lucide-react';
import { AiForecasting } from './AiForecasting';
import { IncidentReplay } from './IncidentReplay';
import { AbdmInteroperability } from './AbdmInteroperability';
import { BillingModule } from './BillingModule';
import { AuditLogs } from './AuditLogs';
import { GisHeatmap } from './GisHeatmap';

export const SuperAdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('forecasting'); // forecasting, replay, abdm, billing, audit, heatmap

  return (
    <div className="max-w-[1600px] mx-auto p-4 space-y-6">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 p-5 rounded-2xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-sky-600/20 border border-sky-500/40 flex items-center justify-center">
            <ShieldCheck className="w-6 h-6 text-sky-400" />
          </div>
          <div>
            <h2 className="text-xl font-black text-white font-mono">SAHAYK SUPER ADMIN CONSOLE</h2>
            <p className="text-xs text-slate-400">Powered by GrowGlobal • Master Governance, AI Predictive Analytics, ABDM Interoperability & System Integrity</p>
          </div>
        </div>

        <div className="px-3 py-1 rounded-full bg-emerald-950 border border-emerald-800 text-emerald-400 font-mono text-xs font-bold">
          4 HOSPITALS CONNECTED
        </div>
      </div>

      {/* Sub Tab Navigation */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1 border-b border-slate-800">
        {[
          { id: 'forecasting', label: 'AI Demand Forecasting', icon: Sparkles },
          { id: 'replay', label: 'Incident Replay', icon: Clock },
          { id: 'abdm', label: 'ABDM / FHIR Hub', icon: ShieldCheck },
          { id: 'billing', label: 'Billing & Invoices', icon: FileText },
          { id: 'heatmap', label: 'GIS Heatmap', icon: Flame },
          { id: 'audit', label: 'Audit Logs & Security', icon: Lock },
        ].map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
                activeTab === tab.id
                  ? 'bg-sky-600 text-white shadow-lg shadow-sky-600/30'
                  : 'bg-slate-900 text-slate-400 hover:bg-slate-800'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Contents */}
      {activeTab === 'forecasting' && <AiForecasting />}
      {activeTab === 'replay' && <IncidentReplay />}
      {activeTab === 'abdm' && <AbdmInteroperability />}
      {activeTab === 'billing' && <BillingModule />}
      {activeTab === 'heatmap' && <GisHeatmap />}
      {activeTab === 'audit' && <AuditLogs />}
    </div>
  );
};
