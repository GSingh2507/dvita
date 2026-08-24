import React from 'react';
import { EmergencyProvider, useEmergency } from './context/EmergencyContext';
import { Header } from './components/common/Header';
import { ScenarioBar } from './components/common/ScenarioBar';

import { PatientApp } from './components/patient/PatientApp';
import { DriverApp } from './components/driver/DriverApp';
import { EmtApp } from './components/emt/EmtApp';
import { ErDashboard } from './components/er/ErDashboard';
import { BedDashboard } from './components/bed/BedDashboard';
import { DispatcherDashboard } from './components/dispatcher/DispatcherDashboard';
import { HospitalAdmin } from './components/admin/HospitalAdmin';
import { SuperAdminDashboard } from './components/superadmin/SuperAdminDashboard';
import { Shield, Lock } from 'lucide-react';

const MainContent = () => {
  const { currentRole, mfaModalOpen, setMfaModalOpen } = useEmergency();

  const renderRolePortal = () => {
    switch (currentRole) {
      case 'patient': return <PatientApp />;
      case 'driver': return <DriverApp />;
      case 'emt': return <EmtApp />;
      case 'er': return <ErDashboard />;
      case 'bedManager': return <BedDashboard />;
      case 'dispatcher': return <DispatcherDashboard />;
      case 'hospitalAdmin': return <HospitalAdmin />;
      case 'superAdmin': return <SuperAdminDashboard />;
      default: return <DispatcherDashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-between">
      <div>
        <Header />
        <ScenarioBar />
        <main className="py-6">
          {renderRolePortal()}
        </main>
      </div>

      {/* Enterprise Footer */}
      <footer className="bg-slate-900 border-t border-slate-800/80 py-4 px-6 text-xs text-slate-400 font-mono">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
          <div>
            <strong className="text-white">Sahayk</strong> (Powered by GrowGlobal Strategies Pvt. Ltd.) • Emergency Operations Platform
          </div>
          <div className="text-slate-400">
            "From Emergency Call to Emergency Room — Connected in Real Time."
          </div>
        </div>
      </footer>

      {/* MFA Security Modal */}
      {mfaModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl p-6 max-w-sm w-full shadow-2xl space-y-4 text-center">
            <div className="w-12 h-12 rounded-full bg-sky-600/20 border border-sky-500/40 mx-auto flex items-center justify-center text-sky-400">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="text-base font-black text-white font-mono">MFA Security Verification</h3>
            <p className="text-xs text-slate-400">
              Multi-Factor Authentication (TOTP / Biometric) is active for privileged enterprise roles.
            </p>
            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs font-mono text-emerald-400">
              ✓ Hardware Key / Authenticator Verified
            </div>
            <button
              onClick={() => setMfaModalOpen(false)}
              className="w-full py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs"
            >
              CLOSE
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <EmergencyProvider>
      <MainContent />
    </EmergencyProvider>
  );
}
