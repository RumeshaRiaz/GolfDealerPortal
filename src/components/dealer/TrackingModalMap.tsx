"use client";
import { useEffect, useRef, useState } from "react";
import { MapContainer, TileLayer, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

interface TrackingModalMapProps {
  lat?: number;
  lng?: number;
  onMapRef?: (map: L.Map) => void;
}

function MapMarker({ lat, lng }: { lat: number; lng: number }) {
  const map = useMap();
  const markerRef = useRef<L.Marker | null>(null);
  const circleRef = useRef<L.Circle | null>(null);

  useEffect(() => {
    const pulseIcon = L.divIcon({
      className: "",
      html: `<div style="position:relative;">
        <div style="position:absolute;width:50px;height:50px;background:rgba(16,185,129,0.2);border-radius:50%;animation:trackingPulse 2s infinite;left:-17px;top:-17px;pointer-events:none;"></div>
        <div style="background:#16a34a;color:#fff;width:20px;height:20px;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(22,163,74,0.4);border:2px solid #fff;">
          <svg width="8" height="8" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="12" r="6"/></svg>
        </div>
      </div>`,
      iconSize: [20, 20],
      iconAnchor: [10, 10],
    });

    const marker = L.marker([lat, lng], { icon: pulseIcon }).addTo(map);
    markerRef.current = marker;

    const geofence = L.circle([lat, lng], {
      radius: 150,
      color: "#16a34a",
      fillColor: "#16a34a",
      fillOpacity: 0.08,
      weight: 2,
      dashArray: "6 4",
    }).addTo(map);
    circleRef.current = geofence;

    map.setView([lat, lng], 16);

    return () => {
      marker.remove();
      geofence.remove();
    };
  }, [lat, lng, map]);

  return null;
}

export default function TrackingModalMap({ lat = 39.7867, lng = -74.9573, onMapRef }: TrackingModalMapProps) {
  const [mapKey] = useState(() => `tracking-map-${Math.random()}`);
  return (
    <>
      <style>{`
        @keyframes trackingPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.4; transform: scale(1.1); }
        }
      `}</style>
      <MapContainer
        key={mapKey}
        center={[lat, lng]}
        zoom={16}
        style={{ width: "100%", height: "100%" }}
        zoomControl={false}
        attributionControl={false}
        ref={(map) => { if (map && onMapRef) onMapRef(map); }}
      >
        <TileLayer url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png" />
        <MapMarker lat={lat} lng={lng} />
      </MapContainer>
    </>
  );
}
