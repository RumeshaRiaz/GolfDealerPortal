"use client";
import { useEffect, useRef, useState } from "react";
import { MapContainer, TileLayer, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

delete (L.Icon.Default.prototype as any)._getIconUrl;

interface TripReplayMapProps {
  progress: number; // 0-100
  fromLabel: string;
  toLabel: string;
}

// Sample route points (Pine Valley area)
const ROUTE_COORDS: [number, number][] = [
  [39.7867, -74.9573],
  [39.7875, -74.9562],
  [39.7883, -74.9548],
  [39.7891, -74.9535],
  [39.7902, -74.9520],
  [39.7915, -74.9508],
  [39.7928, -74.9495],
  [39.7940, -74.9480],
  [39.7952, -74.9468],
  [39.7960, -74.9455],
];

function ReplayAnimator({ progress }: { progress: number }) {
  const map = useMap();
  const markerRef = useRef<L.Marker | null>(null);
  const polylineRef = useRef<L.Polyline | null>(null);
  const startMarkerRef = useRef<L.Marker | null>(null);
  const endMarkerRef = useRef<L.Marker | null>(null);

  useEffect(() => {
    // Full route polyline (dimmed)
    const fullLine = L.polyline(ROUTE_COORDS, {
      color: "#cbd5e1",
      weight: 3,
      opacity: 0.5,
      lineCap: "round",
    }).addTo(map);

    // Start marker (green)
    const startIcon = L.divIcon({
      className: "",
      html: `<div style="width:12px;height:12px;background:#16a34a;border-radius:50%;border:2px solid #fff;box-shadow:0 2px 6px rgba(22,163,74,0.4);"></div>`,
      iconSize: [12, 12],
      iconAnchor: [6, 6],
    });
    const startMarker = L.marker(ROUTE_COORDS[0], { icon: startIcon }).addTo(map);
    startMarkerRef.current = startMarker;

    // End marker (red)
    const endIcon = L.divIcon({
      className: "",
      html: `<div style="width:12px;height:12px;background:#ef4444;border-radius:50%;border:2px solid #fff;box-shadow:0 2px 6px rgba(239,68,68,0.4);"></div>`,
      iconSize: [12, 12],
      iconAnchor: [6, 6],
    });
    const endMarker = L.marker(ROUTE_COORDS[ROUTE_COORDS.length - 1], { icon: endIcon }).addTo(map);
    endMarkerRef.current = endMarker;

    // Played portion polyline (blue)
    polylineRef.current = L.polyline([], {
      color: "#3b82f6",
      weight: 3,
      lineCap: "round",
    }).addTo(map);

    // Cart marker
    const cartIcon = L.divIcon({
      className: "",
      html: `<div style="width:16px;height:16px;background:#3b82f6;border-radius:50%;border:3px solid #fff;box-shadow:0 2px 8px rgba(59,130,246,0.5);"></div>`,
      iconSize: [16, 16],
      iconAnchor: [8, 8],
    });
    markerRef.current = L.marker(ROUTE_COORDS[0], { icon: cartIcon }).addTo(map);

    // Fit map to full route
    map.fitBounds(L.latLngBounds(ROUTE_COORDS).pad(0.2));

    return () => {
      fullLine.remove();
      startMarker.remove();
      endMarker.remove();
      polylineRef.current?.remove();
      markerRef.current?.remove();
    };
  }, [map]);

  // Update position based on progress
  useEffect(() => {
    if (!markerRef.current || !polylineRef.current) return;

    const total = ROUTE_COORDS.length - 1;
    const idx = (progress / 100) * total;
    const floorIdx = Math.floor(idx);
    const frac = idx - floorIdx;

    if (floorIdx >= total) {
      markerRef.current.setLatLng(ROUTE_COORDS[total]);
      polylineRef.current.setLatLngs(ROUTE_COORDS);
      return;
    }

    const a = ROUTE_COORDS[floorIdx];
    const b = ROUTE_COORDS[floorIdx + 1];
    const lat = a[0] + (b[0] - a[0]) * frac;
    const lng = a[1] + (b[1] - a[1]) * frac;

    markerRef.current.setLatLng([lat, lng]);
    polylineRef.current.setLatLngs([...ROUTE_COORDS.slice(0, floorIdx + 1), [lat, lng]]);
  }, [progress]);

  return null;
}

export default function TripReplayMap({ progress, fromLabel, toLabel }: TripReplayMapProps) {
  const [mapKey] = useState(() => `replay-map-${Math.random()}`);
  return (
    <MapContainer
      key={mapKey}
      center={[39.7914, -74.9514]}
      zoom={14}
      style={{ width: "100%", height: "100%" }}
      zoomControl={false}
      attributionControl={false}
    >
      <TileLayer url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png" />
      <ReplayAnimator progress={progress} />
    </MapContainer>
  );
}
