"use client";
import { MapContainer, TileLayer, Circle, Marker, ZoomControl } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

interface SafeZone {
  lat: number;
  lng: number;
  radiusMeters: number;
  color: string;
  label: string;
}

interface Props {
  zones?: SafeZone[];
  center?: [number, number];
  zoom?: number;
  height?: number | string;
  showAddZonePin?: boolean;
  addZoneLat?: number;
  addZoneLng?: number;
  addZoneRadius?: number;
  addZoneColor?: string;
}

const DEFAULT_ZONES: SafeZone[] = [
  { lat: 27.9506, lng: -82.4572, radiusMeters: 150, color: "#22c55e", label: "Dealership" },
  { lat: 27.9350, lng: -82.4650, radiusMeters: 1609, color: "#3b82f6", label: "Golf Course" },
];

const pinIcon = (color: string) => L.divIcon({
  className: "",
  html: `<div style="width:16px;height:16px;background:${color};border:3px solid #fff;border-radius:50%;box-shadow:0 2px 6px rgba(0,0,0,0.3);"></div>`,
  iconSize: [16, 16],
  iconAnchor: [8, 8],
});

export default function SafeZoneMap({
  zones = DEFAULT_ZONES,
  center = [27.9430, -82.4610],
  zoom = 12,
  height = 200,
  showAddZonePin = false,
  addZoneLat = 27.9430,
  addZoneLng = -82.4610,
  addZoneRadius = 500,
  addZoneColor = "#22c55e",
}: Props) {
  return (
    <MapContainer
      center={center}
      zoom={zoom}
      style={{ width: "100%", height }}
      zoomControl={false}
      attributionControl={false}
    >
      <ZoomControl position="bottomright" />
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

      {zones.map((z, i) => (
        <Circle
          key={i}
          center={[z.lat, z.lng]}
          radius={z.radiusMeters}
          pathOptions={{ color: z.color, fillColor: z.color, fillOpacity: 0.15, weight: 2, dashArray: "6 4" }}
        />
      ))}
      {zones.map((z, i) => (
        <Marker key={`m-${i}`} position={[z.lat, z.lng]} icon={pinIcon(z.color)} />
      ))}

      {showAddZonePin && (
        <>
          <Circle
            center={[addZoneLat, addZoneLng]}
            radius={addZoneRadius}
            pathOptions={{ color: addZoneColor, fillColor: addZoneColor, fillOpacity: 0.2, weight: 2 }}
          />
          <Marker position={[addZoneLat, addZoneLng]} icon={pinIcon(addZoneColor)} />
        </>
      )}
    </MapContainer>
  );
}
