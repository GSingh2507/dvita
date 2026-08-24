import React from 'react';
import { useEmergency } from '../../context/EmergencyContext';
import { ShieldCheck, Lock, Activity, User } from 'lucide-react';

export const AuditLogs = () => {
  const { auditLogs } = useEmergency();

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <h3 className="text-sm font-extrabold text-white font-mono uppercase flex items-center">
          <ShieldCheck className="w-4 h-4 text-sky-400 mr-2" />
          SECURITY AUDIT LOGS & ACCESS TRAIL
        </h3>
        <span className="px-2.5 py-1 text-xs font-mono bg-sky-950 text-sky-400 rounded border border-sky-800 font-bold">
          HIPAA & ISO 27001 AUDIT READY
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs text-left font-mono">
          <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] border-b border-slate-800">
            <tr>
              <th className="p-3">Timestamp</th>
              <th className="p-3">User Role</th>
              <th className="p-3">Action Triggered</th>
              <th className="p-3">Event Details</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 text-slate-300">
            {auditLogs.map(log => (
              <tr key={log.id} className="hover:bg-slate-950/60">
                <td className="p-3 text-slate-400 font-bold">{log.time}</td>
                <td className="p-3 font-bold text-sky-400">{log.user}</td>
                <td className="p-3">
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-950 text-emerald-400 border border-emerald-800">
                    {log.action}
                  </span>
                </td>
                <td className="p-3 text-slate-200">{log.details}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
