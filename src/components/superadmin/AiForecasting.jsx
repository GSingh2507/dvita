import React from 'react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid, BarChart, Bar } from 'recharts';
import { Sparkles, TrendingUp, AlertTriangle, ShieldCheck } from 'lucide-react';

const demandData = [
  { time: '00:00', totalBeds: 60, demand: 45, icuDemand: 8 },
  { time: '04:00', totalBeds: 60, demand: 38, icuDemand: 6 },
  { time: '08:00', totalBeds: 60, demand: 52, icuDemand: 10 },
  { time: '12:00', totalBeds: 60, demand: 68, icuDemand: 14 },
  { time: '16:00', totalBeds: 60, demand: 75, icuDemand: 16 },
  { time: '19:00', totalBeds: 60, demand: 89, icuDemand: 18 }, // Peak warning!
  { time: '22:00', totalBeds: 60, demand: 70, icuDemand: 13 },
];

export const AiForecasting = () => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-2">
          <Sparkles className="w-5 h-5 text-sky-400 animate-pulse" />
          <h3 className="text-base font-extrabold text-white font-mono uppercase">
            AI BED & EMERGENCY DEMAND FORECASTING MODEL
          </h3>
        </div>
        <span className="px-2.5 py-1 text-[11px] font-mono bg-sky-950 text-sky-300 rounded border border-sky-800 font-bold">
          CDSS CLINICAL PREDICTIVE ENGINE
        </span>
      </div>

      {/* Prediction Highlight Warning */}
      <div className="bg-amber-950/40 border border-amber-800/60 p-4 rounded-xl flex items-start space-x-3 text-xs">
        <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <div className="text-slate-200">
          <strong className="text-amber-300 block font-mono">AI SATURATION PREDICTION ALERT:</strong>
          ICU bed occupancy is projected to reach <strong className="text-rose-400">90% capacity between 7:00 PM and 10:00 PM</strong> tonight in Sector 3 (City Centre Durgapur). Recommended pre-allocation of 2 standby ALS units to Zone-B.
          <span className="block text-[10px] text-slate-400 font-mono mt-1">
            * Predictions are AI-generated decision support estimates based on historical triage telemetry.
          </span>
        </div>
      </div>

      {/* Chart */}
      <div className="h-72 w-full bg-slate-950 p-4 rounded-xl border border-slate-800">
        <span className="text-xs font-mono text-slate-400 block mb-2 font-bold">
          PROJECTED OCCUPANCY VS CAPACITY (NEXT 24 HOURS)
        </span>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={demandData}>
            <defs>
              <linearGradient id="colorDemand" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0284c7" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#0284c7" stopOpacity={0}/>
              </linearGradient>
              <linearGradient id="colorIcu" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.8}/>
                <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
            <XAxis dataKey="time" stroke="#64748b" fontSize={11} fontFamily="monospace" />
            <YAxis stroke="#64748b" fontSize={11} fontFamily="monospace" />
            <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', fontSize: '12px' }} />
            <Area type="monotone" dataKey="demand" name="Total Bed Demand (%)" stroke="#0284c7" fillOpacity={1} fill="url(#colorDemand)" />
            <Area type="monotone" dataKey="icuDemand" name="ICU Demand (Beds)" stroke="#ef4444" fillOpacity={1} fill="url(#colorIcu)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
