import React from 'react';
import { MapContainer, TileLayer, CircleMarker, Popup } from 'react-leaflet';
import { Flame, MapPin } from 'lucide-react';

const incidentHotspots = [
  { lat: 23.5320, lng: 87.3080, intensity: 0.9, name: 'Steel Township Zone-B (High Cardiac Demand)' },
  { lat: 23.5410, lng: 87.2910, intensity: 0.85, name: 'Benachity Junction (Trauma Hotspot)' },
  { lat: 23.5080, lng: 87.3540, intensity: 0.7, name: 'Muchipara Highway Crossing (Accident Zone)' },
  { lat: 23.5200, lng: 87.3300, intensity: 0.6, name: 'Bidhannagar Residential Sector' },
];

export const GisHeatmap = () => {
  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center space-x-2">
          <Flame className="w-5 h-5 text-red-500 animate-pulse" />
          <h3 className="text-base font-extrabold text-white font-mono uppercase">
            GIS EMERGENCY INCIDENT HOTSPOT HEATMAP
          </h3>
        </div>
        <span className="px-2.5 py-1 text-xs font-mono bg-red-950 text-red-400 rounded border border-red-800 font-bold">
          HIGH DEMAND ZONE ANALYSIS
        </span>
      </div>

      <div className="h-96 rounded-xl overflow-hidden border border-slate-800 relative">
        <MapContainer
          center={[23.5250, 87.3100]}
          zoom={13}
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            attribution='&copy; CARTO'
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          />

          {incidentHotspots.map((h, i) => (
            <CircleMarker
              key={i}
              center={[h.lat, h.lng]}
              radius={h.intensity * 40}
              pathOptions={{
                color: '#ef4444',
                fillColor: '#ef4444',
                fillOpacity: 0.5,
                weight: 2
              }}
            >
              <Popup>
                <div className="p-1 font-mono text-xs text-white">
                  <strong className="text-red-400 block">{h.name}</strong>
                  <span>Call Density Score: {(h.intensity * 100).toFixed(0)}%</span>
                </div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
};
