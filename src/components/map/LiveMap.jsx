import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, CircleMarker, useMap } from 'react-leaflet';
import L from 'leaflet';
import { useEmergency } from '../../context/EmergencyContext';
import { Truck, Hospital, MapPin, Navigation, ShieldCheck } from 'lucide-react';

// Custom Map Marker Helper
const createCustomIcon = (color, text) => {
  return L.divIcon({
    className: 'custom-map-marker',
    html: `
      <div style="
        background-color: ${color};
        width: 32px;
        height: 32px;
        border-radius: 50%;
        border: 2px solid #ffffff;
        box-shadow: 0 0 12px ${color};
        display: flex;
        align-items: center;
        justify-content: center;
        color: #ffffff;
        font-weight: bold;
        font-size: 11px;
        font-family: monospace;
      ">
        ${text}
      </div>
    `,
    iconSize: [32, 32],
    iconAnchor: [16, 16]
  });
};

const createHospitalIcon = () => {
  return L.divIcon({
    className: 'hospital-map-marker',
    html: `
      <div style="
        background-color: #0284c7;
        width: 36px;
        height: 36px;
        border-radius: 8px;
        border: 2px solid #ffffff;
        box-shadow: 0 0 15px rgba(2, 132, 199, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        color: #ffffff;
        font-weight: font-black;
        font-size: 14px;
      ">
        🏥
      </div>
    `,
    iconSize: [36, 36],
    iconAnchor: [18, 18]
  });
};

const createPatientIcon = () => {
  return L.divIcon({
    className: 'patient-map-marker',
    html: `
      <div style="
        background-color: #ef4444;
        width: 34px;
        height: 34px;
        border-radius: 50%;
        border: 3px solid #ffffff;
        box-shadow: 0 0 18px rgba(239, 68, 68, 0.9);
        display: flex;
        align-items: center;
        justify-content: center;
        color: #ffffff;
        font-size: 14px;
      ">
        🚨
      </div>
    `,
    iconSize: [34, 34],
    iconAnchor: [17, 17]
  });
};

// Map auto-recenter component
function ChangeView({ center }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.setView(center, map.getZoom());
    }
  }, [center, map]);
  return null;
}

export const LiveMap = ({ selectedAmbulanceId = null, height = '450px' }) => {
  const { ambulances, hospitals, demoCase } = useEmergency();

  // Durgapur Center Lat/Lng
  const defaultCenter = [23.5250, 87.3100];

  // Helper for ambulance status color
  const getStatusColor = (status) => {
    switch (status) {
      case 'AVAILABLE': return '#10b981'; // Green
      case 'ASSIGNED': return '#f59e0b'; // Yellow
      case 'EN_ROUTE': return '#3b82f6'; // Blue
      case 'AT_HOSPITAL': return '#8b5cf6'; // Purple
      case 'PATIENT_ONBOARD': return '#ef4444'; // Red
      case 'OFFLINE': return '#6b7280'; // Grey
      default: return '#10b981';
    }
  };

  // Route positions for active demo case
  const activeAmbulance = ambulances.find(a => a.id === (selectedAmbulanceId || 'amb-01'));
  const activeHospital = hospitals.find(h => h.id === demoCase.hospitalId) || hospitals[0];
  
  const routePositions = [
    [activeAmbulance.lat, activeAmbulance.lng],
    [demoCase.patient.lat, demoCase.patient.lng],
    [activeHospital.lat, activeHospital.lng]
  ];

  return (
    <div className="relative rounded-2xl overflow-hidden border border-slate-800 shadow-2xl" style={{ height }}>
      <MapContainer
        center={defaultCenter}
        zoom={13}
        scrollWheelZoom={true}
        style={{ height: '100%', width: '100%' }}
      >
        <ChangeView center={[activeAmbulance.lat, activeAmbulance.lng]} />
        
        {/* CartoDB Dark Matte Tile Layer */}
        <TileLayer
          attribution='&copy; <a href="https://carto.com/">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
        />

        {/* Route Polyline for Active Case */}
        {demoCase.stepIndex >= 3 && (
          <Polyline
            positions={routePositions}
            pathOptions={{ color: '#38bdf8', weight: 4, dashArray: '8, 8', opacity: 0.9 }}
          />
        )}

        {/* Patient Location Marker */}
        <Marker
          position={[demoCase.patient.lat, demoCase.patient.lng]}
          icon={createPatientIcon()}
        >
          <Popup>
            <div className="p-1 font-sans">
              <div className="font-bold text-red-400 text-xs uppercase font-mono mb-1">
                🚨 Emergency Incident
              </div>
              <div className="font-bold text-white text-sm">{demoCase.patient.name} (62M)</div>
              <div className="text-xs text-slate-300 mb-1">{demoCase.patient.locationName}</div>
              <div className="text-[11px] text-amber-300 font-medium">Category: {demoCase.emergencyCategory}</div>
            </div>
          </Popup>
        </Marker>

        {/* Hospital Network Markers */}
        {hospitals.map(h => (
          <Marker
            key={h.id}
            position={[h.lat, h.lng]}
            icon={createHospitalIcon()}
          >
            <Popup>
              <div className="p-1 font-sans">
                <div className="font-bold text-sky-400 text-xs uppercase font-mono mb-1">
                  🏥 Hospital Network Node
                </div>
                <div className="font-bold text-white text-sm">{h.name}</div>
                <div className="text-xs text-slate-300 mb-1">{h.location}</div>
                <div className="text-[11px] text-emerald-400 font-mono">
                  CCU Available: {h.departments.find(d => d.id === 'dept-ccu')?.available || 0} Beds
                </div>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Ambulance Fleet Markers */}
        {ambulances.map(amb => {
          const color = getStatusColor(amb.status);
          const icon = createCustomIcon(color, amb.code.substring(0, 3));
          return (
            <Marker
              key={amb.id}
              position={[amb.lat, amb.lng]}
              icon={icon}
            >
              <Popup>
                <div className="p-1 font-sans min-w-[200px]">
                  <div className="flex items-center justify-between border-b border-slate-700 pb-1 mb-1">
                    <span className="font-mono font-bold text-white text-sm">{amb.code}</span>
                    <span
                      className="text-[10px] px-1.5 py-0.5 rounded font-mono font-bold uppercase"
                      style={{ backgroundColor: `${color}20`, color, border: `1px solid ${color}` }}
                    >
                      {amb.status}
                    </span>
                  </div>
                  <div className="text-xs text-slate-300">
                    <div>Type: <strong className="text-white">{amb.typeName}</strong></div>
                    <div>Reg: <span className="font-mono text-slate-300">{amb.regNumber}</span></div>
                    <div>Driver: {amb.driver}</div>
                    <div>EMT: {amb.emt}</div>
                  </div>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>

      {/* Floating Map Legend overlay */}
      <div className="absolute bottom-3 left-3 z-[1000] bg-slate-900/90 backdrop-blur-md border border-slate-800 rounded-xl p-2.5 shadow-xl text-[11px] font-mono text-slate-300 space-y-1">
        <div className="font-bold text-slate-400 uppercase tracking-wider mb-1 text-[10px]">Fleet Map Status</div>
        <div className="flex items-center space-x-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block"></span>
          <span>Available</span>
          <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block ml-2"></span>
          <span>Assigned</span>
        </div>
        <div className="flex items-center space-x-2">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-500 inline-block"></span>
          <span>En Route</span>
          <span className="w-2.5 h-2.5 rounded-full bg-red-500 inline-block ml-2"></span>
          <span>Onboard</span>
        </div>
      </div>
    </div>
  );
};
