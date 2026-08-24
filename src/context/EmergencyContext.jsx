import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_HOSPITALS, generateInitialBeds, INITIAL_AMBULANCES, INITIAL_DEMO_CASE, INITIAL_AUDIT_LOGS } from '../data/initialData';
import { translations } from '../data/translations';

const EmergencyContext = createContext();

export const EmergencyProvider = ({ children }) => {
  const [currentRole, setCurrentRole] = useState('dispatcher'); // Default to enterprise Command Center
  const [currentLang, setCurrentLang] = useState('en');
  const [hospitals, setHospitals] = useState(INITIAL_HOSPITALS);
  const [beds, setBeds] = useState(generateInitialBeds());
  const [ambulances, setAmbulances] = useState(INITIAL_AMBULANCES);
  const [demoCase, setDemoCase] = useState(INITIAL_DEMO_CASE);
  const [auditLogs, setAuditLogs] = useState(INITIAL_AUDIT_LOGS);
  
  // Interactive States
  const [telemedicineModalOpen, setTelemedicineModalOpen] = useState(false);
  const [isOffline, setIsOffline] = useState(false);
  const [syncStatus, setSyncStatus] = useState('SYNCED'); // SYNCED, SYNCING, OFFLINE
  const [mfaModalOpen, setMfaModalOpen] = useState(false);
  const [userAuthenticated, setUserAuthenticated] = useState(true);

  const t = translations[currentLang] || translations.en;

  // Add audit log entry helper
  const addAuditLog = (action, details, user = 'System') => {
    const timeStr = new Date().toISOString().replace('T', ' ').substring(0, 19);
    const newLog = {
      id: `log-${Date.now()}`,
      time: timeStr,
      user,
      action,
      details
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  // Helper for status step progression in the demo scenario
  const advanceDemoStep = (stepNumber) => {
    setDemoCase(prev => {
      let nextStatus = prev.status;
      let ambStatus = prev.ambulances?.find(a => a.id === prev.ambulanceId)?.status || 'AVAILABLE';

      // Update case & bed & ambulance based on step
      if (stepNumber === 1) {
        nextStatus = 'SMART_DISPATCH';
      } else if (stepNumber === 2) {
        nextStatus = 'BED_RESERVED';
        // Reserve Bed VEDA-CCU-007
        setBeds(bedList => bedList.map(b => 
          b.id === 'VEDA-CCU-007' 
            ? { ...b, status: 'RESERVED', patientName: 'Rabindra Nath Sen', reservationId: 'VEDA-ER-00482' } 
            : b
        ));
        addAuditLog('BED_RESERVED', 'Reserved VEDA-CCU-007 for Rabindra Nath Sen', 'Dispatcher / CDSS');
      } else if (stepNumber === 3) {
        nextStatus = 'AMBULANCE_DISPATCHED';
        setAmbulances(ambs => ambs.map(a => a.id === 'amb-01' ? { ...a, status: 'EN_ROUTE' } : a));
        addAuditLog('AMBULANCE_DISPATCHED', 'Ambulance ALS-04 dispatched to patient location', 'Command Centre');
      } else if (stepNumber === 4) {
        nextStatus = 'ER_ALERTED';
        addAuditLog('ER_PRE_ALERT_SENT', 'Pre-Arrival Alert sent to Veda Hospital ER team', 'Dispatch System');
      } else if (stepNumber === 5) {
        nextStatus = 'EMT_VITALS_LOGGED';
        addAuditLog('VITALS_TRANSMITTED', 'Live Vitals (HR 112, SpO2 94%, STEMI ECG) transmitted via Telemetry', 'Paramedic Amit Ghosh');
      } else if (stepNumber === 6) {
        nextStatus = 'TELEMEDICINE_ACTIVE';
        setTelemedicineModalOpen(true);
        addAuditLog('TELEMEDICINE_STARTED', 'Ambulance-to-Doctor Video Call initialized', 'Dr. Anirban Roy');
      } else if (stepNumber === 7) {
        nextStatus = 'PATIENT_ARRIVED';
        setAmbulances(ambs => ambs.map(a => a.id === 'amb-01' ? { ...a, status: 'AT_HOSPITAL' } : a));
        addAuditLog('AMBULANCE_ARRIVED', 'Ambulance ALS-04 arrived at Veda ER Bay 2', 'Driver Ramesh Sharma');
      } else if (stepNumber === 8) {
        nextStatus = 'PATIENT_HANDOVER';
        addAuditLog('HANDOVER_COMPLETED', 'Digital Patient Handover signed by Dr. Sunita Sharma', 'Paramedic & ER');
      } else if (stepNumber === 9) {
        nextStatus = 'BED_OCCUPIED';
        // Bed transitions RESERVED -> OCCUPIED
        setBeds(bedList => bedList.map(b => 
          b.id === 'VEDA-CCU-007' ? { ...b, status: 'OCCUPIED' } : b
        ));
        // Ambulance resets AT_HOSPITAL -> AVAILABLE
        setAmbulances(ambs => ambs.map(a => a.id === 'amb-01' ? { ...a, status: 'AVAILABLE' } : a));
        addAuditLog('BED_OCCUPIED', 'Bed VEDA-CCU-007 status updated to OCCUPIED', 'ER Bed Manager');
      } else if (stepNumber === 10) {
        nextStatus = 'COMPLETED';
        addAuditLog('CASE_CLOSED', 'Emergency Case EMG-2026-00482 completed and archived', 'System Admin');
      }

      return {
        ...prev,
        stepIndex: stepNumber,
        status: nextStatus
      };
    });
  };

  // Toggle Bed Status manually
  const updateBedStatus = (bedId, newStatus) => {
    setBeds(prev => prev.map(b => {
      if (b.id === bedId) {
        const updated = { ...b, status: newStatus };
        if (newStatus === 'AVAILABLE') {
          updated.patientName = null;
          updated.reservationId = null;
        }
        return updated;
      }
      return b;
    }));
    addAuditLog('BED_STATUS_CHANGED', `Bed ${bedId} changed to ${newStatus}`, currentRole.toUpperCase());
  };

  // Toggle Ambulance Status manually
  const updateAmbulanceStatus = (ambId, newStatus) => {
    setAmbulances(prev => prev.map(a => a.id === ambId ? { ...a, status: newStatus } : a));
    addAuditLog('AMBULANCE_STATUS_CHANGED', `Ambulance ${ambId} status changed to ${newStatus}`, currentRole.toUpperCase());
  };

  // Toggle Offline mode for EMT app
  const toggleOfflineMode = () => {
    if (isOffline) {
      setIsOffline(false);
      setSyncStatus('SYNCING');
      setTimeout(() => {
        setSyncStatus('SYNCED');
        addAuditLog('OFFLINE_SYNC_COMPLETE', 'Local EMT records synchronized with cloud server', 'EMT Offline Sync');
      }, 1500);
    } else {
      setIsOffline(true);
      setSyncStatus('OFFLINE');
      addAuditLog('OFFLINE_MODE_ENTERED', 'EMT device disconnected from network. Using local IndexedDB buffer.', 'EMT App');
    }
  };

  return (
    <EmergencyContext.Provider value={{
      currentRole,
      setCurrentRole,
      currentLang,
      setCurrentLang,
      t,
      hospitals,
      setHospitals,
      beds,
      setBeds,
      updateBedStatus,
      ambulances,
      setAmbulances,
      updateAmbulanceStatus,
      demoCase,
      setDemoCase,
      advanceDemoStep,
      auditLogs,
      addAuditLog,
      telemedicineModalOpen,
      setTelemedicineModalOpen,
      isOffline,
      syncStatus,
      toggleOfflineMode,
      mfaModalOpen,
      setMfaModalOpen,
      userAuthenticated,
      setUserAuthenticated
    }}>
      {children}
    </EmergencyContext.Provider>
  );
};

export const useEmergency = () => useContext(EmergencyContext);
