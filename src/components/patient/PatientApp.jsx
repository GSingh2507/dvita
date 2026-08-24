import React, { useState } from 'react';
import { useEmergency } from '../../context/EmergencyContext';
import { PhoneCall, MapPin, Clock, ShieldCheck, User, Heart, FileText, Activity, AlertCircle, CreditCard, ChevronRight, CheckCircle2 } from 'lucide-react';
import { LiveMap } from '../map/LiveMap';

export const PatientApp = () => {
  const { demoCase, advanceDemoStep, setCurrentRole, t } = useEmergency();
  const [activeTab, setActiveTab] = useState('sos'); // sos, track, profile, requests, trips
  const [showSosModal, setShowSosModal] = useState(false);

  // Form state for emergency SOS
  const [formData, setFormData] = useState({
    name: demoCase.patient.name,
    mobile: demoCase.patient.phone,
    category: 'Suspected Cardiac Emergency',
    patientCount: 1,
    symptoms: 'Chest pain, shortness of breath',
    preferredHospital: 'Veda Hospital',
    ambulanceType: 'ALS / Cardiac'
  });

  const handleSosSubmit = (e) => {
    e.preventDefault();
    setShowSosModal(false);
    advanceDemoStep(1); // Advance to Smart Dispatch
    setCurrentRole('dispatcher'); // Redirect to dispatcher command centre to show recommendations
  };

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      {/* Mobile Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 rounded-2xl bg-red-600/20 border border-red-500/40 flex items-center justify-center">
            <User className="w-6 h-6 text-red-400" />
          </div>
          <div>
            <h2 className="text-lg font-extrabold text-white">{demoCase.patient.name}</h2>
            <p className="text-xs text-slate-400 font-mono">ABHA ID: {demoCase.patient.abhaId}</p>
          </div>
        </div>
        <div className="px-3 py-1 rounded-full bg-emerald-950 border border-emerald-800 text-emerald-400 text-xs font-mono font-semibold">
          Patient Portal
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1 border-b border-slate-800">
        {[
          { id: 'sos', label: 'Emergency SOS' },
          { id: 'track', label: 'Track Ambulance' },
          { id: 'profile', label: 'Medical Profile' },
          { id: 'trips', label: 'Trips & Receipts' }
        ].map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition ${
              activeTab === tab.id
                ? 'bg-sky-600 text-white shadow-lg shadow-sky-600/30'
                : 'bg-slate-900 text-slate-400 hover:bg-slate-800'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* TAB 1: EMERGENCY SOS */}
      {activeTab === 'sos' && (
        <div className="space-y-6">
          {/* Main Action Card */}
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center shadow-2xl relative overflow-hidden">
            <div className="max-w-md mx-auto space-y-6">
              <h3 className="text-sm font-mono text-slate-400 uppercase tracking-widest font-bold">
                Medical Emergency Response
              </h3>

              {/* LARGE RED CALL AMBULANCE BUTTON */}
              <button
                onClick={() => setShowSosModal(true)}
                className="w-56 h-56 mx-auto rounded-full bg-gradient-to-tr from-red-700 via-red-600 to-red-500 hover:from-red-600 hover:to-red-400 text-white font-black text-xl tracking-wider shadow-2xl pulse-red ring-8 ring-red-500/20 flex flex-col items-center justify-center space-y-2 transition transform active:scale-95 cursor-pointer"
              >
                <PhoneCall className="w-16 h-16 animate-bounce" />
                <span>CALL AMBULANCE</span>
                <span className="text-[10px] font-mono font-normal opacity-80">SINGLE TAP SOS DISPATCH</span>
              </button>

              <p className="text-xs text-slate-400 leading-relaxed">
                Automatically broadcasts high-priority location & symptoms to nearest ALS fleet & emergency hospitals.
              </p>
            </div>
          </div>

          {/* Quick Shortcuts */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { title: 'Book Ambulance', icon: PhoneCall, color: 'text-sky-400' },
              { title: 'Track Ambulance', icon: MapPin, color: 'text-emerald-400' },
              { title: 'Medical Profile', icon: Heart, color: 'text-rose-400' },
              { title: 'Emergency Contacts', icon: ShieldCheck, color: 'text-amber-400' }
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <button
                  key={idx}
                  onClick={() => {
                    if (item.title === 'Track Ambulance') setActiveTab('track');
                    else if (item.title === 'Medical Profile') setActiveTab('profile');
                    else setShowSosModal(true);
                  }}
                  className="bg-slate-900 border border-slate-800 hover:border-slate-700 p-4 rounded-2xl flex flex-col items-center text-center space-y-2 transition"
                >
                  <Icon className={`w-6 h-6 ${item.color}`} />
                  <span className="text-xs font-bold text-slate-200">{item.title}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: LIVE TRACKING */}
      {activeTab === 'track' && (
        <div className="space-y-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <span className="text-xs font-mono text-sky-400 font-bold uppercase">Active Emergency Request</span>
                <h4 className="text-base font-extrabold text-white">Case #{demoCase.id}</h4>
              </div>
              <span className="px-3 py-1 text-xs font-mono font-bold bg-amber-950 text-amber-300 rounded-full border border-amber-800">
                {demoCase.status}
              </span>
            </div>

            {/* Driver & Ambulance Details Card */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 bg-slate-950 p-4 rounded-xl text-xs">
              <div>
                <span className="text-slate-400 font-mono">Assigned Unit:</span>
                <div className="font-bold text-white text-sm">{demoCase.ambulanceCode} (ALS)</div>
              </div>
              <div>
                <span className="text-slate-400 font-mono">Driver Name:</span>
                <div className="font-bold text-white">{demoCase.driverName}</div>
              </div>
              <div>
                <span className="text-slate-400 font-mono">Target Hospital:</span>
                <div className="font-bold text-sky-400">Veda Hospital Hub</div>
              </div>
              <div>
                <span className="text-slate-400 font-mono">Reserved Bed:</span>
                <div className="font-bold text-emerald-400">VEDA-CCU-007</div>
              </div>
            </div>

            {/* Live Map Renderer */}
            <LiveMap selectedAmbulanceId="amb-01" height="380px" />
          </div>
        </div>
      )}

      {/* TAB 3: MEDICAL PROFILE */}
      {activeTab === 'profile' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
          <div className="border-b border-slate-800 pb-3 flex items-center justify-between">
            <div>
              <h3 className="text-base font-extrabold text-white">Patient Emergency Medical Profile</h3>
              <p className="text-xs text-slate-400">Encrypted clinical & emergency contact records</p>
            </div>
            <span className="px-2.5 py-1 text-xs font-mono bg-sky-950 text-sky-400 rounded border border-sky-800">
              Role-Based Access Controlled
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Clinical Information */}
            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
              <h4 className="text-xs font-mono uppercase text-sky-400 font-bold flex items-center">
                <Heart className="w-4 h-4 mr-1.5 text-rose-500" />
                Clinical Information
              </h4>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1 border-b border-slate-900">
                  <span className="text-slate-400">Blood Group:</span>
                  <span className="font-bold text-white font-mono">{demoCase.patient.bloodGroup}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-900">
                  <span className="text-slate-400">Known Allergies:</span>
                  <span className="font-bold text-amber-400">{demoCase.patient.allergies}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-slate-900">
                  <span className="text-slate-400">Chronic Conditions:</span>
                  <span className="font-bold text-white">{demoCase.patient.chronicConditions}</span>
                </div>
                <div className="flex justify-between py-1">
                  <span className="text-slate-400">Current Medications:</span>
                  <span className="font-bold text-slate-300">{demoCase.patient.currentMeds}</span>
                </div>
              </div>
            </div>

            {/* Emergency Contact & ABHA ID */}
            <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 space-y-3">
              <h4 className="text-xs font-mono uppercase text-emerald-400 font-bold flex items-center">
                <ShieldCheck className="w-4 h-4 mr-1.5 text-emerald-500" />
                ABDM & Emergency Contacts
              </h4>
              <div className="space-y-2 text-xs">
                <div className="py-2 border-b border-slate-900">
                  <span className="text-slate-400 block mb-0.5">ABHA Health ID:</span>
                  <span className="font-mono text-sm font-bold text-sky-300">{demoCase.patient.abhaId}</span>
                </div>
                <div className="py-2">
                  <span className="text-slate-400 block mb-0.5">Primary Emergency Contact:</span>
                  <span className="font-bold text-white block">{demoCase.patient.emergencyContact}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: TRIPS & RECEIPTS */}
      {activeTab === 'trips' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h3 className="text-base font-extrabold text-white">Emergency Trip History & Invoices</h3>
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
            <div>
              <div className="font-bold text-white text-sm">Trip #EMG-2026-00482</div>
              <div className="text-slate-400">Date: 2026-08-21 | Target: Veda Hospital</div>
            </div>
            <div className="text-right">
              <div className="font-mono font-bold text-emerald-400 text-sm">₹{demoCase.billing.totalAmount}</div>
              <span className="text-[10px] text-amber-400 font-mono font-semibold">INVOICE READY</span>
            </div>
          </div>
        </div>
      )}

      {/* MODAL FOR FAST SOS DISPATCH FORM */}
      {showSosModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-extrabold text-white flex items-center">
                <AlertCircle className="w-5 h-5 text-red-500 mr-2" />
                Emergency SOS Dispatch
              </h3>
              <button
                onClick={() => setShowSosModal(false)}
                className="text-slate-400 hover:text-white font-bold text-lg"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSosSubmit} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-400 font-mono block mb-1">Patient Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white font-medium focus:border-sky-500 focus:outline-none"
                  required
                />
              </div>

              <div>
                <label className="text-slate-400 font-mono block mb-1">Mobile Number</label>
                <input
                  type="text"
                  value={formData.mobile}
                  onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white font-medium focus:border-sky-500 focus:outline-none"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-slate-400 font-mono block mb-1">Emergency Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-sky-500 focus:outline-none"
                  >
                    <option value="Suspected Cardiac Emergency">Cardiac Emergency</option>
                    <option value="Severe Trauma / Accident">Severe Trauma</option>
                    <option value="Acute Stroke / Neurological">Stroke</option>
                    <option value="Respiratory Distress">Respiratory</option>
                  </select>
                </div>
                <div>
                  <label className="text-slate-400 font-mono block mb-1">Required Ambulance</label>
                  <select
                    value={formData.ambulanceType}
                    onChange={(e) => setFormData({ ...formData, ambulanceType: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-sky-500 focus:outline-none"
                  >
                    <option value="ALS / Cardiac">ALS / Cardiac Ambulance</option>
                    <option value="ICU Ambulance">Mobile ICU Ambulance</option>
                    <option value="BLS">Basic Life Support (BLS)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-slate-400 font-mono block mb-1">Symptoms / Chief Complaint</label>
                <textarea
                  rows="2"
                  value={formData.symptoms}
                  onChange={(e) => setFormData({ ...formData, symptoms: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-white focus:border-sky-500 focus:outline-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-gradient-to-r from-red-600 to-rose-600 hover:from-red-500 hover:to-rose-500 text-white font-extrabold text-sm shadow-xl shadow-red-600/30 transition"
              >
                BROADCAST EMERGENCY & CALCULATE SMART MATCH
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
