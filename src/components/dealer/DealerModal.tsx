"use client";
import { useState, useRef, useEffect } from "react";
import dynamic from "next/dynamic";
import {
  X, MapPin, Settings, Activity, History, Eye, MessageCircle,
  Calendar, CalendarPlus, Lock, Volume2, Bell as BellIcon, Battery,
  Wifi, Navigation, Send, Phone, Mail, CheckCircle,
  AlertTriangle, Gauge, Shield, Camera, Image,
  MessageSquare, Zap, Wrench, Gift, BatteryLow, BellRing,
  Cpu, Signal, Download, Tag, CalendarClock, Unlock,
  UserCheck, Info, Route, Moon, MapPinOff, Radar, Sun, RefreshCw, Trash2,
  Car, Target, Save, XCircle
} from "lucide-react";
import TripHistoryModal from "./TripHistoryModal";

const TrackingModalMap = dynamic(() => import("./TrackingModalMap"), { ssr: false });

export type DealerModalType =
  | "tracking" | "settings" | "diagnostics" | "history"
  | "customer-view" | "contact" | "schedule" | "photo"
  | null;

export interface DealerModalData {
  cartName?: string;
  cartModel?: string;
  cartType?: string;
  customerName?: string;
  email?: string;
  phone?: string;
  initials?: string;
  cart?: string;
  battery?: string;
  hasPhoto?: boolean;
  owner?: string;
}

interface Props {
  type: DealerModalType;
  data: DealerModalData;
  onClose: () => void;
}

export default function DealerModal({ type, data, onClose }: Props) {
  const [contactMsg, setContactMsg] = useState("");
  const [scheduleDate, setScheduleDate] = useState("");
  const [scheduleTime, setScheduleTime] = useState("09:00");
  const [scheduleNotes, setScheduleNotes] = useState("");
  const [toast, setToast] = useState("");
  const [selectedSlot, setSelectedSlot] = useState(0);

  // Tracking state
  const [immobilized, setImmobilized] = useState(false);
  const [immobPending, setImmobPending] = useState(false);
  const [sirenActive, setSirenActive] = useState(false);
  const [sirenCountdown, setSirenCountdown] = useState(30);
  const [recoveryMode, setRecoveryMode] = useState(false);
  const [storageMode, setStorageMode] = useState(false);
  const [confirmModal, setConfirmModal] = useState<"immob" | "siren" | "recovery" | "storage" | null>(null);
  const [showTripHistory, setShowTripHistory] = useState(false);

  // Settings state
  const [rentalStatus, setRentalStatus] = useState("available");
  const [renterName, setRenterName] = useState("Marcus Thompson");
  const [renterPhone, setRenterPhone] = useState("(813) 555-0147");
  const [renterEmail, setRenterEmail] = useState("marcus.t@email.com");
  const [rentalStart, setRentalStart] = useState("2025-12-24");
  const [rentalEnd, setRentalEnd] = useState("2025-12-31");
  const [permImmob, setPermImmob] = useState(true);
  const [permSiren, setPermSiren] = useState(false);
  const [permGeo, setPermGeo] = useState(true);
  const [permTrips, setPermTrips] = useState(false);

  // Cart Details state
  const [cartType, setCartType] = useState("rental");
  const [cartBrand, setCartBrand] = useState("Club Car");
  const [cartModel, setCartModel] = useState("Onward");
  const [cartYear, setCartYear] = useState("2024");
  const [cartSerial, setCartSerial] = useState("CC2024-78432");
  const [cartVin, setCartVin] = useState("");
  const [cartPowertrain, setCartPowertrain] = useState("lithium");
  const [showBrandCustom, setShowBrandCustom] = useState(false);
  const [showModelCustom, setShowModelCustom] = useState(false);
  const [showYearCustom, setShowYearCustom] = useState(false);
  const [customBrandInput, setCustomBrandInput] = useState("");
  const [customModelInput, setCustomModelInput] = useState("");
  const [customYearInput, setCustomYearInput] = useState("");
  const [cartBrandOptions, setCartBrandOptions] = useState(["Club Car", "EZGO", "Yamaha", "Cushman", "Star EV", "Add custom..."]);
  const [cartModelOptions, setCartModelOptions] = useState(["Onward", "Precedent", "Tempo", "Add custom..."]);
  const [cartYearOptions, setCartYearOptions] = useState(["2025", "2024", "2023", "2022", "2021", "2020", "2019", "2018", "Add custom..."]);

  // Alert Settings state
  const [alertGeofence, setAlertGeofence] = useState(true);
  const [alertSpeed, setAlertSpeed] = useState(true);
  const [alertBattery, setAlertBattery] = useState(true);
  const [alertAfterHours, setAlertAfterHours] = useState(false);

  // Geofence Zone state
  const [geoZoneName, setGeoZoneName] = useState("Dealership Lot");
  const [geoZoneRadius, setGeoZoneRadius] = useState(500);

  // History filter
  const [historyFilter, setHistoryFilter] = useState("all");

  const sirenTimerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const activateSiren = () => {
    setSirenActive(true);
    setSirenCountdown(30);
    if (sirenTimerRef.current) clearInterval(sirenTimerRef.current);
    sirenTimerRef.current = setInterval(() => {
      setSirenCountdown(prev => {
        if (prev <= 1) {
          clearInterval(sirenTimerRef.current!);
          sirenTimerRef.current = null;
          setSirenActive(false);
          setSirenCountdown(30);
          return 30;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const stopSiren = () => {
    if (sirenTimerRef.current) { clearInterval(sirenTimerRef.current); sirenTimerRef.current = null; }
    setSirenActive(false);
    setSirenCountdown(30);
  };

  const triggerImmob = (lock: boolean) => {
    setImmobPending(true);
    setTimeout(() => {
      setImmobPending(false);
      setImmobilized(lock);
      setToast(lock ? "Cart immobilized" : "Cart unlocked");
      setTimeout(() => setToast(""), 1800);
    }, 2000);
  };

  // Photo modal state
  const [photoFileName, setPhotoFileName] = useState<string | null>(null);
  const [photoPreviewUrl, setPhotoPreviewUrl] = useState<string | null>(null);

  // Cleanup siren timer on unmount
  useEffect(() => () => { if (sirenTimerRef.current) clearInterval(sirenTimerRef.current); }, []);

  if (!type) return null;

  /* ── Standalone Photo Modal ── */
  if (type === "photo") {
    const cartLabel = data.cartModel || data.cartName || "Cart";
    const ownerLabel = data.owner || data.customerName || "Owner";
    return (
      <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 100003, display: "flex", alignItems: "center", justifyContent: "center" }} onClick={onClose}>
        <div style={{ background: "var(--bg-card)", boxShadow: "0px 25px 50px -12px rgba(0,0,0,0.25)", borderRadius: 16, width: 480, height: 644, display: "flex", flexDirection: "column", overflow: "hidden" }} onClick={e => e.stopPropagation()}>

          {/* Header */}
          <div style={{ height: 69, borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", padding: "0 20px", justifyContent: "space-between", flexShrink: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <Camera size={16} color="var(--text-primary)" />
              <span style={{ fontSize: 18, fontWeight: 600, color: "var(--text-primary)" }}>Cart Photo</span>
            </div>
            <button onClick={onClose} style={{ background: "none", border: "none", fontSize: 24, color: "#94a3b8", cursor: "pointer", lineHeight: 1, padding: 0, fontFamily: "inherit" }}>&times;</button>
          </div>

          {/* Body */}
          <div style={{ flex: 1, overflowY: "auto", padding: 20 }}>

            {/* Cart Info Bar */}
            <div style={{ background: "#0f172a", borderRadius: 12, height: 72, display: "flex", alignItems: "center", padding: "0 14px", gap: 14, marginBottom: 16, flexShrink: 0 }}>
              <div style={{ width: 44, height: 44, background: "#3b82f6", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Camera size={20} color="#fff" />
              </div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 600, color: "#f1f5f9", lineHeight: "19px" }}>{cartLabel}</div>
                <div style={{ fontSize: 12, color: "#94a3b8", marginTop: 3 }}>Owner: {ownerLabel}</div>
              </div>
            </div>

            {/* Upload Area */}
            {photoPreviewUrl ? (
              /* ── Preview state ── */
              <div style={{ border: "2px solid #334155", borderRadius: 12, height: 188, marginBottom: 16, position: "relative", overflow: "hidden" }}>
                <img src={photoPreviewUrl} alt="Cart preview" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                {/* Bottom-right action buttons */}
                <div style={{ position: "absolute", bottom: 10, right: 10, display: "flex", gap: 8 }}>
                  {/* Change button */}
                  <button
                    onClick={() => document.getElementById("photo-file-input")?.click()}
                    style={{ height: 32, padding: "0 12px 0 10px", background: "rgba(0,0,0,0.7)", border: "none", borderRadius: 8, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontFamily: "inherit" }}>
                    <RefreshCw size={14} color="#fff" />
                    <span style={{ fontSize: 11.4, color: "#fff" }}>Change</span>
                  </button>
                  {/* Remove button */}
                  <button
                    onClick={() => { setPhotoFileName(null); setPhotoPreviewUrl(null); }}
                    style={{ height: 32, padding: "0 12px 0 10px", background: "rgba(239,68,68,0.8)", border: "none", borderRadius: 8, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontFamily: "inherit" }}>
                    <Trash2 size={14} color="#fff" />
                    <span style={{ fontSize: 11.8, color: "#fff" }}>Remove</span>
                  </button>
                </div>
                <input
                  id="photo-file-input"
                  type="file"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={e => {
                    const file = e.target.files?.[0];
                    if (file) { setPhotoFileName(file.name); setPhotoPreviewUrl(URL.createObjectURL(file)); }
                  }}
                />
              </div>
            ) : (
              /* ── Empty state ── */
              <div style={{ border: "2px dashed #334155", borderRadius: 12, height: 188, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", marginBottom: 16, position: "relative", cursor: "pointer" }}
                onClick={() => document.getElementById("photo-file-input")?.click()}>
                <div style={{ width: 56, height: 56, background: "#1e293b", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
                  <Image size={20} color="#64748b" />
                </div>
                <div style={{ fontSize: 14, color: "#94a3b8", marginBottom: 4 }}>Click to upload a photo</div>
                <div style={{ fontSize: 12, color: "#64748b" }}>JPG, PNG up to 5MB</div>
                <input
                  id="photo-file-input"
                  type="file"
                  accept="image/*"
                  style={{ display: "none" }}
                  onChange={e => {
                    const file = e.target.files?.[0];
                    if (file) { setPhotoFileName(file.name); setPhotoPreviewUrl(URL.createObjectURL(file)); }
                  }}
                />
              </div>
            )}

            {/* Photo Tips */}
            <div style={{ background: "rgba(59,130,246,0.1)", border: "1px solid rgba(59,130,246,0.3)", borderRadius: 10, padding: "12px 13px" }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#3b82f6", marginBottom: 8 }}>Photo Tips</div>
              <ul style={{ margin: 0, padding: "0 0 0 16px", display: "flex", flexDirection: "column", gap: 3 }}>
                {[
                  "Take photo from front or 3/4 angle",
                  "Good lighting helps identification",
                  "Include any custom features or damage for reference",
                ].map((tip, i) => (
                  <li key={i} style={{ fontSize: 11, color: "#94a3b8", lineHeight: "18px" }}>{tip}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Footer */}
          <div style={{ height: 83, borderTop: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "0 20px", gap: 12, flexShrink: 0 }}>
            <button onClick={onClose} style={{ height: 42, padding: "0 24px", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 100, fontSize: 13.9, fontWeight: 600, color: "var(--text-primary)", cursor: "pointer", fontFamily: "inherit", boxShadow: "0 1px 3px rgba(15,23,42,0.06)" }}>Close</button>
            <button onClick={() => { if (photoFileName) { showToast("Photo saved successfully"); } }} style={{ height: 42, padding: "0 24px", background: "linear-gradient(108.68deg, #15803d 0%, #16a34a 50%, #22c55e 100%)", border: "none", borderRadius: 100, fontSize: 14, fontWeight: 600, color: "#fff", cursor: "pointer", fontFamily: "inherit", boxShadow: "0 2px 8px rgba(22,163,74,0.2)" }}>Save Photo</button>
          </div>

          {/* Toast */}
          {toast && (
            <div style={{ position: "fixed", top: 24, right: 24, background: "var(--success)", color: "#fff", padding: "14px 24px", borderRadius: 12, boxShadow: "0 8px 24px rgba(34,197,94,0.35)", display: "flex", alignItems: "center", gap: 10, fontSize: 14, fontWeight: 600, zIndex: 9999 }}>
              <CheckCircle size={18} color="#fff" /> {toast}
            </div>
          )}
        </div>
      </div>
    );
  }

  function showToast(msg: string) {
  setToast(msg);
  setTimeout(() => { setToast(""); onClose(); }, 1800);
}

  const HISTORY_EVENTS = [
    { day: "Today", items: [
      { type: "security", dot: "#dc2626", bg: "linear-gradient(135deg,#fee2e2,#fecaca)", Icon: Lock, color: "#dc2626", title: "Cart Immobilized", sub: "Remotely locked by Dave M.", time: "2:15 PM" },
      { type: "security", dot: "#16a34a", bg: "linear-gradient(135deg,#dcfce7,#bbf7d0)", Icon: Unlock, color: "#16a34a", title: "Cart Unlocked", sub: "Remotely unlocked by Dave M.", time: "3:42 PM" },
      { type: "alerts", dot: "#3b82f6", bg: "linear-gradient(135deg,#dbeafe,#bfdbfe)", Icon: MapPin, color: "#2563eb", title: "Location Update", sub: "Hyde Park, Tampa – 1.2 mi away", time: "4:18 PM" },
    ]},
    { day: "Yesterday", items: [
      { type: "security", dot: "#f59e0b", bg: "linear-gradient(135deg,#fef3c7,#fde68a)", Icon: Volume2, color: "#d97706", title: "Siren Triggered", sub: "30 second alarm by Dave M.", time: "4:55 PM" },
      { type: "geofence", dot: "#16a34a", bg: "linear-gradient(135deg,#dcfce7,#bbf7d0)", Icon: CheckCircle, color: "#16a34a", title: "Entered Safe Zone", sub: '"Dealership Lot" – back on property', time: "5:10 PM" },
    ]},
    { day: "This Week", items: [
      { type: "alerts", dot: "#f59e0b", bg: "linear-gradient(135deg,#fef3c7,#fde68a)", Icon: Moon, color: "#d97706", title: "After Hours Movement", sub: "Moved at 2:47 AM – auto-immobilized", time: "Mon" },
      { type: "geofence", dot: "#dc2626", bg: "linear-gradient(135deg,#fee2e2,#fecaca)", Icon: AlertTriangle, color: "#dc2626", title: "Left Safe Zone", sub: '"Dealership Lot" – cart left property', time: "Mon" },
      { type: "security", dot: "#3b82f6", bg: "linear-gradient(135deg,#dbeafe,#bfdbfe)", Icon: UserCheck, color: "#2563eb", title: "Rental Started", sub: "Marcus Thompson – 7 day rental", time: "Dec 24" },
    ]},
  ];

  const filteredHistory = HISTORY_EVENTS.map(group => ({
    ...group,
    items: historyFilter === "all" ? group.items : group.items.filter(i => i.type === historyFilter),
  })).filter(g => g.items.length > 0);

  return (
    <>
    <div className="dealer-modal-overlay active" onClick={onClose}>
      <div
        className={`dealer-modal${type === "tracking" || type === "settings" || type === "diagnostics" || type === "customer-view" ? " wide" : type === "contact" ? " narrow" : ""}`}
        style={type === "tracking" || type === "settings" || type === "diagnostics" || type === "customer-view" ? { maxWidth: 880 } : undefined}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="dealer-modal-header">
          <h2>
            {type === "tracking" && <><MapPin size={20} color="var(--accent)" /> Live Tracking <span className="cart-badge">{data.cartName}</span></>}
            {type === "settings" && <><Settings size={20} color="var(--accent)" /> Cart Settings <span className="cart-badge">{data.cartType || "Rental"}</span></>}
            {type === "diagnostics" && <><Activity size={20} color="var(--accent)" /> Diagnostics <span className="cart-badge">{data.cartName}</span></>}
            {type === "history" && (
              <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 36, height: 36, background: "linear-gradient(135deg, var(--accent), #6366f1)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <History size={18} color="#fff" />
                </div>
                <div>
                  <div style={{ fontSize: 18, fontWeight: 700 }}>Activity History</div>
                  <div style={{ fontSize: 12, fontWeight: 500, color: "var(--text-secondary)" }}>{data.cartName}</div>
                </div>
              </div>
            )}
            {type === "customer-view" && <><Eye size={20} color="var(--accent)" /> <span id="customer-view-name">{data.customerName}</span></>}
            {type === "contact" && <><MessageCircle size={20} /> Contact</>}
            {type === "schedule" && <><CalendarPlus size={20} /> Schedule Service</>}
          </h2>
          <button className="dealer-modal-close" onClick={onClose}>&times;</button>
        </div>

        {/* Body */}
        <div className="dealer-modal-body" style={
          type === "tracking" ? { display: "grid", gridTemplateColumns: "1fr 280px", gap: 16 } :
          type === "settings" ? { display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, maxHeight: "75vh", overflowY: "auto" } :
          type === "customer-view" ? { display: "grid", gridTemplateColumns: "200px 1fr", gap: 20 } :
          type === "schedule" ? { display: "grid", gridTemplateColumns: "220px 1fr", gap: 20 } :
          type === "history" ? { paddingTop: 12 } :
          undefined
        }>

          {/* ══ TRACKING MODAL ══ */}
          {type === "tracking" && (
            <>
              {/* Left: Map + Trip History button */}
              <div>
                <div style={{ height: 280, background: "#f1f5f9", border: "1px solid #e2e8f0", borderRadius: 12, position: "relative", overflow: "hidden", marginBottom: 12 }}>
                  <TrackingModalMap lat={39.7867} lng={-74.9573} />

                  {/* Status overlays — light theme */}
                  <div style={{ position: "absolute", top: 10, left: 10, right: 10, display: "flex", gap: 6, zIndex: 1000, pointerEvents: "none" }}>
                    {[
                      { label: "Status", value: "Online", valueColor: "#10b981", dot: true },
                      { label: "Speed", value: "12 mph", valueColor: "#0f172a", icon: <Gauge size={10} color="#3b82f6" /> },
                      { label: "Battery", value: "62%", valueColor: "#0f172a", icon: <Battery size={10} color="#10b981" /> },
                    ].map((s, i) => (
                      <div key={i} style={{ flex: 1, background: "rgba(255,255,255,0.95)", backdropFilter: "blur(8px)", borderRadius: 8, padding: "8px 10px", border: "1px solid #e2e8f0", boxShadow: "0 2px 8px rgba(0,0,0,0.08)" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: 4, marginBottom: 2 }}>
                          {s.dot ? <span style={{ width: 6, height: 6, background: "#10b981", borderRadius: "50%" }} /> : s.icon}
                          <span style={{ fontSize: 10, color: "#64748b" }}>{s.label}</span>
                        </div>
                        <div style={{ fontSize: 14, fontWeight: 700, color: s.valueColor }}>{s.value}</div>
                      </div>
                    ))}
                  </div>

                  {/* Zoom controls */}
                  <div style={{ position: "absolute", top: 60, right: 10, display: "flex", flexDirection: "column", gap: 4, zIndex: 1000 }}>
                    <button style={{ width: 32, height: 32, background: "rgba(255,255,255,0.95)", border: "1px solid #e2e8f0", borderRadius: 6, color: "#0f172a", fontSize: 16, cursor: "pointer", boxShadow: "0 2px 8px rgba(0,0,0,0.08)", display: "flex", alignItems: "center", justifyContent: "center", padding: 0, fontFamily: "inherit" }}>+</button>
                    <button style={{ width: 32, height: 32, background: "rgba(255,255,255,0.95)", border: "1px solid #e2e8f0", borderRadius: 6, color: "#0f172a", fontSize: 16, cursor: "pointer", boxShadow: "0 2px 8px rgba(0,0,0,0.08)", display: "flex", alignItems: "center", justifyContent: "center", padding: 0, fontFamily: "inherit" }}>−</button>
                  </div>

                  {/* Location bar */}
                  <div style={{ position: "absolute", bottom: 10, left: 10, right: 10, background: "rgba(255,255,255,0.95)", backdropFilter: "blur(8px)", borderRadius: 10, padding: "10px 12px", border: "1px solid #e2e8f0", boxShadow: "0 2px 8px rgba(0,0,0,0.08)", zIndex: 1000 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                        <div style={{ width: 28, height: 28, background: "#dcfce7", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <MapPin size={14} color="#16a34a" />
                        </div>
                        <div>
                          <div style={{ fontSize: 12, fontWeight: 600, color: "#0f172a" }}>Fairway 7 • Pine Valley GC</div>
                          <div style={{ fontSize: 10, color: "#16a34a", display: "flex", alignItems: "center", gap: 4 }}>
                            <CheckCircle size={10} /> In Zone
                          </div>
                        </div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ fontSize: 10, color: "#64748b" }}>Last updated</div>
                        <div style={{ fontSize: 11, fontWeight: 500, color: "#0f172a" }}>Just now</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* View Trip History button */}
                <button
                  onClick={() => setShowTripHistory(true)}
                  style={{ width: "100%", padding: 10, background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 8, color: "var(--text-primary)", fontSize: 13, fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, fontFamily: "var(--font-main)" }}
                >
                  <History size={14} color="var(--accent)" /> View Trip History
                </button>
              </div>

              {/* Right: Stats + Security Controls */}
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  <div className="modal-card" style={{ margin: 0, textAlign: "center", padding: 10 }}>
                    <Gauge size={18} color="var(--success)" style={{ margin: "0 auto 4px" }} />
                    <div style={{ fontSize: 20, fontWeight: 700 }}>12</div>
                    <div style={{ fontSize: 10, color: "var(--text-muted)" }}>mph</div>
                  </div>
                  <div className="modal-card" style={{ margin: 0, textAlign: "center", padding: 10 }}>
                    <Battery size={18} color="var(--success)" style={{ margin: "0 auto 4px" }} />
                    <div style={{ fontSize: 20, fontWeight: 700 }}>62%</div>
                    <div style={{ fontSize: 10, color: "var(--text-muted)" }}>battery</div>
                  </div>
                </div>

                <div className="modal-card" style={{ margin: 0, padding: 12 }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: "var(--text-muted)", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.5px" }}>Security Controls</div>

                  {/* Immobilizer */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid var(--border)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 8, height: 8, background: immobPending ? "#f59e0b" : immobilized ? "#ef4444" : "var(--success)", borderRadius: "50%", boxShadow: `0 0 4px ${immobPending ? "#f59e0b" : immobilized ? "#ef4444" : "var(--success)"}` }} />
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 500, color: "var(--text-primary)" }}>Immobilizer</div>
                        <div style={{ fontSize: 10, color: immobPending ? "#f59e0b" : "var(--text-muted)" }}>
                          {immobPending ? (immobilized ? "Unlocking..." : "Immobilizing...") : immobilized ? "Locked" : "Ready"}
                        </div>
                      </div>
                    </div>
                    <button
                      disabled={immobPending}
                      onClick={() => setConfirmModal("immob")}
                      style={{ padding: "6px 12px", background: immobPending ? "var(--bg-elevated)" : immobilized ? "var(--success)" : "#ef4444", border: immobPending ? "1px solid var(--border)" : "none", borderRadius: 6, color: immobPending ? "var(--text-muted)" : "#fff", fontSize: 11, fontWeight: 600, cursor: immobPending ? "not-allowed" : "pointer", display: "flex", alignItems: "center", gap: 4, fontFamily: "var(--font-main)", opacity: immobPending ? 0.7 : 1 }}>
                      {immobPending
                        ? <><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ animation: "spin 1s linear infinite" }}><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg> Pending</>
                        : immobilized ? <><Unlock size={12} /> Unlock</> : <><Lock size={12} /> Lock</>
                      }
                    </button>
                  </div>

                  {/* Siren */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid var(--border)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 8, height: 8, background: sirenActive ? "#f59e0b" : "var(--text-muted)", borderRadius: "50%", ...(sirenActive ? { boxShadow: "0 0 4px #f59e0b" } : {}) }} />
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 500, color: "var(--text-primary)" }}>Siren</div>
                        <div style={{ fontSize: 10, color: sirenActive ? "#f59e0b" : "var(--text-muted)" }}>{sirenActive ? `Active... (${sirenCountdown}s)` : "Ready"}</div>
                      </div>
                    </div>
                    {sirenActive
                      ? <button onClick={() => { stopSiren(); setToast("Siren stopped"); setTimeout(() => setToast(""), 1800); }} style={{ padding: "6px 12px", background: "var(--bg-elevated)", border: "1px solid var(--border)", borderRadius: 6, color: "var(--text-primary)", fontSize: 11, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 4, fontFamily: "var(--font-main)" }}>
                          <BellIcon size={12} /> Stop
                        </button>
                      : <button onClick={() => setConfirmModal("siren")} style={{ padding: "6px 12px", background: "#f59e0b", border: "none", borderRadius: 6, color: "#fff", fontSize: 11, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 4, fontFamily: "var(--font-main)" }}>
                          <BellRing size={12} /> Sound
                        </button>
                    }
                  </div>

                  {/* Recovery Mode */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: "1px solid var(--border)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 8, height: 8, background: recoveryMode ? "#8b5cf6" : "var(--text-muted)", borderRadius: "50%", ...(recoveryMode ? { boxShadow: "0 0 4px #8b5cf6" } : {}) }} />
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 500, color: "var(--text-primary)" }}>Recovery Mode</div>
                        <div style={{ fontSize: 10, color: recoveryMode ? "#8b5cf6" : "var(--text-muted)" }}>{recoveryMode ? "Enhanced tracking" : "Not active"}</div>
                      </div>
                    </div>
                    <button onClick={() => setConfirmModal("recovery")} style={{ padding: "6px 12px", background: recoveryMode ? "#8b5cf6" : "var(--bg-card)", border: recoveryMode ? "none" : "1px solid var(--border)", borderRadius: 6, color: recoveryMode ? "#fff" : "var(--text-primary)", fontSize: 11, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 4, fontFamily: "var(--font-main)" }}>
                      <Radar size={12} color={recoveryMode ? "#fff" : "#8b5cf6"} /> {recoveryMode ? "Disable" : "Enable"}
                    </button>
                  </div>

                  {/* Long Term Storage */}
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 8, height: 8, background: storageMode ? "#6366f1" : "var(--text-muted)", borderRadius: "50%", ...(storageMode ? { boxShadow: "0 0 4px #6366f1" } : {}) }} />
                      <div>
                        <div style={{ fontSize: 12, fontWeight: 500, color: "var(--text-primary)" }}>Long Term Storage</div>
                        <div style={{ fontSize: 10, color: storageMode ? "#6366f1" : "var(--text-muted)" }}>{storageMode ? "Low-power mode" : "Normal tracking"}</div>
                      </div>
                    </div>
                    <button onClick={() => setConfirmModal("storage")} style={{ padding: "6px 12px", background: storageMode ? "#6366f1" : "var(--bg-card)", border: storageMode ? "none" : "1px solid var(--border)", borderRadius: 6, color: storageMode ? "#fff" : "var(--text-primary)", fontSize: 11, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 4, fontFamily: "var(--font-main)" }}>
                      {storageMode ? <><Sun size={12} color="#fff" /> Wake Up</> : <><Moon size={12} color="#6366f1" /> Enable</>}
                    </button>
                  </div>
                </div>

                {/* Renter Info Card */}
                <div className="modal-card" style={{ margin: 0, padding: "12px 14px" }}>
                  <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 4 }}>Renter</div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: "var(--text-primary)", marginBottom: 8 }}>Mike Thompson</div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 2 }}>Due: 2:00 PM</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#10b981" }}>4.5 hrs left</div>
                </div>
              </div>
            </>
          )}

          {/* ══ CONFIRM MODALS ══ */}
          {confirmModal && (
            <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", zIndex: 200000, display: "flex", alignItems: "center", justifyContent: "center" }} onClick={() => setConfirmModal(null)}>
              <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 20, width: 380, padding: "28px 24px", boxShadow: "0 25px 60px rgba(0,0,0,0.4)" }} onClick={e => e.stopPropagation()}>

                {/* Immobilizer confirm */}
                {confirmModal === "immob" && (
                  <>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 20 }}>
                      <div style={{ width: 64, height: 64, background: "linear-gradient(135deg,#fef3c7,#fde68a)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
                        <AlertTriangle size={28} color="#d97706" />
                      </div>
                      <div style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginBottom: 8 }}>{immobilized ? "Deactivate Immobilizer?" : "Activate Immobilizer?"}</div>
                      <div style={{ fontSize: 13, color: "var(--text-muted)", textAlign: "center", lineHeight: 1.5 }}>{immobilized ? "The cart will be unlocked and renter can drive again." : "This will prevent the cart from being driven."}</div>
                    </div>
                    <div style={{ background: "var(--bg-elevated)", borderRadius: 12, padding: "12px 14px", marginBottom: 20 }}>
                      {[
                        { icon: <Shield size={13} color="#d97706" />, text: "Activates at next complete stop" },
                        { icon: <Lock size={13} color="#d97706" />, text: "Ignition will be locked remotely" },
                        { icon: <Shield size={13} color="#d97706" />, text: "Action will be logged in history" },
                      ].map((b, i) => (
                        <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "5px 0" }}>
                          <div style={{ width: 26, height: 26, background: "rgba(217,119,6,0.15)", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{b.icon}</div>
                          <span style={{ fontSize: 12, color: "var(--text-secondary)" }}>{b.text}</span>
                        </div>
                      ))}
                    </div>
                    <div style={{ display: "flex", gap: 10 }}>
                      <button onClick={() => setConfirmModal(null)} style={{ flex: 1, height: 42, background: "var(--bg-elevated)", border: "1px solid var(--border)", borderRadius: 100, fontSize: 13, fontWeight: 600, color: "var(--text-primary)", cursor: "pointer", fontFamily: "var(--font-main)" }}>Cancel</button>
                      <button onClick={() => { setConfirmModal(null); triggerImmob(!immobilized); }} style={{ flex: 1, height: 42, background: "linear-gradient(135deg,#b91c1c,#ef4444)", border: "none", borderRadius: 100, fontSize: 13, fontWeight: 600, color: "#fff", cursor: "pointer", fontFamily: "var(--font-main)" }}>
                        {immobilized ? "Unlock" : "Confirm"}
                      </button>
                    </div>
                  </>
                )}

                {/* Siren confirm */}
                {confirmModal === "siren" && (
                  <>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 20 }}>
                      <div style={{ width: 64, height: 64, background: "linear-gradient(135deg,#fee2e2,#fecaca)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
                        <Volume2 size={28} color="#dc2626" />
                      </div>
                      <div style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginBottom: 8 }}>Sound Siren?</div>
                      <div style={{ fontSize: 13, color: "var(--text-muted)", textAlign: "center", lineHeight: 1.5 }}>This will trigger the cart's audible alarm immediately.</div>
                    </div>
                    <div style={{ background: "var(--bg-elevated)", borderRadius: 12, padding: "12px 14px", marginBottom: 20 }}>
                      {[
                        { icon: <Volume2 size={13} color="#dc2626" />, text: "100dB alarm will sound on cart" },
                        { icon: <Shield size={13} color="#dc2626" />, text: "Auto-stops after 30 seconds" },
                        { icon: <BellIcon size={13} color="#dc2626" />, text: "Can be stopped manually anytime" },
                      ].map((b, i) => (
                        <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "5px 0" }}>
                          <div style={{ width: 26, height: 26, background: "rgba(220,38,38,0.12)", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{b.icon}</div>
                          <span style={{ fontSize: 12, color: "var(--text-secondary)" }}>{b.text}</span>
                        </div>
                      ))}
                    </div>
                    <div style={{ display: "flex", gap: 10 }}>
                      <button onClick={() => setConfirmModal(null)} style={{ flex: 1, height: 42, background: "var(--bg-elevated)", border: "1px solid var(--border)", borderRadius: 100, fontSize: 13, fontWeight: 600, color: "var(--text-primary)", cursor: "pointer", fontFamily: "var(--font-main)" }}>Cancel</button>
                      <button onClick={() => { setConfirmModal(null); activateSiren(); setToast("Siren activated"); setTimeout(() => setToast(""), 1800); }} style={{ flex: 1, height: 42, background: "linear-gradient(135deg,#b91c1c,#ef4444)", border: "none", borderRadius: 100, fontSize: 13, fontWeight: 600, color: "#fff", cursor: "pointer", fontFamily: "var(--font-main)" }}>
                        Sound Siren
                      </button>
                    </div>
                  </>
                )}

                {/* Recovery Mode confirm */}
                {confirmModal === "recovery" && (
                  <>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 20 }}>
                      <div style={{ width: 64, height: 64, background: "linear-gradient(135deg,#ede9fe,#ddd6fe)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
                        <Radar size={28} color="#7c3aed" />
                      </div>
                      <div style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginBottom: 8 }}>{recoveryMode ? "Disable Recovery Mode?" : "Enable Recovery Mode?"}</div>
                      <div style={{ fontSize: 13, color: "var(--text-muted)", textAlign: "center", lineHeight: 1.5 }}>{recoveryMode ? "Cart will return to standard tracking." : "Increases tracking frequency for cart recovery."}</div>
                    </div>
                    <div style={{ background: "var(--bg-elevated)", borderRadius: 12, padding: "12px 14px", marginBottom: 20 }}>
                      {[
                        { icon: <Shield size={13} color="#7c3aed" />, text: "Location updates every 30 seconds" },
                        { icon: <BellIcon size={13} color="#7c3aed" />, text: "Geofence & motion alerts enabled" },
                        { icon: <Shield size={13} color="#7c3aed" />, text: "Priority support team notified" },
                      ].map((b, i) => (
                        <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "5px 0" }}>
                          <div style={{ width: 26, height: 26, background: "rgba(124,58,237,0.12)", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{b.icon}</div>
                          <span style={{ fontSize: 12, color: "var(--text-secondary)" }}>{b.text}</span>
                        </div>
                      ))}
                    </div>
                    <div style={{ display: "flex", gap: 10 }}>
                      <button onClick={() => setConfirmModal(null)} style={{ flex: 1, height: 42, background: "var(--bg-elevated)", border: "1px solid var(--border)", borderRadius: 100, fontSize: 13, fontWeight: 600, color: "var(--text-primary)", cursor: "pointer", fontFamily: "var(--font-main)" }}>Cancel</button>
                      <button onClick={() => { setRecoveryMode(v => !v); setToast(recoveryMode ? "Recovery mode disabled" : "Recovery mode enabled"); setConfirmModal(null); setTimeout(() => setToast(""), 1800); }} style={{ flex: 1, height: 42, background: "linear-gradient(135deg,#6d28d9,#8b5cf6)", border: "none", borderRadius: 100, fontSize: 13, fontWeight: 600, color: "#fff", cursor: "pointer", fontFamily: "var(--font-main)" }}>
                        {recoveryMode ? "Disable" : "Enable"}
                      </button>
                    </div>
                  </>
                )}

                {/* Storage Mode confirm */}
                {confirmModal === "storage" && (
                  <>
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", marginBottom: 20 }}>
                      <div style={{ width: 64, height: 64, background: "linear-gradient(135deg,#e0e7ff,#c7d2fe)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 14 }}>
                        <Moon size={28} color="#4338ca" />
                      </div>
                      <div style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginBottom: 8 }}>{storageMode ? "Disable Storage Mode?" : "Enable Storage Mode?"}</div>
                      <div style={{ fontSize: 13, color: "var(--text-muted)", textAlign: "center", lineHeight: 1.5 }}>{storageMode ? "Cart will return to normal tracking frequency." : "Optimizes battery for long-term storage."}</div>
                    </div>
                    <div style={{ background: "var(--bg-elevated)", borderRadius: 12, padding: "12px 14px", marginBottom: 20 }}>
                      {[
                        { icon: <Moon size={13} color="#4338ca" />, text: "Location updates every 24 hours" },
                        { icon: <BellIcon size={13} color="#4338ca" />, text: "Movement alerts only when disturbed" },
                        { icon: <Battery size={13} color="#4338ca" />, text: "Battery life extended 6+ months" },
                      ].map((b, i) => (
                        <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "5px 0" }}>
                          <div style={{ width: 26, height: 26, background: "rgba(67,56,202,0.12)", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{b.icon}</div>
                          <span style={{ fontSize: 12, color: "var(--text-secondary)" }}>{b.text}</span>
                        </div>
                      ))}
                    </div>
                    <div style={{ display: "flex", gap: 10 }}>
                      <button onClick={() => setConfirmModal(null)} style={{ flex: 1, height: 42, background: "var(--bg-elevated)", border: "1px solid var(--border)", borderRadius: 100, fontSize: 13, fontWeight: 600, color: "var(--text-primary)", cursor: "pointer", fontFamily: "var(--font-main)" }}>Cancel</button>
                      <button onClick={() => { setStorageMode(v => !v); setToast(storageMode ? "Storage mode disabled" : "Storage mode enabled"); setConfirmModal(null); setTimeout(() => setToast(""), 1800); }} style={{ flex: 1, height: 42, background: "linear-gradient(135deg,#3730a3,#6366f1)", border: "none", borderRadius: 100, fontSize: 13, fontWeight: 600, color: "#fff", cursor: "pointer", fontFamily: "var(--font-main)" }}>
                        {storageMode ? "Disable" : "Enable"}
                      </button>
                    </div>
                  </>
                )}

              </div>
            </div>
          )}

          {/* ══ SETTINGS MODAL ══ */}
          {type === "settings" && (
            <>
              {/* Left Column */}
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {/* Assignment */}
                <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, overflow: "hidden" }}>
                  <div style={{ padding: "14px 16px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 36, height: 36, background: "linear-gradient(135deg,#dbeafe,#bfdbfe)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Tag size={16} color="#2563eb" />
                    </div>
                    <span style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)" }}>Assignment</span>
                  </div>
                  <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--border)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 13, color: "var(--text-muted)" }}>Display Name</span>
                      <input type="text" defaultValue={data.cartName} style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", color: "var(--text-primary)", padding: "8px 12px", borderRadius: 8, fontSize: 13, width: 140, textAlign: "right", fontFamily: "var(--font-main)" }} />
                    </div>
                  </div>
                  <div style={{ padding: "12px 16px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 13, color: "var(--text-muted)" }}>Cart Type</span>
                      <select value={cartType} onChange={e => setCartType(e.target.value)} style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", color: "var(--text-primary)", padding: "8px 12px", borderRadius: 8, fontSize: 13, fontFamily: "var(--font-main)" }}>
                        <option value="rental">Rental</option>
                        <option value="demo">Demo / Showroom</option>
                        <option value="shop">Shop Cart</option>
                        <option value="inventory">Unassigned</option>
                      </select>
                    </div>
                  </div>
                </div>

                {/* Rental Management */}
                {cartType === "rental" && <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, overflow: "hidden" }}>
                  <div style={{ padding: "14px 16px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 36, height: 36, background: "linear-gradient(135deg,#fef3c7,#fde68a)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <CalendarClock size={16} color="#d97706" />
                    </div>
                    <span style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)" }}>Rental Management</span>
                  </div>
                  <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--border)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 13, color: "var(--text-muted)" }}>Rental Status</span>
                      <select value={rentalStatus} onChange={e => setRentalStatus(e.target.value)} style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", color: "var(--text-primary)", padding: "8px 12px", borderRadius: 8, fontSize: 13, fontFamily: "var(--font-main)" }}>
                        <option value="available">Available</option>
                        <option value="rented">Currently Rented</option>
                        <option value="reserved">Reserved</option>
                        <option value="maintenance">In Maintenance</option>
                      </select>
                    </div>
                  </div>

                  {(rentalStatus === "rented" || rentalStatus === "reserved") && (
                    <>
                      <div style={{ padding: "10px 16px", background: "linear-gradient(135deg,rgba(251,191,36,0.1),rgba(245,158,11,0.05))", borderBottom: "1px solid var(--border)" }}>
                        <span style={{ fontSize: 11, fontWeight: 600, color: "#d97706", textTransform: "uppercase", letterSpacing: "0.5px" }}>Renter Information</span>
                      </div>
                      {[
                        { label: "Renter Name", value: renterName, setter: setRenterName, type: "text" },
                        { label: "Phone", value: renterPhone, setter: setRenterPhone, type: "tel" },
                        { label: "Email", value: renterEmail, setter: setRenterEmail, type: "email" },
                      ].map(f => (
                        <div key={f.label} style={{ padding: "12px 16px", borderBottom: "1px solid var(--border)" }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                            <span style={{ fontSize: 13, color: "var(--text-muted)" }}>{f.label}</span>
                            <input type={f.type} value={f.value} onChange={e => f.setter(e.target.value)} style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", color: "var(--text-primary)", padding: "8px 12px", borderRadius: 8, fontSize: 13, width: 160, textAlign: "right", fontFamily: "var(--font-main)" }} />
                          </div>
                        </div>
                      ))}

                      <div style={{ padding: "10px 16px", background: "linear-gradient(135deg,rgba(59,130,246,0.1),rgba(37,99,235,0.05))", borderBottom: "1px solid var(--border)" }}>
                        <span style={{ fontSize: 11, fontWeight: 600, color: "#2563eb", textTransform: "uppercase", letterSpacing: "0.5px" }}>Rental Period</span>
                      </div>
                      <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--border)" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <span style={{ fontSize: 13, color: "var(--text-muted)" }}>Start Date</span>
                          <input type="date" value={rentalStart} onChange={e => setRentalStart(e.target.value)} style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", color: "var(--text-primary)", padding: "8px 12px", borderRadius: 8, fontSize: 13, fontFamily: "var(--font-main)" }} />
                        </div>
                      </div>
                      <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--border)" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                          <span style={{ fontSize: 13, color: "var(--text-muted)" }}>End Date</span>
                          <input type="date" value={rentalEnd} onChange={e => setRentalEnd(e.target.value)} style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", color: "var(--text-primary)", padding: "8px 12px", borderRadius: 8, fontSize: 13, fontFamily: "var(--font-main)" }} />
                        </div>
                      </div>

                      <div style={{ padding: "10px 16px", background: "linear-gradient(135deg,rgba(139,92,246,0.1),rgba(124,58,237,0.05))", borderBottom: "1px solid var(--border)" }}>
                        <span style={{ fontSize: 11, fontWeight: 600, color: "#7c3aed", textTransform: "uppercase", letterSpacing: "0.5px" }}>Renter App Access</span>
                      </div>
                      <div style={{ padding: 14 }}>
                        <div style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", borderRadius: 10, padding: 12, marginBottom: 14 }}>
                          <div style={{ fontSize: 11, fontWeight: 600, color: "var(--text-muted)", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.5px" }}>Renter Permissions</div>
                          {[
                            { icon: MapPin, bg: "linear-gradient(135deg,#dbeafe,#bfdbfe)", color: "#2563eb", label: "Location & Battery", sub: "View cart location and charge level", active: true, locked: true, onChange: () => {} },
                            { icon: Lock, bg: "linear-gradient(135deg,#fef3c7,#fde68a)", color: "#d97706", label: "Immobilizer", sub: "Lock/unlock cart remotely", active: permImmob, locked: false, onChange: () => setPermImmob(!permImmob) },
                            { icon: Volume2, bg: "linear-gradient(135deg,#fee2e2,#fecaca)", color: "#dc2626", label: "Siren", sub: "Sound alarm to locate cart", active: permSiren, locked: false, onChange: () => setPermSiren(!permSiren) },
                            { icon: Radar, bg: "linear-gradient(135deg,#dcfce7,#bbf7d0)", color: "#16a34a", label: "Geofence Alerts", sub: "Notify if cart leaves zone", active: permGeo, locked: false, onChange: () => setPermGeo(!permGeo) },
                            { icon: Route, bg: "linear-gradient(135deg,#e0e7ff,#c7d2fe)", color: "#4f46e5", label: "Trip History", sub: "View past routes and trips", active: permTrips, locked: false, onChange: () => setPermTrips(!permTrips) },
                          ].map((p, i, arr) => (
                            <div key={p.label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: i < arr.length - 1 ? "1px solid var(--border)" : "none" }}>
                              <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                                <div style={{ width: 28, height: 28, background: p.bg, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center" }}>
                                  <p.icon size={14} color={p.color} />
                                </div>
                                <div>
                                  <div style={{ fontSize: 12, fontWeight: 500, color: "var(--text-primary)" }}>{p.label}</div>
                                  <div style={{ fontSize: 10, color: "var(--text-muted)" }}>{p.sub}</div>
                                </div>
                              </div>
                              <div onClick={p.locked ? undefined : p.onChange} style={{ width: 36, height: 20, background: p.active ? "#22c55e" : "#cbd5e1", borderRadius: 10, position: "relative", cursor: p.locked ? "not-allowed" : "pointer", opacity: p.locked ? 0.7 : 1 }}>
                                <div style={{ position: "absolute", top: 2, right: p.active ? 2 : "auto", left: p.active ? "auto" : 2, width: 16, height: 16, background: "#fff", borderRadius: "50%", boxShadow: "0 1px 3px rgba(0,0,0,0.2)", transition: "all 0.2s" }} />
                              </div>
                            </div>
                          ))}
                        </div>
                        <button onClick={() => showToast("App access sent to renter!")} style={{ width: "100%", padding: 12, background: "linear-gradient(135deg,#8b5cf6,#7c3aed)", border: "none", borderRadius: 10, color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, fontFamily: "var(--font-main)" }}>
                          <Send size={14} /> Send App Access to Renter
                        </button>
                        <p style={{ fontSize: 10, color: "var(--text-muted)", margin: "10px 0 0", lineHeight: 1.4, textAlign: "center" }}>Access automatically expires on rental end date</p>
                      </div>
                    </>
                  )}

                  <div style={{ padding: "12px 16px", borderTop: "1px solid var(--border)" }}>
                    <button onClick={() => { setRentalStatus("available"); setRenterName(""); setRenterPhone(""); setRenterEmail(""); showToast("Rental cleared"); }} style={{ width: "100%", padding: "10px 14px", background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 8, color: "#dc2626", fontSize: 12, fontWeight: 500, cursor: "pointer", fontFamily: "var(--font-main)", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                      <XCircle size={14} /> End Rental &amp; Clear Info
                    </button>
                  </div>
                </div>}

                {/* Cart Details */}
                <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, overflow: "hidden" }}>
                  <div style={{ padding: "14px 16px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 36, height: 36, background: "linear-gradient(135deg,#ddd6fe,#c4b5fd)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Car size={16} color="#7c3aed" />
                    </div>
                    <span style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)" }}>Cart Details</span>
                  </div>
                  {/* Brand */}
                  <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--border)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 13, color: "var(--text-muted)" }}>Brand</span>
                      <select value={cartBrand} onChange={e => { if (e.target.value === "Add custom...") { setShowBrandCustom(true); } else { setCartBrand(e.target.value); setShowBrandCustom(false); } }} style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", color: "var(--text-primary)", padding: "8px 12px", borderRadius: 8, fontSize: 13, width: 130, fontFamily: "var(--font-main)" }}>
                        {cartBrandOptions.map(o => <option key={o} value={o}>{o}</option>)}
                      </select>
                    </div>
                    {showBrandCustom && (
                      <div style={{ display: "flex", justifyContent: "flex-end", gap: 6, marginTop: 8 }}>
                        <input type="text" value={customBrandInput} onChange={e => setCustomBrandInput(e.target.value)} placeholder="Brand name" style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", color: "var(--text-primary)", padding: "6px 10px", borderRadius: 6, fontSize: 12, width: 100, fontFamily: "var(--font-main)" }} />
                        <button onClick={() => { if (customBrandInput.trim()) { const newOpts = [...cartBrandOptions.slice(0, -1), customBrandInput.trim(), "Add custom..."]; setCartBrandOptions(newOpts); setCartBrand(customBrandInput.trim()); setCustomBrandInput(""); setShowBrandCustom(false); } }} style={{ padding: "6px 10px", fontSize: 11, background: "var(--accent,#3b82f6)", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontFamily: "var(--font-main)" }}>Add</button>
                      </div>
                    )}
                  </div>
                  {/* Model */}
                  <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--border)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 13, color: "var(--text-muted)" }}>Model</span>
                      <select value={cartModel} onChange={e => { if (e.target.value === "Add custom...") { setShowModelCustom(true); } else { setCartModel(e.target.value); setShowModelCustom(false); } }} style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", color: "var(--text-primary)", padding: "8px 12px", borderRadius: 8, fontSize: 13, width: 130, fontFamily: "var(--font-main)" }}>
                        {cartModelOptions.map(o => <option key={o} value={o}>{o}</option>)}
                      </select>
                    </div>
                    {showModelCustom && (
                      <div style={{ display: "flex", justifyContent: "flex-end", gap: 6, marginTop: 8 }}>
                        <input type="text" value={customModelInput} onChange={e => setCustomModelInput(e.target.value)} placeholder="Model name" style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", color: "var(--text-primary)", padding: "6px 10px", borderRadius: 6, fontSize: 12, width: 100, fontFamily: "var(--font-main)" }} />
                        <button onClick={() => { if (customModelInput.trim()) { const newOpts = [...cartModelOptions.slice(0, -1), customModelInput.trim(), "Add custom..."]; setCartModelOptions(newOpts); setCartModel(customModelInput.trim()); setCustomModelInput(""); setShowModelCustom(false); } }} style={{ padding: "6px 10px", fontSize: 11, background: "var(--accent,#3b82f6)", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontFamily: "var(--font-main)" }}>Add</button>
                      </div>
                    )}
                  </div>
                  {/* Year */}
                  <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--border)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 13, color: "var(--text-muted)" }}>Year</span>
                      <select value={cartYear} onChange={e => { if (e.target.value === "Add custom...") { setShowYearCustom(true); } else { setCartYear(e.target.value); setShowYearCustom(false); } }} style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", color: "var(--text-primary)", padding: "8px 12px", borderRadius: 8, fontSize: 13, width: 90, fontFamily: "var(--font-main)" }}>
                        {cartYearOptions.map(o => <option key={o} value={o}>{o}</option>)}
                      </select>
                    </div>
                    {showYearCustom && (
                      <div style={{ display: "flex", justifyContent: "flex-end", gap: 6, marginTop: 8 }}>
                        <input type="text" value={customYearInput} onChange={e => setCustomYearInput(e.target.value)} placeholder="e.g., 2010" style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", color: "var(--text-primary)", padding: "6px 10px", borderRadius: 6, fontSize: 12, width: 70, fontFamily: "var(--font-main)" }} />
                        <button onClick={() => { if (customYearInput.trim()) { const newOpts = [...cartYearOptions.slice(0, -1), customYearInput.trim(), "Add custom..."]; setCartYearOptions(newOpts); setCartYear(customYearInput.trim()); setCustomYearInput(""); setShowYearCustom(false); } }} style={{ padding: "6px 10px", fontSize: 11, background: "var(--accent,#3b82f6)", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer", fontFamily: "var(--font-main)" }}>Add</button>
                      </div>
                    )}
                  </div>
                  {/* Serial # */}
                  <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--border)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 13, color: "var(--text-muted)" }}>Serial #</span>
                      <input type="text" value={cartSerial} onChange={e => setCartSerial(e.target.value)} style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", color: "var(--text-primary)", padding: "8px 12px", borderRadius: 8, fontSize: 13, fontFamily: "monospace", width: 130, textAlign: "right" }} />
                    </div>
                  </div>
                  {/* VIN */}
                  <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--border)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 13, color: "var(--text-muted)" }}>VIN</span>
                      <input type="text" value={cartVin} onChange={e => setCartVin(e.target.value)} placeholder="If applicable" style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", color: "var(--text-primary)", padding: "8px 12px", borderRadius: 8, fontSize: 13, fontFamily: "monospace", width: 130, textAlign: "right" }} />
                    </div>
                  </div>
                  {/* Powertrain */}
                  <div style={{ padding: "12px 16px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 13, color: "var(--text-muted)" }}>Powertrain</span>
                      <select value={cartPowertrain} onChange={e => setCartPowertrain(e.target.value)} style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", color: "var(--text-primary)", padding: "8px 12px", borderRadius: 8, fontSize: 13, fontFamily: "var(--font-main)" }}>
                        <option value="lithium">Lithium</option>
                        <option value="lead-acid">Lead-Acid</option>
                        <option value="gas">Gas</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column */}
              <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
                {/* Alert Settings */}
                <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, overflow: "hidden" }}>
                  <div style={{ padding: "14px 16px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 36, height: 36, background: "linear-gradient(135deg,#fef3c7,#fde68a)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <BellIcon size={16} color="#d97706" />
                    </div>
                    <span style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)" }}>Alert Settings</span>
                  </div>
                  {/* Geofence Alerts */}
                  <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 32, height: 32, background: "linear-gradient(135deg,#fef3c7,#fde68a)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <MapPin size={14} color="#d97706" />
                      </div>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-primary)" }}>Geofence Alerts</div>
                        <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Cart leaves boundary</div>
                      </div>
                    </div>
                    <div onClick={() => setAlertGeofence(!alertGeofence)} style={{ width: 36, height: 20, background: alertGeofence ? "#22c55e" : "#cbd5e1", borderRadius: 10, position: "relative", cursor: "pointer" }}>
                      <div style={{ position: "absolute", top: 2, right: alertGeofence ? 2 : "auto", left: alertGeofence ? "auto" : 2, width: 16, height: 16, background: "#fff", borderRadius: "50%", boxShadow: "0 1px 3px rgba(0,0,0,0.2)", transition: "all 0.2s" }} />
                    </div>
                  </div>
                  {/* Speed Alerts */}
                  <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 32, height: 32, background: "linear-gradient(135deg,#ffedd5,#fed7aa)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Gauge size={14} color="#ea580c" />
                      </div>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-primary)" }}>Speed Alerts</div>
                        <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Exceeds 15 mph</div>
                      </div>
                    </div>
                    <div onClick={() => setAlertSpeed(!alertSpeed)} style={{ width: 36, height: 20, background: alertSpeed ? "#22c55e" : "#cbd5e1", borderRadius: 10, position: "relative", cursor: "pointer" }}>
                      <div style={{ position: "absolute", top: 2, right: alertSpeed ? 2 : "auto", left: alertSpeed ? "auto" : 2, width: 16, height: 16, background: "#fff", borderRadius: "50%", boxShadow: "0 1px 3px rgba(0,0,0,0.2)", transition: "all 0.2s" }} />
                    </div>
                  </div>
                  {/* Low Battery */}
                  <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 32, height: 32, background: "linear-gradient(135deg,#fee2e2,#fecaca)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <BatteryLow size={14} color="#dc2626" />
                      </div>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-primary)" }}>Low Battery</div>
                        <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Below 20%</div>
                      </div>
                    </div>
                    <div onClick={() => setAlertBattery(!alertBattery)} style={{ width: 36, height: 20, background: alertBattery ? "#22c55e" : "#cbd5e1", borderRadius: 10, position: "relative", cursor: "pointer" }}>
                      <div style={{ position: "absolute", top: 2, right: alertBattery ? 2 : "auto", left: alertBattery ? "auto" : 2, width: 16, height: 16, background: "#fff", borderRadius: "50%", boxShadow: "0 1px 3px rgba(0,0,0,0.2)", transition: "all 0.2s" }} />
                    </div>
                  </div>
                  {/* After-Hours */}
                  <div style={{ padding: "12px 16px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 32, height: 32, background: "linear-gradient(135deg,#e0e7ff,#c7d2fe)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Moon size={14} color="#4f46e5" />
                      </div>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-primary)" }}>After-Hours</div>
                        <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Movement 10PM-6AM</div>
                      </div>
                    </div>
                    <div onClick={() => setAlertAfterHours(!alertAfterHours)} style={{ width: 36, height: 20, background: alertAfterHours ? "#22c55e" : "#cbd5e1", borderRadius: 10, position: "relative", cursor: "pointer" }}>
                      <div style={{ position: "absolute", top: 2, right: alertAfterHours ? 2 : "auto", left: alertAfterHours ? "auto" : 2, width: 16, height: 16, background: "#fff", borderRadius: "50%", boxShadow: "0 1px 3px rgba(0,0,0,0.2)", transition: "all 0.2s" }} />
                    </div>
                  </div>
                </div>

                {/* Geofence Zone */}
                <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, overflow: "hidden" }}>
                  <div style={{ padding: "14px 16px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 36, height: 36, background: "linear-gradient(135deg,#dcfce7,#bbf7d0)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Target size={16} color="#16a34a" />
                      </div>
                      <span style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)" }}>Geofence Zone</span>
                    </div>
                    <span style={{ fontSize: 11, color: "#16a34a", fontWeight: 500, background: "rgba(34,197,94,0.15)", padding: "4px 10px", borderRadius: 20 }}>Active</span>
                  </div>
                  {/* Mini map preview */}
                  <div style={{ height: 100, background: "linear-gradient(135deg,#1a4a3a 0%,#0f2e25 100%)", position: "relative", overflow: "hidden" }}>
                    <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(74,222,128,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(74,222,128,0.1) 1px, transparent 1px)", backgroundSize: "20px 20px" }} />
                    <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 60, height: 60, border: "2px dashed #4ade80", borderRadius: "50%", opacity: 0.6 }} />
                    <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 8, height: 8, background: "#3b82f6", borderRadius: "50%" }} />
                  </div>
                  {/* Zone Name */}
                  <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--border)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 13, color: "var(--text-muted)" }}>Zone Name</span>
                      <input type="text" value={geoZoneName} onChange={e => setGeoZoneName(e.target.value)} style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", color: "var(--text-primary)", padding: "8px 12px", borderRadius: 8, fontSize: 13, width: 130, textAlign: "right", fontFamily: "var(--font-main)" }} />
                    </div>
                  </div>
                  {/* Radius */}
                  <div style={{ padding: "12px 16px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: 13, color: "var(--text-muted)" }}>Radius</span>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <input type="range" min={100} max={2000} value={geoZoneRadius} onChange={e => setGeoZoneRadius(Number(e.target.value))} style={{ width: 80, accentColor: "var(--success,#22c55e)" }} />
                        <span style={{ fontSize: 13, fontWeight: 600, color: "var(--success,#22c55e)", minWidth: 50 }}>{geoZoneRadius} ft</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* ══ DIAGNOSTICS MODAL ══ */}
          {type === "diagnostics" && (
            <div>
              {/* Status pills */}
              <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 12px", background: "var(--success-bg)", borderRadius: 20, fontSize: 13 }}>
                  <span style={{ width: 8, height: 8, background: "var(--success)", borderRadius: "50%" }} /> Online
                </div>
                <div style={{ padding: "6px 12px", background: "var(--bg-elevated)", borderRadius: 20, fontSize: 13, color: "var(--text-secondary)", display: "flex", alignItems: "center", gap: 4 }}>
                  <CheckCircle size={12} /> 12s ago
                </div>
                <div style={{ padding: "6px 12px", background: "var(--bg-elevated)", borderRadius: 20, fontSize: 13, color: "var(--text-secondary)", display: "flex", alignItems: "center", gap: 4 }}>
                  <Activity size={12} /> 47 days uptime
                </div>
              </div>

              {/* 4-card grid */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 16 }}>
                {[
                  { Icon: Battery, label: "Cart Battery", value: "85%", sub: null, barPct: 85, barColor: "var(--success)" },
                  { Icon: Cpu, label: "Tracker Battery", value: "98%", sub: null, barPct: 98, barColor: "var(--success)" },
                  { Icon: Signal, label: "Signal Bars", value: "4", sub: "LTE", barPct: null, barColor: null },
                  { Icon: Navigation, label: "GPS Accuracy", value: "3m", sub: "8 satellites", barPct: null, barColor: null },
                ].map((d, i) => (
                  <div key={i} className="modal-card" style={{ margin: 0, textAlign: "center" }}>
                    <d.Icon size={24} color="var(--success)" style={{ margin: "0 auto 8px" }} />
                    <div style={{ fontSize: 28, fontWeight: 700, color: "var(--text-primary)" }}>{d.value}</div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{d.label}</div>
                    {d.barPct !== null && (
                      <div style={{ marginTop: 8, height: 4, background: "var(--bg-elevated)", borderRadius: 2 }}>
                        <div style={{ width: `${d.barPct}%`, height: "100%", background: d.barColor!, borderRadius: 2 }} />
                      </div>
                    )}
                    {d.sub && <div style={{ marginTop: 8, fontSize: 11, color: "var(--success)" }}>{d.sub}</div>}
                  </div>
                ))}
              </div>

              {/* Status row */}
              <div style={{ display: "flex", gap: 16, marginBottom: 16 }}>
                <div className="modal-card" style={{ flex: 1, margin: 0, background: "var(--success-bg)", borderColor: "var(--success)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <CheckCircle size={24} color="var(--success)" />
                    <div>
                      <div style={{ fontWeight: 600, color: "var(--success)" }}>All Systems Normal</div>
                      <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>No active faults detected</div>
                    </div>
                  </div>
                </div>
                <div className="modal-card" style={{ flex: 1, margin: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <Info size={24} color="var(--accent)" />
                    <div>
                      <div style={{ fontWeight: 600, color: "var(--text-primary)" }}>Firmware v2.4.1</div>
                      <div style={{ fontSize: 12, color: "var(--text-secondary)" }}>ID: CT-2024-00890</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Device Info */}
              <div className="modal-card" style={{ margin: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-primary)", marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}>
                  <Cpu size={14} color="var(--accent)" /> Device Info
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                  {[
                    { label: "Tracker Model", value: "CartHawk Pro v2", mono: false },
                    { label: "IMEI", value: "356938035643809", mono: true },
                    { label: "Install Date", value: "Nov 1, 2024", mono: false },
                    { label: "Tracker ID", value: "CT-2024-00890", mono: true },
                  ].map(f => (
                    <div key={f.label}>
                      <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 2 }}>{f.label}</div>
                      <div style={{ fontSize: 13, color: "var(--text-primary)", fontWeight: 500, fontFamily: f.mono ? "monospace" : "var(--font-main)" }}>{f.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* ══ HISTORY MODAL ══ */}
          {type === "history" && (
            <div>
              {/* Stats summary */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 16 }}>
                {[
                  { val: 12, label: "Events", color: "var(--text-primary)" },
                  { val: 4, label: "Security", color: "#dc2626" },
                  { val: 3, label: "Geofence", color: "#16a34a" },
                  { val: 2, label: "Alerts", color: "#f59e0b" },
                ].map(s => (
                  <div key={s.label} style={{ background: "var(--bg-elevated)", borderRadius: 10, padding: 12, textAlign: "center" }}>
                    <div style={{ fontSize: 20, fontWeight: 700, color: s.color }}>{s.val}</div>
                    <div style={{ fontSize: 10, color: "var(--text-muted)", textTransform: "uppercase" }}>{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Filter tabs */}
              <div style={{ display: "flex", gap: 6, marginBottom: 16, padding: 4, background: "var(--bg-elevated)", borderRadius: 10 }}>
                {["all", "security", "alerts", "geofence"].map(f => (
                  <button key={f} onClick={() => setHistoryFilter(f)} style={{ flex: 1, background: historyFilter === f ? "var(--bg-card)" : "transparent", color: historyFilter === f ? "var(--text-primary)" : "var(--text-secondary)", border: "none", padding: "8px 12px", borderRadius: 8, fontSize: 12, fontWeight: historyFilter === f ? 600 : 500, cursor: "pointer", boxShadow: historyFilter === f ? "0 1px 3px rgba(0,0,0,0.1)" : "none", fontFamily: "var(--font-main)", textTransform: "capitalize" }}>
                    {f === "all" ? "All" : f.charAt(0).toUpperCase() + f.slice(1)}
                  </button>
                ))}
              </div>

              {/* Timeline */}
              <div style={{ maxHeight: 340, overflowY: "auto", paddingRight: 4 }}>
                {filteredHistory.map(group => (
                  <div key={group.day}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                      <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text-primary)", textTransform: "uppercase", letterSpacing: "0.5px" }}>{group.day}</div>
                      <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
                    </div>
                    <div style={{ position: "relative", paddingLeft: 24, marginBottom: 20 }}>
                      <div style={{ position: "absolute", left: 7, top: 4, bottom: 4, width: 2, background: "linear-gradient(to bottom,var(--border),transparent)", borderRadius: 1 }} />
                      {group.items.map((item, j) => (
                        <div key={j} style={{ position: "relative", marginBottom: j < group.items.length - 1 ? 16 : 0 }}>
                          <div style={{ position: "absolute", left: -20, top: 4, width: 10, height: 10, background: item.dot, borderRadius: "50%", border: "2px solid var(--bg-card)" }} />
                          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 10, padding: "12px 14px", display: "flex", alignItems: "center", gap: 12 }}>
                            <div style={{ width: 36, height: 36, background: item.bg, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                              <item.Icon size={16} color={item.color} />
                            </div>
                            <div style={{ flex: 1, minWidth: 0 }}>
                              <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-primary)" }}>{item.title}</div>
                              <div style={{ fontSize: 11, color: "var(--text-secondary)" }}>{item.sub}</div>
                            </div>
                            <div style={{ fontSize: 11, color: "var(--text-muted)", whiteSpace: "nowrap" }}>{item.time}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ══ CUSTOMER VIEW MODAL ══ */}
          {type === "customer-view" && (
            <>
              {/* Left: Profile */}
              <div className="modal-card" style={{ margin: 0, textAlign: "center", padding: 20 }}>
                <div style={{ width: 72, height: 72, background: "linear-gradient(135deg,#3b82f6,#1d4ed8)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 28, margin: "0 auto 12px" }}>{data.initials}</div>
                <div style={{ fontSize: 16, fontWeight: 600, color: "var(--text-primary)" }}>{data.customerName}</div>
                <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>{data.email}</div>
                <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{data.phone || "(555) 123-4567"}</div>
                <div style={{ display: "inline-block", padding: "4px 10px", background: "var(--success-bg)", color: "var(--success)", borderRadius: 20, fontSize: 11, fontWeight: 600, marginTop: 12 }}>Active</div>
              </div>

              {/* Right: Cart & Activity */}
              <div>
                <div className="modal-card" style={{ margin: "0 0 12px 0" }}>
                  <div className="modal-card-header" style={{ display: "flex", alignItems: "center", gap: 6 }}><CheckCircle size={14} /> Cart</div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, fontSize: 13 }}>
                    <div><span style={{ color: "var(--text-muted)" }}>Model: </span>{data.cart || "Club Car Tempo 2024"}</div>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}><span style={{ width: 6, height: 6, background: "var(--success)", borderRadius: "50%", display: "inline-block" }} /> Online</div>
                    <div><span style={{ color: "var(--text-muted)" }}>S/N: </span><span style={{ fontFamily: "monospace" }}>CC24-78432</span></div>
                    <div><span style={{ color: "var(--text-muted)" }}>Battery: </span>{data.battery || "73%"}</div>
                    <div style={{ gridColumn: "span 2" }}><span style={{ color: "var(--text-muted)" }}>VIN: </span><span style={{ fontFamily: "monospace" }}>1CC234567</span></div>
                  </div>
                </div>

                <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
                  <div className="modal-card" style={{ flex: 1, margin: 0, background: "var(--danger-bg)", borderColor: "var(--danger)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <AlertTriangle size={24} color="var(--danger)" />
                      <div>
                        <div style={{ fontWeight: 600, color: "var(--danger)", fontSize: 13 }}>E-23: Motor Temp</div>
                        <div style={{ fontSize: 11, color: "var(--text-muted)" }}>2 hours ago</div>
                      </div>
                    </div>
                  </div>
                  <div className="modal-card" style={{ flex: 1, margin: 0, background: "var(--warning-bg)", borderColor: "var(--warning)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <MapPinOff size={24} color="var(--warning)" />
                      <div>
                        <div style={{ fontWeight: 600, fontSize: 13, color: "var(--text-primary)" }}>Location Off</div>
                        <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Not shared</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Activity History */}
                <div className="modal-card" style={{ margin: 0 }}>
                  <div className="modal-card-header" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 6 }}><Activity size={14} /> Activity History</div>
                    <span style={{ fontSize: 11, color: "var(--text-muted)" }}>Last 7 days</span>
                  </div>
                  <div style={{ maxHeight: 180, overflowY: "auto" }}>
                    {[
                      { bg: "rgba(239,68,68,0.15)", Icon: Lock, color: "#dc2626", label: "Cart Immobilized", sub: "Locked remotely by dealer", time: "Today 9:15 AM", tag: "SECURITY", tagBg: "rgba(239,68,68,0.15)", tagColor: "#dc2626" },
                      { bg: "rgba(34,197,94,0.15)", Icon: Unlock, color: "#16a34a", label: "Cart Unlocked", sub: "Unlocked by customer", time: "Today 11:32 AM", tag: "SECURITY", tagBg: "rgba(34,197,94,0.15)", tagColor: "#16a34a" },
                      { bg: "rgba(245,158,11,0.15)", Icon: AlertTriangle, color: "#d97706", label: "Fault Detected", sub: "E-23: Motor Temp warning", time: "Today 2:45 PM", tag: "FAULT", tagBg: "rgba(245,158,11,0.15)", tagColor: "#b45309" },
                      { bg: "rgba(37,99,235,0.15)", Icon: UserCheck, color: "#2563eb", label: "Transferred to Customer", sub: "Ownership assigned by Dave M.", time: "Dec 20, 3:15 PM", tag: "INSTALL", tagBg: "rgba(37,99,235,0.15)", tagColor: "#2563eb" },
                    ].map((e, i, arr) => (
                      <div key={i} style={{ padding: "10px 0", borderBottom: i < arr.length - 1 ? "1px solid var(--border)" : "none", display: "flex", alignItems: "flex-start", gap: 10 }}>
                        <div style={{ width: 28, height: 28, background: e.bg, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                          <e.Icon size={12} color={e.color} />
                        </div>
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ fontSize: 12, fontWeight: 600, color: e.color }}>{e.label}</div>
                          <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{e.sub}</div>
                        </div>
                        <div style={{ fontSize: 10, color: "var(--text-muted)", textAlign: "right" }}>
                          <div>{e.time}</div>
                          <span style={{ fontSize: 8, background: e.tagBg, color: e.tagColor, padding: "2px 4px", borderRadius: 3, fontWeight: 600 }}>{e.tag}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* ══ CONTACT MODAL ══ */}
          {type === "contact" && (
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16, paddingBottom: 16, borderBottom: "1px solid var(--border)" }}>
                <div className="modal-customer-avatar" style={{ width: 44, height: 44, fontSize: 16 }}>{data.initials}</div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: "var(--text-primary)" }}>{data.customerName}</div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{data.email}</div>
                  {data.phone && <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{data.phone}</div>}
                </div>
              </div>
              <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
                <button className="modal-card" style={{ flex: 1, margin: 0, padding: 16, textAlign: "center", cursor: "pointer", border: "none" }} onClick={() => showToast("Opening email to " + data.customerName + "...")}>
                  <Mail size={24} color="var(--success)" style={{ display: "block", margin: "0 auto 6px" }} />
                  <div style={{ fontSize: 13, fontWeight: 600 }}>Email</div>
                </button>
                <button className="modal-card" style={{ flex: 1, margin: 0, padding: 16, textAlign: "center", cursor: "pointer", border: "none" }} onClick={() => showToast("Calling " + data.customerName + "...")}>
                  <Phone size={24} color="var(--accent)" style={{ display: "block", margin: "0 auto 6px" }} />
                  <div style={{ fontSize: 13, fontWeight: 600 }}>Call</div>
                </button>
                <button className="modal-card" style={{ flex: 1, margin: 0, padding: 16, textAlign: "center", cursor: "pointer", border: "none" }} onClick={() => showToast("SMS sent to " + data.customerName + "...")}>
                  <MessageSquare size={24} color="var(--purple)" style={{ display: "block", margin: "0 auto 6px" }} />
                  <div style={{ fontSize: 13, fontWeight: 600 }}>SMS</div>
                </button>
              </div>
              <div className="modal-card" style={{ margin: 0 }}>
                <div className="modal-card-header"><Zap size={14} /> Quick Send</div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                  <button className="btn btn-secondary" style={{ padding: "6px 12px", fontSize: 12 }} onClick={() => showToast("Service reminder sent!")}><Wrench size={12} /> Service</button>
                  <button className="btn btn-secondary" style={{ padding: "6px 12px", fontSize: 12 }} onClick={() => showToast("Battery alert sent!")}><BatteryLow size={12} /> Battery</button>
                  <button className="btn btn-secondary" style={{ padding: "6px 12px", fontSize: 12 }} onClick={() => showToast("Promo sent!")}><Gift size={12} /> Promo</button>
                </div>
              </div>
            </div>
          )}

          {/* ══ SCHEDULE SERVICE MODAL ══ */}
          {type === "schedule" && (
            <>
              <div>
                <div className="modal-card" style={{ margin: "0 0 12px 0", textAlign: "center", padding: 16 }}>
                  <div className="modal-customer-avatar" style={{ margin: "0 auto 10px", width: 56, height: 56, fontSize: 20 }}>{data.initials || (data.customerName || "JD").split(" ").map((n: string) => n[0]).join("").slice(0, 2)}</div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: "var(--text-primary)" }}>{data.customerName}</div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{data.cart || "Club Car Tempo 2024"}</div>
                </div>
                <div className="modal-card" style={{ margin: 0, background: "var(--danger-bg)", borderColor: "var(--danger)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <AlertTriangle size={24} color="var(--danger)" />
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: "var(--danger)" }}>E-23</div>
                      <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Motor Temp</div>
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <div className="modal-card" style={{ margin: 0 }}>
                  <div className="modal-card-header"><Calendar size={14} /> Available Slots</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {[
                      { day: "Tomorrow", date: "Dec 24", times: ["9 AM", "2 PM"] },
                      { day: "Thursday", date: "Dec 26", times: ["10 AM", "1 PM", "3 PM"] },
                      { day: "Friday", date: "Dec 27", times: ["9 AM", "11 AM"] },
                    ].map((slot, i) => (
                      <div key={i} onClick={() => setSelectedSlot(i)} style={{ display: "flex", alignItems: "center", gap: 12, padding: 10, background: "var(--bg-elevated)", borderRadius: "var(--radius-md)", cursor: "pointer", border: selectedSlot === i ? "2px solid var(--success)" : "2px solid transparent" }}>
                        <div style={{ minWidth: 80 }}>
                          <div style={{ fontWeight: 600, fontSize: 13, color: "var(--text-primary)" }}>{slot.day}</div>
                          <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{slot.date}</div>
                        </div>
                        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                          {slot.times.map(t => (
                            <span key={t} style={{ padding: "4px 10px", background: "var(--bg-card)", borderRadius: "var(--radius-sm)", fontSize: 12, color: "var(--text-primary)" }}>{t}</span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

        </div>

        {/* Footer */}
        <div className="dealer-modal-footer" style={type === "schedule" ? { justifyContent: "space-between" } : undefined}>
          {type === "tracking" && (
            <button className="btn btn-secondary" onClick={onClose}>Close</button>
          )}
          {type === "diagnostics" && (
            <>
              <button className="btn btn-secondary" onClick={() => showToast("Diagnostic test running...")} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <Activity size={14} /> Run Test
              </button>
              <button className="btn btn-primary" onClick={onClose}>Done</button>
            </>
          )}
          {type === "history" && (
            <>
              <button className="btn btn-secondary" onClick={() => showToast("History exported as CSV")} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <Download size={14} /> Export CSV
              </button>
              <button className="btn btn-primary" onClick={onClose}>Close</button>
            </>
          )}
          {type === "customer-view" && (
            <>
              <button className="btn btn-secondary" onClick={() => showToast("Opening contact for " + data.customerName + "...")} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <MessageCircle size={14} /> Contact
              </button>
              <button className="btn btn-primary" onClick={onClose}>Close</button>
            </>
          )}
          {type === "contact" && (
            <button className="btn btn-secondary" onClick={onClose}>Done</button>
          )}
          {type === "schedule" && (
            <>
              <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
              <button className="btn btn-primary" onClick={() => showToast("Service scheduled for " + data.customerName)} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <CheckCircle size={14} /> Confirm
              </button>
            </>
          )}
          {type === "settings" && (
            <>
              <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
              <button className="btn btn-primary" onClick={() => showToast("Settings saved successfully")} style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <Save size={14} /> Save Changes
              </button>
            </>
          )}
        </div>

        {/* Toast */}
        {toast && (
          <div style={{ position: "fixed", top: 24, right: 24, background: "var(--success)", color: "#fff", padding: "14px 24px", borderRadius: 12, boxShadow: "0 8px 24px rgba(34,197,94,0.35)", display: "flex", alignItems: "center", gap: 10, fontSize: 14, fontWeight: 600, zIndex: 9999 }}>
            <CheckCircle size={18} color="#fff" />
            {toast}
          </div>
        )}
      </div>
    </div>

    {/* Trip History Modal — rendered outside the modal box so it overlays everything */}
    {showTripHistory && (
      <TripHistoryModal
        cartName={data.cartName ?? "Rental Cart"}
        onClose={() => setShowTripHistory(false)}
        onBackToTracking={() => setShowTripHistory(false)}
      />
    )}
  </>
  );
}
