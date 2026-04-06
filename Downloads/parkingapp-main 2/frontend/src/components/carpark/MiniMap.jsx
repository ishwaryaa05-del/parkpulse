import React from 'react';
import { useTheme } from 'next-themes';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix default marker icon
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

export default function MiniMap({ carparks, center, onMarkerClick }) {
  const { theme } = useTheme();
  const isDark = theme === 'dark';
  
  const tileUrl = isDark
    ? 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png'
    : 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';

  // Create theme-aware custom marker icons
  const userLocationIcon = L.divIcon({
    className: 'user-location-marker',
    html: isDark
      ? '<div style="width: 16px; height: 16px; background-color: #ef4444; border: 3px solid white; border-radius: 50%; box-shadow: 0 0 8px rgba(239, 68, 68, 0.6);"></div>'
      : '<div style="width: 16px; height: 16px; background-color: #dc2626; border: 3px solid white; border-radius: 50%; box-shadow: 0 2px 6px rgba(220, 38, 38, 0.8);"></div>',
    iconSize: [22, 22],
    iconAnchor: [11, 11],
  });

  // Create custom carpark marker icon
  const carparkIcon = L.divIcon({
    className: 'carpark-marker',
    html: isDark
      ? '<div style="width: 12px; height: 12px; background-color: #3b82f6; border: 2px solid white; border-radius: 50%; box-shadow: 0 0 6px rgba(59, 130, 246, 0.5);"></div>'
      : '<div style="width: 12px; height: 12px; background-color: #1d4ed8; border: 2px solid white; border-radius: 50%; box-shadow: 0 1px 4px rgba(29, 78, 216, 0.7);"></div>',
    iconSize: [16, 16],
    iconAnchor: [8, 8],
  });

  return (
    <div className="rounded-2xl overflow-hidden border border-slate-700/50 dark:border-slate-700/50 h-48">
      <MapContainer
        center={center || [1.2900, 103.8550]}
        zoom={14}
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
        attributionControl={false}
      >
        <TileLayer
          url={tileUrl}
        />
        {center && (
          <Marker
            position={center}
            icon={userLocationIcon}
          >
            <Popup>
              <span className="font-semibold text-sm">Your Location</span>
            </Popup>
          </Marker>
        )}
        {carparks?.map((cp) => (
          <Marker
            key={cp.id}
            position={[cp.latitude, cp.longitude]}
            icon={carparkIcon}
            eventHandlers={{ click: () => onMarkerClick?.(cp) }}
          >
            <Popup>
              <span className="font-semibold text-sm">{cp.name}</span>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
