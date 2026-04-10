"use client";
import { useState, useCallback, useRef } from "react";
import dynamic from "next/dynamic";
import CartPanelModals from "./CartPanelModals";
import { useDealer } from "@/context/DealerContext";
import { DealerModalType, DealerModalData } from "../DealerModal";
import {
  Map, List, Settings2, SlidersHorizontal, ChevronRight,
  Car, Lock, LockOpen, Volume2, Activity, History, Navigation,
  Radar, Settings, X, ArrowRight, Battery, MapPin, AlertTriangle,
  Phone, Shield, Clock, LayoutGrid,
} from "lucide-react";

export interface CartPin {
  id: string;
  name: string;
  vin: string;
  serial: string;
  type: "Rental" | "Demo" | "Shop" | "Inventory";
  battery: number | null;
  status: "online" | "warning" | "offline";
  location: string;
  lat: number;
  lng: number;
  renter?: string;
  lastSeen: string;
}

interface Props {
  openModal?: (type: DealerModalType, data?: DealerModalData) => void;
}

const FleetMap = dynamic(() => import("./FleetMap"), {
  ssr: false,
  loading: () => (
    <div style={{ width: "100%", height: "100%", background: "#f1f5f9", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ textAlign: "center", color: "#64748b" }}>
        <MapPin size={32} style={{ marginBottom: 8 }} />
        <div style={{ fontSize: 13 }}>Loading map…</div>
      </div>
    </div>
  ),
});

const CARTS: CartPin[] = [
  { id: "cart-1",  name: "Club Car Tempo 2024",  vin: "1G1YY22G965107892", serial: "SN: CC-2024-07892",  type: "Rental",    battery: 73,   status: "online",  location: "Hyde Park, Tampa",   lat: 27.9253, lng: -82.4906, renter: "Marcus Thompson", lastSeen: "2 min ago" },
  { id: "cart-2",  name: "E-Z-GO RXV 2023",      vin: "1G1YY22G965108234", serial: "SN: EZ-2023-08234",  type: "Demo",      battery: 92,   status: "online",  location: "Bayshore Blvd",      lat: 27.9206, lng: -82.4836, renter: "Sarah Mitchell",  lastSeen: "Just now" },
  { id: "cart-3",  name: "Yamaha Drive2 2024",    vin: "1G1YY22G965111567", serial: "SN: YM-2024-11567",  type: "Rental",    battery: 18,   status: "warning", location: "South Tampa",          lat: 27.9156, lng: -82.5097, renter: "James Wilson",    lastSeen: "5 min ago" },
  { id: "cart-4",  name: "Club Car Onward 2023",  vin: "1G1YY22G965123123", serial: "SN: CC-2023-23123",  type: "Inventory", battery: null, status: "offline", location: "New Tampa",            lat: 28.0672, lng: -82.3589, lastSeen: "2 days ago" },
  { id: "cart-5",  name: "Club Car Tempo 2024",   vin: "1G1YY22G965114456", serial: "SN: CC-2024-14456",  type: "Rental",    battery: 85,   status: "online",  location: "Culbreath Isles",      lat: 27.9103, lng: -82.5297, renter: "Dave Kim",        lastSeen: "1 min ago" },
  { id: "cart-6",  name: "Yamaha Drive2 2023",    vin: "1G1YY22G965117345", serial: "SN: YM-2023-17345",  type: "Shop",      battery: 67,   status: "online",  location: "Downtown Tampa",       lat: 27.9506, lng: -82.4572, lastSeen: "3 min ago" },
  { id: "cart-17", name: "E-Z-GO RXV 2024",       vin: "1G1YY22G965122890", serial: "SN: EZ-2024-22890",  type: "Shop",      battery: null, status: "offline", location: "Ballast Point",        lat: 27.8856, lng: -82.4928, lastSeen: "1 day ago" },
  { id: "cart-8",  name: "Club Car Onward 2024",  vin: "1G1YY22G965108991", serial: "SN: CC-2024-08991",  type: "Rental",    battery: 78,   status: "online",  location: "Palma Ceia",           lat: 27.9180, lng: -82.4980, renter: "Tom Reed",        lastSeen: "4 min ago" },
  { id: "cart-9",  name: "E-Z-GO TXT 2023",       vin: "1G1YY22G965109223", serial: "SN: EZ-2023-09223",  type: "Demo",      battery: 54,   status: "online",  location: "Hyde Park",            lat: 27.9310, lng: -82.4860, lastSeen: "6 min ago" },
  { id: "cart-10", name: "Yamaha Drive2 2022",     vin: "1G1YY22G965110445", serial: "SN: YM-2022-10445",  type: "Rental",    battery: 88,   status: "online",  location: "Beach Park",           lat: 27.9080, lng: -82.5350, renter: "Lisa Brown",      lastSeen: "Just now" },
  { id: "cart-11", name: "Club Car Tempo 2023",    vin: "1G1YY22G965111678", serial: "SN: CC-2023-11678",  type: "Rental",    battery: 65,   status: "online",  location: "Bayshore Blvd",        lat: 27.9230, lng: -82.4890, renter: "Amy Scott",       lastSeen: "8 min ago" },
  { id: "cart-12", name: "E-Z-GO RXV 2022",        vin: "1G1YY22G965112234", serial: "SN: EZ-2022-12234",  type: "Rental",    battery: 81,   status: "online",  location: "South Tampa",          lat: 27.9140, lng: -82.5050, renter: "Bob Turner",      lastSeen: "3 min ago" },
  { id: "cart-13", name: "Club Car Onward 2022",   vin: "1G1YY22G965113345", serial: "SN: CC-2022-13345",  type: "Shop",      battery: 76,   status: "online",  location: "Ballast Point",        lat: 27.8890, lng: -82.4960, lastSeen: "7 min ago" },
  { id: "cart-14", name: "Yamaha Drive2 2024",     vin: "1G1YY22G965114556", serial: "SN: YM-2024-14556",  type: "Rental",    battery: 83,   status: "online",  location: "Hyde Park",            lat: 27.9270, lng: -82.4940, renter: "Kim Park",        lastSeen: "1 min ago" },
];

const LOCATIONS = [
  { name: "Hyde Park / Bayshore", zip: "33606", count: 52, lat: 27.9280, lng: -82.4880, zoom: 14 },
  { name: "Culbreath / Beach Park", zip: "33629", count: 41, lat: 27.9090, lng: -82.5330, zoom: 14 },
  { name: "South Tampa / Palma Ceia", zip: "33609", count: 38, lat: 27.9160, lng: -82.5060, zoom: 14 },
  { name: "Downtown Tampa", zip: "33602", count: 29, lat: 27.9506, lng: -82.4572, zoom: 14 },
  { name: "Ballast Point", zip: "33611", count: 27, lat: 27.8870, lng: -82.4940, zoom: 14 },
  { name: "New Tampa", zip: "33647", count: 24, lat: 28.0672, lng: -82.3589, zoom: 13 },
  { name: "Town 'n' Country", zip: "33615", count: 20, lat: 27.9900, lng: -82.5670, zoom: 13 },
  { name: "Other Areas", zip: "Various",  count: 16, lat: 27.9253, lng: -82.4906, zoom: 12 },
];

const TYPE_COLOR: Record<string, { bg: string; color: string }> = {
  Rental:    { bg: "#8b5cf6", color: "#fff" },
  Demo:      { bg: "#f59e0b", color: "#000" },
  Shop:      { bg: "#64748b", color: "#fff" },
  Inventory: { bg: "#e2e8f0", color: "#64748b" },
};

function BatteryBar({ pct, color }: { pct: number; color: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
      <div style={{ width: 50, height: 6, background: "#e2e8f0", borderRadius: 3, overflow: "hidden" }}>
        <div style={{ width: `${pct}%`, height: "100%", background: color, borderRadius: 3 }} />
      </div>
      <span style={{ fontSize: 12, color: pct < 20 ? "#d97706" : "#374151", fontWeight: 500 }}>{pct}%</span>
    </div>
  );
}

function StatusBadge({ status }: { status: CartPin["status"] }) {
  const m = {
    online:  { bg: "#f0fdf4", color: "#16a34a", dot: "#16a34a", label: "Online" },
    warning: { bg: "#fef3c7", color: "#d97706", dot: "#d97706", label: "Low Batt" },
    offline: { bg: "#fef2f2", color: "#dc2626", dot: "#dc2626", label: "Offline" },
  }[status];
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 5, background: m.bg, color: m.color, padding: "4px 10px", borderRadius: 12, fontSize: 11, fontWeight: 500 }}>
      <span style={{ width: 6, height: 6, background: m.dot, borderRadius: "50%" }} />{m.label}
    </span>
  );
}

export default function FleetSection({ openModal }: Props) {
  const { setSection } = useDealer();
  const [view, setView] = useState<"map" | "list">("map");
  const [activeFilter, setActiveFilter] = useState("all");
  const [showCustomizer, setShowCustomizer] = useState(false);
  const [showPopupFields, setShowPopupFields] = useState(false);
  const [selectedCart, setSelectedCart] = useState<CartPin | null>(null);
  const [panelOpen, setPanelOpen] = useState(false);
  type LockState = "mobile" | "immobilizing" | "immobilized" | "unlocking";
  const [lockState, setLockState] = useState<LockState>("mobile");
  const [sirenActive, setSirenActive] = useState(false);
  const [showLockModal, setShowLockModal] = useState(false);
  const [showSirenModal, setShowSirenModal] = useState(false);
  const [actionToast, setActionToast] = useState<{ msg: string; kind: "info" | "warning" | "success" } | null>(null);
  const sirenTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [drawerModal, setDrawerModal] = useState<"settings" | "diagnostics" | "history" | null>(null);
  const [stats, setStats] = useState({ online: true, offline: true, inmotion: true, lowbattery: false, faults: false, rented: false, outofzone: false });
  const [flyTarget, setFlyTarget] = useState<{ lat: number; lng: number; zoom: number } | null>(null);
  const [locationToast, setLocationToast] = useState<string | null>(null);

  const DEFAULT_POPUP_FIELDS = { customer: true, location: true, battery: true, lastSeen: true, activeModes: false, speed: false, type: false, serial: false };
  type PopupFields = typeof DEFAULT_POPUP_FIELDS;
  const [popupFields, setPopupFields] = useState<PopupFields>({ ...DEFAULT_POPUP_FIELDS });
  const togglePopupField = (key: keyof PopupFields) => setPopupFields(prev => ({ ...prev, [key]: !prev[key] }));
  const resetPopupFields = () => setPopupFields({ ...DEFAULT_POPUP_FIELDS });

  const fireActionToast = (msg: string, kind: "info" | "warning" | "success") => {
    setActionToast({ msg, kind });
    setTimeout(() => setActionToast(null), 3500);
  };

  const openCart = useCallback((id: string) => {
    const c = CARTS.find(x => x.id === id);
    if (c) {
      setSelectedCart(c);
      setPanelOpen(true);
      setLockState("mobile");
      setSirenActive(false);
      if (sirenTimerRef.current) clearTimeout(sirenTimerRef.current);
    }
  }, []);

  const handleLockClick = () => {
    if (lockState === "mobile") {
      setShowLockModal(true);
    } else if (lockState === "immobilized") {
      setLockState("unlocking");
      fireActionToast("Releasing immobilizer...", "info");
      setTimeout(() => {
        setLockState("mobile");
        fireActionToast("Cart unlocked — Normal operation restored", "success");
      }, 2000);
    }
  };

  const confirmLock = () => {
    setShowLockModal(false);
    setLockState("immobilizing");
    fireActionToast("Sending immobilize command...", "info");
    setTimeout(() => {
      setLockState("immobilized");
      fireActionToast("Cart immobilized — Confirmed", "warning");
    }, 3000);
  };

  const handleSirenClick = () => {
    if (sirenActive) {
      if (sirenTimerRef.current) clearTimeout(sirenTimerRef.current);
      setSirenActive(false);
      fireActionToast("Siren stopped", "info");
    } else {
      setShowSirenModal(true);
    }
  };

  const openDrawerModal = (type: "settings" | "diagnostics" | "history") => {
    setPanelOpen(false);
    setTimeout(() => setDrawerModal(type), 220);
  };

  const confirmSiren = () => {
    setShowSirenModal(false);
    setSirenActive(true);
    fireActionToast("Siren activated — 30 seconds", "warning");
    sirenTimerRef.current = setTimeout(() => {
      setSirenActive(false);
      fireActionToast("Siren stopped automatically", "info");
    }, 30000);
  };

  const closePanel = () => { setPanelOpen(false); };

  const showToast = (msg: string) => {
    setLocationToast(msg);
    setTimeout(() => setLocationToast(null), 3000);
  };

  const handleLocationClick = (loc: typeof LOCATIONS[number]) => {
    setView("map");
    setFlyTarget({ lat: loc.lat, lng: loc.lng, zoom: loc.zoom });
    showToast(`Showing carts in ${loc.zip} area`);
  };

  const handleListRowClick = (id: string) => {
    const cart = CARTS.find(c => c.id === id);
    setView("map");
    if (cart) setFlyTarget({ lat: cart.lat, lng: cart.lng, zoom: 16 });
    setTimeout(() => openCart(id), 80);
  };

  const filteredCarts = CARTS.filter(c => {
    if (activeFilter === "all") return true;
    if (activeFilter === "online") return c.status === "online";
    if (activeFilter === "lowbattery") return c.status === "warning";
    return true;
  });

  const typeBadge = (type: string) => {
    const t = TYPE_COLOR[type] || { bg: "#e2e8f0", color: "#64748b" };
    return <span style={{ background: t.bg, color: t.color, padding: "4px 10px", borderRadius: 12, fontSize: 11, fontWeight: 500 }}>{type}</span>;
  };

  const typeColor = (type: string) => {
    const m: Record<string, string> = { Rental: "#3b82f6", Demo: "#f59e0b", Shop: "#64748b", Inventory: "#10b981" };
    return m[type] || "#64748b";
  };

  return (
    <div id="dealer-fleet-map">
      {/* Page Header */}
      <div className="page-header">
        <div>
          <h1 className="page-title">Fleet</h1>
          <p className="page-subtitle">Manage and track your rentals, demos, and shop carts</p>
        </div>
        <div className="header-actions" style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ display: "flex", background: "#e2e8f0", borderRadius: 8, padding: 4 }}>
            {(["map", "list"] as const).map(v => (
              <button key={v} onClick={() => setView(v)} style={{ padding: "8px 16px", border: "none", borderRadius: 6, fontSize: 13, fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, background: view === v ? "#fff" : "transparent", color: view === v ? "#0f172a" : "#64748b", boxShadow: view === v ? "0 1px 3px rgba(0,0,0,0.1)" : "none" }}>
                {v === "map" ? <Map size={14} /> : <List size={14} />} {v === "map" ? "Map" : "List"}
              </button>
            ))}
          </div>
          <button className="btn btn-secondary" onClick={() => setSection("settings")}>
            <Settings2 size={14} /> Fleet Settings
          </button>
        </div>
      </div>

      {/* Main grid */}
      <div style={{ display: "grid", gridTemplateColumns: "300px 1fr", gap: 20, height: "calc(100vh - 180px)" }}>

        {/* ── Left Sidebar ── */}
        <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 12, overflow: "hidden", display: "flex", flexDirection: "column" }}>
          {/* Fleet Overview */}
          <div style={{ padding: 16, borderBottom: "1px solid #e2e8f0" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px" }}>Fleet Overview</div>
              <button onClick={() => setShowCustomizer(v => !v)} style={{ background: "none", border: "none", color: "#64748b", cursor: "pointer", padding: 4, borderRadius: 4, display: "flex" }}
                onMouseOver={e => (e.currentTarget.style.background = "#f1f5f9")} onMouseOut={e => (e.currentTarget.style.background = "none")}>
                <SlidersHorizontal size={14} />
              </button>
            </div>

            {showCustomizer && (
              <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 10, padding: 12, marginBottom: 12, boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: "#0f172a", marginBottom: 10 }}>Show Stats</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  {[{ key: "online", color: "#16a34a", label: "Online" }, { key: "offline", color: "#dc2626", label: "Offline" }, { key: "inmotion", color: "#3b82f6", label: "In Motion" }, { key: "lowbattery", color: "#f59e0b", label: "Low Battery" }, { key: "faults", color: "#ef4444", label: "Active Faults" }, { key: "rented", color: "#8b5cf6", label: "Currently Rented" }, { key: "outofzone", color: "#ec4899", label: "Out of Zone" }].map(s => (
                    <label key={s.key} style={{ display: "flex", alignItems: "center", gap: 8, cursor: "pointer", fontSize: 12, color: "#475569" }}>
                      <input type="checkbox" checked={stats[s.key as keyof typeof stats]} onChange={e => setStats(p => ({ ...p, [s.key]: e.target.checked }))} style={{ width: 16, height: 16, accentColor: "#3b82f6" }} />
                      <span style={{ width: 8, height: 8, background: s.color, borderRadius: "50%", display: "inline-block" }} /> {s.label}
                    </label>
                  ))}
                </div>
                <div style={{ borderTop: "1px solid #e2e8f0", marginTop: 10, paddingTop: 10 }}>
                  <button onClick={() => setStats({ online: true, offline: true, inmotion: true, lowbattery: false, faults: false, rented: false, outofzone: false })} style={{ width: "100%", padding: 6, background: "#f1f5f9", border: "none", borderRadius: 6, color: "#64748b", fontSize: 11, fontWeight: 500, cursor: "pointer" }}>Reset to Default</button>
                </div>
              </div>
            )}

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              {[
                { key: "online",     show: stats.online,     bg: "#f0fdf4", color: "#16a34a", val: 231,  label: "Online" },
                { key: "offline",    show: stats.offline,    bg: "#fef2f2", color: "#dc2626", val: 16,   label: "Offline" },
                { key: "inmotion",   show: stats.inmotion,   bg: "#eff6ff", color: "#3b82f6", val: 18,   label: "In Motion" },
                { key: "lowbattery", show: stats.lowbattery, bg: "#fffbeb", color: "#f59e0b", val: 5,    label: "Low Battery" },
                { key: "faults",     show: stats.faults,     bg: "#fef2f2", color: "#ef4444", val: 3,    label: "Active Faults" },
                { key: "rented",     show: stats.rented,     bg: "#f5f3ff", color: "#8b5cf6", val: 24,   label: "Currently Rented" },
                { key: "outofzone",  show: stats.outofzone,  bg: "#fdf2f8", color: "#ec4899", val: 2,    label: "Out of Zone" },
              ].filter(s => s.show).map(s => (
                <div key={s.key} onClick={() => setActiveFilter(s.key)} style={{ background: s.bg, borderRadius: 8, padding: 12, textAlign: "center", cursor: "pointer", transition: "transform 0.15s" }}
                  onMouseOver={e => (e.currentTarget.style.transform = "scale(1.02)")} onMouseOut={e => (e.currentTarget.style.transform = "scale(1)")}>
                  <div style={{ fontSize: 24, fontWeight: 700, color: s.color }}>{s.val}</div>
                  <div style={{ fontSize: 11, color: "#64748b" }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Filter chips */}
          <div style={{ padding: "12px 16px", borderBottom: "1px solid #e2e8f0" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
              {[{ key: "all", label: "All (247)" }, { key: "online", label: "Online" }, { key: "faults", label: "Faults" }, { key: "lowbattery", label: "Low Battery" }].map(f => (
                <button key={f.key} onClick={() => setActiveFilter(f.key)} style={{ padding: "6px 12px", borderRadius: 20, border: activeFilter === f.key ? "1px solid #3b82f6" : "1px solid #e2e8f0", background: activeFilter === f.key ? "#eff6ff" : "#fff", color: activeFilter === f.key ? "#3b82f6" : "#64748b", fontSize: 12, fontWeight: 500, cursor: "pointer" }}>
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* Locations */}
          <div style={{ flex: 1, overflowY: "auto", padding: 16 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 12 }}>Carts by Location</div>
            {LOCATIONS.map((loc, i) => (
              <div key={i} onClick={() => handleLocationClick(loc)} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: 12, background: "#f8fafc", borderRadius: 8, marginBottom: 8, cursor: "pointer", border: "1px solid transparent", transition: "all 0.15s" }}
                onMouseOver={e => { (e.currentTarget as HTMLElement).style.borderColor = "#3b82f6"; (e.currentTarget as HTMLElement).style.background = "#eff6ff"; }}
                onMouseOut={e => { (e.currentTarget as HTMLElement).style.borderColor = "transparent"; (e.currentTarget as HTMLElement).style.background = "#f8fafc"; }}>
                <div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "#0f172a" }}>{loc.name}</div>
                  <div style={{ fontSize: 12, color: "#64748b" }}>{loc.zip}</div>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ background: "#10b981", color: "#fff", padding: "4px 10px", borderRadius: 12, fontSize: 13, fontWeight: 600 }}>{loc.count}</span>
                  <ChevronRight size={14} color="#94a3b8" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ── Map ── */}
        {view === "map" ? (
          <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 12, overflow: "hidden", position: "relative" }}>
            <FleetMap carts={filteredCarts} onDetailsClick={openCart} flyTarget={flyTarget} popupFields={popupFields} />

            {/* Location toast */}
            {locationToast && (
              <div style={{ position: "absolute", top: 16, left: "50%", transform: "translateX(-50%)", zIndex: 2000, background: "#22c55e", color: "#fff", padding: "10px 22px", borderRadius: 24, fontSize: 14, fontWeight: 700, boxShadow: "0 4px 18px rgba(34,197,94,0.4)", whiteSpace: "nowrap", pointerEvents: "none", animation: "fadeInDown 0.25s ease" }}>
                {locationToast}
              </div>
            )}

            {/* Popup customizer */}
            <div style={{ position: "absolute", top: 12, right: 12, zIndex: 1000 }}>
              <button onClick={() => setShowPopupFields(v => !v)}
                style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 8, padding: "8px 12px", display: "flex", alignItems: "center", gap: 6, cursor: "pointer", boxShadow: "0 2px 8px rgba(0,0,0,0.1)", fontSize: 12, color: "#475569", fontWeight: 500 }}
                onMouseOver={e => (e.currentTarget.style.background = "#f8fafc")}
                onMouseOut={e => (e.currentTarget.style.background = "#fff")}>
                <LayoutGrid size={14} />
                Popup Info
              </button>
              {showPopupFields && (
                <div style={{ position: "absolute", top: 44, right: 0, background: "#fff", border: "1px solid #e2e8f0", borderRadius: 12, padding: 16, width: 280, boxShadow: "0 8px 24px rgba(0,0,0,0.15)" }}>
                  {/* Header */}
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "#0f172a" }}>Customize Popup</div>
                    <button onClick={() => setShowPopupFields(false)} style={{ background: "none", border: "none", color: "#94a3b8", cursor: "pointer", padding: 2, fontSize: 18, lineHeight: 1 }}>&times;</button>
                  </div>

                  {/* Live Preview */}
                  <div style={{ background: "#f8fafc", borderRadius: 10, padding: 12, marginBottom: 14, border: "1px solid #e2e8f0" }}>
                    <div style={{ fontSize: 10, fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", marginBottom: 8 }}>Live Preview</div>
                    <div style={{ background: "#fff", borderRadius: 8, padding: 10, border: "1px solid #e2e8f0", fontSize: 12 }}>
                      {/* Preview header */}
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 8, paddingBottom: 6, borderBottom: "1px solid #f1f5f9" }}>
                        <span style={{ fontWeight: 600, color: "#0f172a", fontSize: 12 }}>Club Car Tempo 2024</span>
                        <span style={{ background: "#f0fdf4", color: "#16a34a", padding: "2px 6px", borderRadius: 8, fontSize: 9, fontWeight: 600, display: "flex", alignItems: "center", gap: 3 }}>
                          <span style={{ width: 5, height: 5, background: "#16a34a", borderRadius: "50%", display: "inline-block" }} /> Online
                        </span>
                      </div>
                      {/* Preview rows */}
                      {(() => {
                        const rows: React.ReactNode[] = [];
                        if (popupFields.customer) rows.push(<div key="c" style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: "#64748b" }}>Customer</span><span style={{ color: "#0f172a" }}>John Davidson</span></div>);
                        if (popupFields.type) rows.push(<div key="t" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><span style={{ color: "#64748b" }}>Type</span><span style={{ background: "#8b5cf6", color: "#fff", padding: "1px 6px", borderRadius: 6, fontSize: 9 }}>Rental</span></div>);
                        if (popupFields.serial) rows.push(<div key="s" style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: "#64748b" }}>Serial</span><span style={{ color: "#0f172a", fontFamily: "monospace", fontSize: 10 }}>CC-2024-07892</span></div>);
                        if (popupFields.location) rows.push(<div key="l" style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: "#64748b" }}>Location</span><span style={{ color: "#0f172a" }}>Hyde Park, Tampa</span></div>);
                        if (popupFields.speed) rows.push(<div key="sp" style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: "#64748b" }}>Speed</span><span style={{ color: "#0f172a" }}>12 mph</span></div>);
                        if (popupFields.activeModes) rows.push(<div key="am" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><span style={{ color: "#64748b" }}>Modes</span><div style={{ display: "flex", gap: 4 }}><span style={{ background: "#fef3c7", color: "#d97706", padding: "1px 6px", borderRadius: 6, fontSize: 9, fontWeight: 600 }}>LOCKED</span></div></div>);
                        if (popupFields.battery) rows.push(<div key="b" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><span style={{ color: "#64748b" }}>Battery</span><div style={{ display: "flex", alignItems: "center", gap: 6 }}><div style={{ width: 40, height: 6, background: "#e2e8f0", borderRadius: 3 }}><div style={{ width: "78%", height: "100%", background: "#10b981", borderRadius: 3 }} /></div><span style={{ color: "#0f172a" }}>78%</span></div></div>);
                        if (popupFields.lastSeen) rows.push(<div key="ls" style={{ display: "flex", justifyContent: "space-between" }}><span style={{ color: "#64748b" }}>Last Seen</span><span style={{ color: "#64748b" }}>2 min ago</span></div>);
                        return rows.length > 0
                          ? <div style={{ display: "flex", flexDirection: "column", gap: 6, fontSize: 11 }}>{rows}</div>
                          : <div style={{ color: "#94a3b8", textAlign: "center", padding: 8, fontStyle: "italic" }}>No fields selected</div>;
                      })()}
                    </div>
                  </div>

                  {/* Field checkboxes */}
                  <div style={{ fontSize: 11, color: "#64748b", marginBottom: 10 }}>Select fields to display:</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8, maxHeight: 200, overflowY: "auto" }}>
                    {([
                      { key: "customer",    label: "Customer Name" },
                      { key: "location",    label: "Location" },
                      { key: "battery",     label: "Battery Level" },
                      { key: "lastSeen",    label: "Last Seen" },
                      { key: "activeModes", label: "Active Modes", badge: "NEW" },
                      { key: "speed",       label: "Current Speed" },
                      { key: "type",        label: "Cart Type" },
                      { key: "serial",      label: "Serial Number" },
                    ] as { key: keyof typeof popupFields; label: string; badge?: string }[]).map(({ key, label, badge }) => (
                      <label key={key} style={{ display: "flex", alignItems: "center", gap: 10, cursor: "pointer" }}>
                        <input type="checkbox" checked={popupFields[key]} onChange={() => togglePopupField(key)} style={{ width: 16, height: 16, accentColor: "#3b82f6" }} />
                        <span style={{ fontSize: 12, color: "#374151", display: "flex", alignItems: "center", gap: 4 }}>
                          {label}
                          {badge && <span style={{ fontSize: 9, background: "#dbeafe", color: "#1d4ed8", padding: "1px 5px", borderRadius: 4 }}>{badge}</span>}
                        </span>
                      </label>
                    ))}
                  </div>

                  {/* Reset */}
                  <div style={{ borderTop: "1px solid #e2e8f0", marginTop: 12, paddingTop: 12 }}>
                    <button onClick={resetPopupFields} style={{ width: "100%", padding: 8, background: "#f1f5f9", border: "none", borderRadius: 6, color: "#64748b", fontSize: 12, fontWeight: 500, cursor: "pointer" }}>
                      Reset to Default
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Legend */}
            <div style={{ position: "absolute", bottom: 16, left: 16, background: "#fff", borderRadius: 10, padding: "12px 16px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)", border: "1px solid #e2e8f0", zIndex: 1000 }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: "#64748b", marginBottom: 8 }}>LEGEND</div>
              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {[{ color: "#10b981", label: "Online & Healthy" }, { color: "#f59e0b", label: "Warning / Low Battery" }, { color: "#ef4444", label: "Offline / Critical" }].map((l, i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <div style={{ width: 10, height: 10, background: l.color, borderRadius: "50%" }} />
                    <span style={{ fontSize: 12, color: "#374151" }}>{l.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* ── List view ── */
          <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 12, overflow: "hidden" }}>
            <div style={{ overflowY: "auto", height: "100%" }}>
              <table style={{ width: "100%", borderCollapse: "collapse" }}>
                <thead style={{ position: "sticky", top: 0, background: "#f8fafc", zIndex: 10 }}>
                  <tr>
                    {["Cart / Serial #", "VIN", "Type", "Modes", "Rented", "Location", "Battery", "Status", "Last Seen"].map(h => (
                      <th key={h} style={{ textAlign: ["Battery", "Status", "Modes", "Rented", "Type"].includes(h) ? "center" : h === "Last Seen" ? "right" : "left", padding: "14px 16px", fontSize: 12, fontWeight: 600, color: "#64748b", borderBottom: "1px solid #e2e8f0" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {CARTS.map(row => {
                    const rowBg = row.status === "warning" ? "#fffbeb" : row.status === "offline" ? "#fef2f2" : "#fff";
                    return (
                      <tr key={row.id} style={{ borderBottom: "1px solid #f1f5f9", background: rowBg, cursor: "pointer" }}
                        onClick={() => handleListRowClick(row.id)}
                        onMouseOver={e => (e.currentTarget.style.filter = "brightness(0.97)")}
                        onMouseOut={e => (e.currentTarget.style.filter = "none")}>
                        <td style={{ padding: "14px 16px" }}>
                          <div style={{ fontSize: 13, fontWeight: 600, color: "#0f172a" }}>{row.name}</div>
                          <div style={{ fontSize: 11, color: "#64748b", fontFamily: "monospace" }}>{row.serial}</div>
                        </td>
                        <td style={{ padding: "14px 16px" }}>
                          <div style={{ fontSize: 12, color: "#475569", fontFamily: "monospace" }}>{row.vin}</div>
                        </td>
                        <td style={{ padding: "14px 16px", textAlign: "center" }}>{typeBadge(row.type)}</td>
                        <td style={{ padding: "14px 16px", textAlign: "center" }}>
                          <span style={{ fontSize: 11, color: "#94a3b8" }}>--</span>
                        </td>
                        <td style={{ padding: "14px 16px", textAlign: "center" }}>
                          {row.renter
                            ? <span style={{ display: "inline-flex", alignItems: "center", gap: 5, background: "#f0fdf4", color: "#16a34a", padding: "4px 10px", borderRadius: 12, fontSize: 11, fontWeight: 500 }}><span style={{ width: 6, height: 6, background: "#16a34a", borderRadius: "50%" }} />Yes</span>
                            : <span style={{ fontSize: 11, color: "#94a3b8" }}>--</span>}
                        </td>
                        <td style={{ padding: "14px 16px" }}>
                          <div style={{ fontSize: 13, fontWeight: 500, color: "#0f172a" }}>{row.location}</div>
                        </td>
                        <td style={{ padding: "14px 16px", textAlign: "center" }}>
                          {row.battery !== null
                            ? <BatteryBar pct={row.battery} color={row.battery < 20 ? "#f59e0b" : "#10b981"} />
                            : <span style={{ fontSize: 12, color: "#94a3b8" }}>--</span>}
                        </td>
                        <td style={{ padding: "14px 16px", textAlign: "center" }}><StatusBadge status={row.status} /></td>
                        <td style={{ padding: "14px 16px", textAlign: "right", fontSize: 12, color: row.status === "offline" ? "#dc2626" : "#64748b" }}>{row.lastSeen}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              <div style={{ padding: 16, textAlign: "center", borderTop: "1px solid #e2e8f0" }}>
                <button style={{ background: "transparent", border: "1px solid #e2e8f0", color: "#3b82f6", padding: "10px 20px", borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 6 }}>
                  View Full Fleet List with Actions <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Action toast (lock/siren feedback) */}
      {actionToast && (
        <div style={{
          position: "fixed", top: 24, right: 24, zIndex: 110000,
          background: actionToast.kind === "success" ? "#22c55e" : actionToast.kind === "warning" ? "#f59e0b" : "#3b82f6",
          color: "#fff", padding: "12px 20px", borderRadius: 12, fontSize: 13, fontWeight: 600,
          boxShadow: "0 4px 20px rgba(0,0,0,0.25)", display: "flex", alignItems: "center", gap: 10,
          animation: "fadeInDown 0.25s ease",
        }}>
          {actionToast.kind === "success" ? "✓" : actionToast.kind === "warning" ? "⚠" : "ℹ"} {actionToast.msg}
        </div>
      )}

      {/* ── Slide-out overlay ── */}
      <div onClick={closePanel} style={{ position: "fixed", inset: 0, background: "rgba(15,23,42,0.4)", zIndex: 1000, opacity: panelOpen ? 1 : 0, pointerEvents: panelOpen ? "auto" : "none", transition: "opacity 0.3s" }} />

      {/* ── Slide-out Panel ── */}
      <div style={{
        position: "fixed", top: 0, right: 0, width: 440, height: "100vh",
        background: "#fff", boxShadow: "-4px 0 32px rgba(0,0,0,0.18)",
        transform: panelOpen ? "translateX(0)" : "translateX(100%)",
        transition: "transform 0.3s cubic-bezier(0.4,0,0.2,1)",
        overflowY: "auto", zIndex: 1001, display: "flex", flexDirection: "column",
      }}>
        {selectedCart && (
          <>
            {/* ── Header ── */}
            <div style={{ background: "linear-gradient(135deg, #1e3a5f 0%, #0f172a 100%)", padding: 20, position: "sticky", top: 0, zIndex: 10, flexShrink: 0 }}>
              {/* Close button */}
              <button onClick={closePanel} style={{ position: "absolute", top: 16, right: 16, width: 36, height: 36, background: "rgba(255,255,255,0.1)", border: "none", borderRadius: "50%", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}
                onMouseOver={e => (e.currentTarget.style.background = "rgba(255,255,255,0.2)")} onMouseOut={e => (e.currentTarget.style.background = "rgba(255,255,255,0.1)")}>
                <X size={18} />
              </button>

              {/* Photo + Name */}
              <div style={{ display: "flex", gap: 14, alignItems: "flex-start", marginBottom: 12 }}>
                <div style={{ width: 72, height: 72, background: "linear-gradient(135deg,#f1f5f9,#e2e8f0)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, overflow: "hidden" }}>
                  <Car size={32} color="#94a3b8" />
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap", marginBottom: 4 }}>
                    <span style={{ fontSize: 18, fontWeight: 600, color: "#fff", lineHeight: 1.2 }}>{selectedCart.name}</span>
                    <span style={{ background: "linear-gradient(135deg,#dbeafe,#bfdbfe)", color: "#1e40af", fontSize: 10, fontWeight: 600, padding: "3px 8px", borderRadius: 6, textTransform: "uppercase" as const }}>{selectedCart.type}</span>
                  </div>
                  <div style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", marginBottom: 10 }}>VIN: {selectedCart.vin}</div>
                  <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                    <span style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,0.1)", color: selectedCart.status === "online" ? "#4ade80" : selectedCart.status === "warning" ? "#fbbf24" : "#f87171", padding: "6px 12px", borderRadius: 20, fontSize: 12, fontWeight: 600 }}>
                      <span style={{ width: 8, height: 8, background: "currentColor", borderRadius: "50%" }} />
                      {selectedCart.status === "online" ? "Online" : selectedCart.status === "warning" ? "Warning" : "Offline"}
                    </span>
                    {selectedCart.battery !== null && (
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,0.1)", color: "#e2e8f0", padding: "6px 12px", borderRadius: 20, fontSize: 12, fontWeight: 500 }}>
                        <Battery size={14} /> {selectedCart.battery}%
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Mode status chips — light box inside dark header */}
              <div style={{ display: "flex", gap: 6, flexWrap: "wrap", padding: "10px 12px", background: "linear-gradient(135deg,#f8fafc,#f1f5f9)", borderRadius: 10, marginBottom: 10 }}>
                {/* Lock chip */}
                <div style={{ display: "inline-flex", alignItems: "center", gap: 5, background: lockState === "immobilized" ? "#fef3c7" : "#fff", border: `1px solid ${lockState === "immobilized" ? "#fde68a" : "#e2e8f0"}`, borderRadius: 6, padding: "4px 10px" }}>
                  {lockState === "immobilized"
                    ? <Lock size={12} color="#d97706" />
                    : <LockOpen size={12} color="#22c55e" />}
                  <span style={{ fontSize: 11, fontWeight: 500, color: lockState === "immobilized" ? "#d97706" : "#16a34a" }}>
                    {lockState === "immobilized" ? "Locked" : "Unlocked"}
                  </span>
                </div>
                {/* Siren chip — only when active */}
                {sirenActive && (
                  <div style={{ display: "inline-flex", alignItems: "center", gap: 5, background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 6, padding: "4px 10px", animation: "sirenPulse 0.5s ease-in-out infinite" }}>
                    <Volume2 size={12} color="#dc2626" />
                    <span style={{ fontSize: 11, fontWeight: 500, color: "#dc2626" }}>Siren Active</span>
                  </div>
                )}
                {/* GPS chip */}
                <div style={{ display: "inline-flex", alignItems: "center", gap: 5, background: "#fff", border: "1px solid #e2e8f0", borderRadius: 6, padding: "4px 10px" }}>
                  <MapPin size={12} color="#3b82f6" />
                  <span style={{ fontSize: 11, fontWeight: 500, color: "#1e40af" }}>GPS Active</span>
                </div>
                {/* Geofence chip */}
                <div style={{ display: "inline-flex", alignItems: "center", gap: 5, background: "#dcfce7", border: "1px solid #86efac", borderRadius: 6, padding: "4px 10px" }}>
                  <Radar size={12} color="#16a34a" />
                  <span style={{ fontSize: 11, fontWeight: 500, color: "#166534" }}>In Zone</span>
                </div>
              </div>

              {/* Settings / Diagnostics / History — white buttons */}
              <div style={{ display: "flex", gap: 6 }}>
                {([
                  { icon: <Settings size={13} />, label: "Settings",    key: "settings"    as const },
                  { icon: <Activity size={13} />, label: "Diagnostics", key: "diagnostics" as const },
                  { icon: <History size={13} />,  label: "History",     key: "history"     as const },
                ] as const).map(b => (
                  <button key={b.label} onClick={() => openDrawerModal(b.key)} style={{ flex: 1, padding: "8px 6px", background: "#fff", border: "1px solid #e2e8f0", borderRadius: 8, color: "#475569", fontSize: 11, fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 4 }}
                    onMouseOver={e => (e.currentTarget.style.background = "#f1f5f9")} onMouseOut={e => (e.currentTarget.style.background = "#fff")}>
                    {b.icon} {b.label}
                  </button>
                ))}
              </div>
            </div>

            {/* ── White Body ── */}
            <div style={{ flex: 1, overflowY: "auto", padding: "0 20px 24px" }}>

              {/* Rental Status */}
              {selectedCart.renter && (
                <div style={{ paddingTop: 20, paddingBottom: 16, borderBottom: "1px solid #f1f5f9" }}>
                  <div style={{ fontSize: 11, fontWeight: 600, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 12 }}>Rental Status</div>
                  <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 12, padding: 14 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
                      <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 600, color: "#16a34a" }}>
                        <span style={{ width: 8, height: 8, background: "#16a34a", borderRadius: "50%" }} />Currently Rented
                      </span>
                      <span style={{ fontSize: 12, color: "#64748b" }}>Day 3 of 7</span>
                    </div>
                    <div style={{ fontSize: 15, fontWeight: 600, color: "#0f172a", marginBottom: 4 }}>{selectedCart.renter}</div>
                    <div style={{ fontSize: 12, color: "#64748b", marginBottom: 10 }}>Dec 24, 2025 – Dec 31, 2025</div>
                    <div style={{ display: "flex", gap: 12 }}>
                      <div style={{ flex: 1 }}><div style={{ fontSize: 11, color: "#64748b" }}>Phone</div><div style={{ fontSize: 13, fontWeight: 500, color: "#0f172a" }}>(813) 555-0147</div></div>
                      <div style={{ flex: 1 }}><div style={{ fontSize: 11, color: "#64748b" }}>Email</div><div style={{ fontSize: 13, fontWeight: 500, color: "#0f172a" }}>renter@email.com</div></div>
                    </div>
                  </div>
                </div>
              )}

              {/* Quick Actions */}
              <div style={{ paddingTop: 20, paddingBottom: 16, borderBottom: "1px solid #f1f5f9" }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 12 }}>Quick Actions</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }}>
                  {/* Lock button — 4 states */}
                  <button
                    onClick={handleLockClick}
                    disabled={lockState === "immobilizing" || lockState === "unlocking"}
                    style={{
                      padding: 14,
                      background: lockState === "mobile" ? "linear-gradient(135deg,#f59e0b,#d97706)"
                        : lockState === "immobilized" ? "linear-gradient(135deg,#dc2626,#b91c1c)"
                        : "linear-gradient(135deg,#94a3b8,#64748b)",
                      opacity: (lockState === "immobilizing" || lockState === "unlocking") ? 0.8 : 1,
                      border: "none", borderRadius: 12, color: "#fff", fontSize: 13, fontWeight: 600,
                      cursor: (lockState === "immobilizing" || lockState === "unlocking") ? "not-allowed" : "pointer",
                      display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                    }}>
                    <Lock size={16} />
                    {lockState === "mobile" ? "Lock Cart" : lockState === "immobilizing" ? "Locking..." : lockState === "immobilized" ? "Locked" : "Unlocking..."}
                  </button>
                  {/* Siren button */}
                  <button onClick={handleSirenClick} style={{ padding: 14, background: sirenActive ? "linear-gradient(135deg,#64748b,#475569)" : "linear-gradient(135deg,#ef4444,#dc2626)", border: "none", borderRadius: 12, color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                    <Volume2 size={16} /> {sirenActive ? "Stop Siren" : "Siren"}
                  </button>
                </div>
                <button style={{ width: "100%", padding: 12, background: "linear-gradient(135deg,#dcfce7,#bbf7d0)", border: "1px solid #86efac", borderRadius: 10, color: "#166534", fontSize: 12, fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                  <Navigation size={14} /> Directions
                </button>
              </div>

              {/* Location */}
              <div style={{ paddingTop: 20, paddingBottom: 16, borderBottom: "1px solid #f1f5f9" }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 12 }}>Current Location</div>
                {[{ label: "Address", value: selectedCart.location + ", FL" }, { label: "Coordinates", value: `${selectedCart.lat.toFixed(4)}, ${selectedCart.lng.toFixed(4)}` }, { label: "Last Updated", value: selectedCart.lastSeen }, { label: "Distance from Dealer", value: "1.2 mi" }].map(r => (
                  <div key={r.label} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #f8fafc" }}>
                    <span style={{ fontSize: 13, color: "#64748b" }}>{r.label}</span>
                    <span style={{ fontSize: 13, color: "#0f172a", fontWeight: 500 }}>{r.value}</span>
                  </div>
                ))}
              </div>

              {/* Cart Info */}
              <div style={{ paddingTop: 20, paddingBottom: 16, borderBottom: "1px solid #f1f5f9" }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 12 }}>Cart Information</div>
                {[{ label: "Make / Model", value: selectedCart.name.replace(/\d{4}$/, "").trim() }, { label: "Year", value: selectedCart.name.match(/\d{4}/)?.[0] || "2024" }, { label: "Serial #", value: selectedCart.serial }, { label: "Powertrain", value: "Lithium" }, { label: "Total Miles", value: "1,247 mi" }].map(r => (
                  <div key={r.label} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid #f8fafc" }}>
                    <span style={{ fontSize: 13, color: "#64748b" }}>{r.label}</span>
                    <span style={{ fontSize: 13, color: "#0f172a", fontWeight: 500 }}>{r.value}</span>
                  </div>
                ))}
              </div>

              {/* Today's Usage */}
              <div style={{ paddingTop: 20, paddingBottom: 16, borderBottom: selectedCart.renter ? "1px solid #f1f5f9" : "none" }}>
                <div style={{ fontSize: 11, fontWeight: 600, color: "#64748b", textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 12 }}>Today&apos;s Usage</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
                  {[{ val: "8.3", label: "Miles" }, { val: "2.4", label: "Hours" }, { val: "14", label: "Max MPH" }].map(s => (
                    <div key={s.label} style={{ textAlign: "center", padding: 12, background: "#f8fafc", borderRadius: 8, border: "1px solid #f1f5f9" }}>
                      <div style={{ fontSize: 20, fontWeight: 700, color: "#0f172a" }}>{s.val}</div>
                      <div style={{ fontSize: 11, color: "#64748b" }}>{s.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact Renter */}
              {selectedCart.renter && (
                <div style={{ paddingTop: 16 }}>
                  <button style={{ width: "100%", padding: "12px 16px", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 10, color: "#475569", fontSize: 13, fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                    <Phone size={16} /> Contact Renter
                  </button>
                </div>
              )}
            </div>

            {/* Lock confirm modal */}
            {showLockModal && (
              <div style={{ position: "fixed", top: 0, right: 0, width: 440, height: "100vh", background: "rgba(15,23,42,0.85)", backdropFilter: "blur(8px)", zIndex: 100003, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
                <div style={{ background: "#fff", borderRadius: 20, padding: 24, maxWidth: 380, width: "100%", textAlign: "center" }}>
                  <div style={{ width: 64, height: 64, background: "linear-gradient(135deg,#fef3c7,#fde68a)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                    <AlertTriangle size={28} color="#d97706" />
                  </div>
                  <h3 style={{ fontSize: 18, fontWeight: 700, color: "#0f172a", margin: "0 0 10px" }}>Activate Immobilizer?</h3>
                  <p style={{ fontSize: 13, color: "#475569", lineHeight: 1.5, margin: "0 0 16px" }}>The cart will <strong>not stop while in motion</strong>. Immobilizer engages at next complete stop.</p>
                  <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 12, padding: 12, marginBottom: 20, textAlign: "left" }}>
                    {[{ icon: <Clock size={12} color="#2563eb" />, bg: "#dbeafe", text: "Activates at next complete stop" }, { icon: <Lock size={12} color="#dc2626" />, bg: "#fee2e2", text: "Ignition locked until released" }, { icon: <Shield size={12} color="#16a34a" />, bg: "#dcfce7", text: "Action logged for security" }].map((item, i) => (
                      <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: i < 2 ? 8 : 0 }}>
                        <div style={{ width: 24, height: 24, background: item.bg, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{item.icon}</div>
                        <span style={{ fontSize: 12, color: "#334155" }}>{item.text}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: "flex", gap: 10 }}>
                    <button onClick={() => setShowLockModal(false)} style={{ flex: 1, padding: 14, background: "#f1f5f9", border: "1px solid #e2e8f0", borderRadius: 12, color: "#475569", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>Cancel</button>
                    <button onClick={confirmLock} style={{ flex: 1, padding: 14, background: "linear-gradient(135deg,#ef4444,#dc2626)", border: "none", borderRadius: 12, color: "#fff", fontSize: 14, fontWeight: 600, cursor: "pointer", boxShadow: "0 4px 12px rgba(239,68,68,0.35)" }}>Confirm</button>
                  </div>
                </div>
              </div>
            )}

            {/* Siren confirm modal */}
            {showSirenModal && (
              <div style={{ position: "fixed", top: 0, right: 0, width: 440, height: "100vh", background: "rgba(15,23,42,0.85)", backdropFilter: "blur(8px)", zIndex: 100003, display: "flex", alignItems: "center", justifyContent: "center", padding: 24 }}>
                <div style={{ background: "#fff", borderRadius: 20, padding: 24, maxWidth: 380, width: "100%", textAlign: "center" }}>
                  <div style={{ width: 64, height: 64, background: "linear-gradient(135deg,#fee2e2,#fecaca)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px" }}>
                    <Volume2 size={28} color="#dc2626" />
                  </div>
                  <h3 style={{ fontSize: 18, fontWeight: 700, color: "#0f172a", margin: "0 0 10px" }}>Sound Siren?</h3>
                  <p style={{ fontSize: 13, color: "#475569", lineHeight: 1.5, margin: "0 0 16px" }}>This will trigger a <strong>loud alarm</strong> on the cart for 30 seconds.</p>
                  <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 12, padding: 12, marginBottom: 20, textAlign: "left" }}>
                    {[{ icon: <Volume2 size={12} color="#dc2626" />, bg: "#fee2e2", text: "Loud audible alarm (100dB)" }, { icon: <Clock size={12} color="#2563eb" />, bg: "#dbeafe", text: "Auto-stops after 30 seconds" }, { icon: <Shield size={12} color="#16a34a" />, bg: "#dcfce7", text: "Can stop manually anytime" }].map((item, i) => (
                      <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: i < 2 ? 8 : 0 }}>
                        <div style={{ width: 24, height: 24, background: item.bg, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>{item.icon}</div>
                        <span style={{ fontSize: 12, color: "#334155" }}>{item.text}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ display: "flex", gap: 10 }}>
                    <button onClick={() => setShowSirenModal(false)} style={{ flex: 1, padding: 14, background: "#f1f5f9", border: "1px solid #e2e8f0", borderRadius: 12, color: "#475569", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>Cancel</button>
                    <button onClick={confirmSiren} style={{ flex: 1, padding: 14, background: "linear-gradient(135deg,#ef4444,#dc2626)", border: "none", borderRadius: 12, color: "#fff", fontSize: 14, fontWeight: 600, cursor: "pointer", boxShadow: "0 4px 12px rgba(239,68,68,0.35)" }}>Sound Siren</button>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {/* ── Drawer Modals (Settings / Diagnostics / History) ── */}
      <CartPanelModals
        cart={selectedCart}
        modal={drawerModal}
        onClose={() => setDrawerModal(null)}
        onToast={fireActionToast}
      />
    </div>
  );
}
