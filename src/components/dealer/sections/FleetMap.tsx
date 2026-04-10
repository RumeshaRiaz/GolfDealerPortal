"use client";
import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap, ZoomControl } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import type { CartPin } from "./FleetSection";

interface FlyTarget { lat: number; lng: number; zoom: number; }

interface PopupFields {
  customer: boolean;
  location: boolean;
  battery: boolean;
  lastSeen: boolean;
  activeModes: boolean;
  speed: boolean;
  type: boolean;
  serial: boolean;
}

function FlyController({ target }: { target: FlyTarget | null | undefined }) {
  const map = useMap();
  useEffect(() => {
    if (target) {
      map.flyTo([target.lat, target.lng], target.zoom, { duration: 1.2 });
    }
  }, [target, map]);
  return null;
}

// Fix leaflet icon
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const PIN_SVG = `<svg width="14" height="14" viewBox="0 0 24 24" style="margin-right:4px;"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="10" r="3" fill="none" stroke="currentColor" stroke-width="2"/></svg>`;

const pillIcon = (battery: number | null, status: CartPin["status"]) => {
  const label = battery !== null && battery > 0 ? `${battery}%` : "--";
  return L.divIcon({
    className: "fleet-map-marker",
    html: `<div class="fleet-marker-cluster ${status}" style="padding:6px 10px;font-size:12px;">
      ${PIN_SVG}
      ${label}
    </div>`,
    iconSize: [70, 40],
    iconAnchor: [35, 40],
    popupAnchor: [0, -42],
  });
};

const dealerIcon = L.divIcon({
  className: "fleet-map-marker",
  html: `<div class="fleet-marker-cluster dealer">
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2">
      <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
      <polyline points="9 22 9 12 15 12 15 22"/>
    </svg>
  </div>
  <div class="fleet-marker-label" style="color:#1d4ed8;">Dealership</div>`,
  iconSize: [80, 60],
  iconAnchor: [40, 50],
  popupAnchor: [0, -54],
});

interface Props {
  carts: CartPin[];
  onDetailsClick: (id: string) => void;
  flyTarget?: FlyTarget | null;
  popupFields?: PopupFields;
}

const DEFAULT_FIELDS: PopupFields = {
  customer: true, location: true, battery: true, lastSeen: true,
  activeModes: false, speed: false, type: false, serial: false,
};

const STATUS_LABEL: Record<CartPin["status"], string> = {
  online: "Online",
  warning: "Low Battery",
  offline: "Offline",
};

const TYPE_BG: Record<CartPin["type"], string> = {
  Rental: "#8b5cf6", Demo: "#f59e0b", Shop: "#3b82f6", Inventory: "#64748b",
};

export default function FleetMap({ carts, onDetailsClick, flyTarget, popupFields = DEFAULT_FIELDS }: Props) {
  return (
    <MapContainer center={[27.9253, -82.4906]} zoom={12} style={{ width: "100%", height: "100%" }} zoomControl={false}>
      <ZoomControl position="topright" />
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <FlyController target={flyTarget} />

      {/* Dealer */}
      <Marker position={[27.9506, -82.4572]} icon={dealerIcon}>
        <Popup className="fleet-popup">
          <div className="cart-popup">
            <div className="cart-popup-header">
              <div className="cart-popup-title">Sunshine Golf Carts</div>
              <span className="cart-popup-status online">
                <span style={{ width: 6, height: 6, background: "currentColor", borderRadius: "50%", display: "inline-block" }} />
                Dealership
              </span>
            </div>
            <div className="cart-popup-row">
              <span className="cart-popup-label">Address</span>
              <span className="cart-popup-value">4521 S Dale Mabry Hwy</span>
            </div>
            <div className="cart-popup-row">
              <span className="cart-popup-label">Tampa, FL</span>
              <span className="cart-popup-value">33611</span>
            </div>
            <div className="cart-popup-row">
              <span className="cart-popup-label">Fleet Size</span>
              <span className="cart-popup-value">247 carts tracked</span>
            </div>
          </div>
        </Popup>
      </Marker>

      {/* Cart markers */}
      {carts.map(c => (
        <Marker key={c.id} position={[c.lat, c.lng]} icon={pillIcon(c.battery, c.status)}>
          <Popup className="fleet-popup" minWidth={280} maxWidth={280}>
            <div className="cart-popup">
              {/* Header */}
              <div className="cart-popup-header">
                <div className="cart-popup-title">{c.name}</div>
                <span className={`cart-popup-status ${c.status}`}>
                  <span style={{ width: 6, height: 6, background: "currentColor", borderRadius: "50%", display: "inline-block" }} />
                  {STATUS_LABEL[c.status]}
                </span>
              </div>

              {/* Rows — controlled by popupFields */}
              {popupFields.customer && c.renter && (
                <div className="cart-popup-row">
                  <span className="cart-popup-label">Customer</span>
                  <span className="cart-popup-value">{c.renter}</span>
                </div>
              )}
              {popupFields.type && (
                <div className="cart-popup-row">
                  <span className="cart-popup-label">Type</span>
                  <span style={{ background: TYPE_BG[c.type], color: "#fff", padding: "2px 8px", borderRadius: 10, fontSize: 10, fontWeight: 600 }}>{c.type}</span>
                </div>
              )}
              {popupFields.serial && (
                <div className="cart-popup-row">
                  <span className="cart-popup-label">Serial</span>
                  <span className="cart-popup-value" style={{ fontFamily: "monospace", fontSize: 11 }}>{c.serial || "N/A"}</span>
                </div>
              )}
              {popupFields.location && (
                <div className="cart-popup-row">
                  <span className="cart-popup-label">Location</span>
                  <span className="cart-popup-value">{c.location}</span>
                </div>
              )}
              {popupFields.speed && (
                <div className="cart-popup-row">
                  <span className="cart-popup-label">Speed</span>
                  <span className="cart-popup-value">{c.status === "online" ? "8 mph" : "0 mph"}</span>
                </div>
              )}
              {popupFields.battery && c.battery !== null && (
                <div className="cart-popup-row">
                  <span className="cart-popup-label">Battery</span>
                  <div className="cart-popup-battery">
                    <div className="cart-popup-battery-bar">
                      <div className="cart-popup-battery-fill" style={{ width: `${c.battery}%`, background: c.battery < 20 ? "#f59e0b" : "#10b981" }} />
                    </div>
                    <span className="cart-popup-value">{c.battery > 0 ? `${c.battery}%` : "--"}</span>
                  </div>
                </div>
              )}
              {popupFields.lastSeen && (
                <div className="cart-popup-row">
                  <span className="cart-popup-label">Last Seen</span>
                  <span className="cart-popup-value" style={{ color: c.status === "offline" ? "#dc2626" : "#64748b" }}>{c.lastSeen}</span>
                </div>
              )}

              {/* Actions */}
              <div className="cart-popup-actions">
                <button className="cart-popup-btn secondary" onClick={() => onDetailsClick(c.id)}>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>
                  Details
                </button>
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
