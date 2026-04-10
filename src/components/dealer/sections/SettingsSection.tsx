"use client";
import { useState } from "react";
import {
  MapPin, Plus, Building2, Flag, Edit2, Bell, Car, Upload, Save, Lock, Shield,
  Info, Smartphone, Wrench, RefreshCw, AlertTriangle, Package, UserPlus, BatteryLow, Moon,
  Gauge, TrendingUp, Receipt, Wallet, ArrowUpRight, Percent, Repeat, Landmark, Check,
  FileText, Download, ShieldCheck, LogOut, Trash2, Database, Key, Mail, Clock,
  Wifi, Users, Sunrise, Calendar, Banknote, Globe, X, ChevronRight,
  BatteryCharging, BellRing, Volume2, MoreVertical, Locate, Warehouse, Store, Search, Radar,
  Activity, Megaphone, BookOpen, ExternalLink, Monitor, Tablet, CreditCard, Zap
} from "lucide-react";

/* ─── DATA ─────────────────────────────────────────────────── */
interface Zone { id: string; name: string; radius: string; address: string; icon: React.ReactNode; color: string; borderColor: string; badgeText: string; badgeBg: string; badgeColor: string; carCount: number; enabled: boolean; }

const ZONES: Zone[] = [
  { id: "dealership", name: "Dealership Property", radius: "500 ft radius", address: "123 Golf Cart Lane", icon: <Building2 size={18} />, color: "#dcfce7", borderColor: "#22c55e", badgeText: "PRIMARY", badgeBg: "#dcfce7", badgeColor: "#166534", carCount: 32, enabled: true },
  { id: "golf-course", name: "Golf Course Partner", radius: "1 mile radius", address: "Tampa Bay Golf Club", icon: <Flag size={18} />, color: "#dbeafe", borderColor: "#3b82f6", badgeText: "SECONDARY", badgeBg: "#dbeafe", badgeColor: "#1e40af", carCount: 15, enabled: true },
];

const BRANDS = [
  { name: "Club Car", color: "#dcfce7", borderColor: "#22c55e", count: 8, models: [{ name: "Onward", types: ["Lead-Acid", "Lithium"], years: "2017-2025" }, { name: "Tempo", types: ["Lead-Acid", "Lithium"], years: "2020-2025" }, { name: "Precedent", types: ["Lead-Acid", "Gas"], years: "2004-2019" }, { name: "DS", types: ["Lead-Acid", "Gas"], years: "1982-2010" }] },
  { name: "E-Z-GO", color: "#dbeafe", borderColor: "#3b82f6", count: 5, models: [{ name: "RXV", types: ["Lead-Acid", "Lithium"], years: "2008-2023" }, { name: "TXT", types: ["Lead-Acid"], years: "1996-2013" }] },
  { name: "Yamaha", color: "#fef3c7", borderColor: "#f59e0b", count: 4, models: [{ name: "Drive2", types: ["Lead-Acid", "Lithium"], years: "2017-2024" }, { name: "Drive", types: ["Lead-Acid", "Gas"], years: "2007-2016" }, { name: "G22", types: ["Lead-Acid", "Gas"], years: "2003-2007" }, { name: "G29", types: ["Lead-Acid", "Gas"], years: "2007-2016" }] },
];

const STAFF_MEMBERS = [
  { initials: "DM", name: "Dave Mitchell", role: "Owner", email: "dave@sunshinegolfcarts.com", avatarBg: "linear-gradient(135deg, #4ade80, #22c55e)", avatarColor: "#fff", badgeBg: "linear-gradient(135deg, #4ade80, #22c55e)", badgeColor: "#000", isOwner: true },
  { initials: "SJ", name: "Sarah Johnson", role: "Admin", email: "sarah@sunshinegolfcarts.com", avatarBg: "#3b82f6", avatarColor: "#fff", badgeBg: "#3b82f6", badgeColor: "#fff", isOwner: false },
  { initials: "MC", name: "Mike Chen", role: "Manager", email: "mike@sunshinegolfcarts.com", avatarBg: "#8b5cf6", avatarColor: "#fff", badgeBg: "#8b5cf6", badgeColor: "#fff", isOwner: false },
  { initials: "TR", name: "Tony Rodriguez", role: "Technician", email: "tony@sunshinegolfcarts.com", avatarBg: "#f59e0b", avatarColor: "#000", badgeBg: "#f59e0b", badgeColor: "#000", isOwner: false },
];

const INVOICE_DATA: Record<string, { filename: string; number: string; date: string; amount: string; items: { desc: string; sub: string; qty: string; amt: string }[] }> = {
  "dec-fleet": { filename: "CartHawk-Invoice-Dec2024.pdf", number: "#INV-2024-0145", date: "December 15, 2024", amount: "$180.00", items: [{ desc: "Fleet Tracking - Monthly", sub: "Demo fleet subscription", qty: "8 carts", amt: "$160.00" }, { desc: "Immobilizer Add-on", sub: "Remote disable feature", qty: "4 carts", amt: "$20.00" }] },
  "nov-fleet": { filename: "CartHawk-Invoice-Nov2024.pdf", number: "#INV-2024-0132", date: "November 15, 2024", amount: "$180.00", items: [{ desc: "Fleet Tracking - Monthly", sub: "Demo fleet subscription", qty: "8 carts", amt: "$160.00" }, { desc: "Immobilizer Add-on", sub: "Remote disable feature", qty: "4 carts", amt: "$20.00" }] },
  "oct-hardware": { filename: "CartHawk-Invoice-Oct2024-HW.pdf", number: "#INV-2024-0119", date: "October 28, 2024", amount: "$447.00", items: [{ desc: "CartHawk GPS Tracker (x3)", sub: "Hardware Order #ORD-2024-0891", qty: "3 units", amt: "$447.00" }] },
  "oct-fleet": { filename: "CartHawk-Invoice-Oct2024.pdf", number: "#INV-2024-0118", date: "October 15, 2024", amount: "$160.00", items: [{ desc: "Fleet Tracking - Monthly", sub: "Demo fleet subscription", qty: "8 carts", amt: "$160.00" }] },
};

const PAYOUTS = [
  { date: "Dec 1, 2024", amount: "$892.50", method: "Chase Business ****8842", id: "dec-2024" },
  { date: "Nov 1, 2024", amount: "$756.00", method: "Chase Business ****8842", id: "nov-2024" },
  { date: "Oct 1, 2024", amount: "$698.50", method: "Chase Business ****8842", id: "oct-2024" },
  { date: "Sep 1, 2024", amount: "$645.00", method: "Chase Business ****8842", id: "sep-2024" },
];

/* ─── TOGGLE ────────────────────────────────────────────────── */
function Toggle({ on, onToggle, color = "#22c55e" }: { on: boolean; onToggle: () => void; color?: string }) {
  return (
    <div onClick={onToggle} style={{ width: 48, height: 26, background: on ? color : "#cbd5e1", borderRadius: 13, position: "relative", cursor: "pointer", flexShrink: 0, transition: "background 0.2s" }}>
      <div style={{ position: "absolute", top: 3, left: on ? "auto" : 3, right: on ? 3 : "auto", width: 20, height: 20, background: "#fff", borderRadius: "50%", boxShadow: "0 1px 3px rgba(0,0,0,0.2)", transition: "all 0.2s" }} />
    </div>
  );
}

/* ─── MAIN COMPONENT ────────────────────────────────────────── */
export default function SettingsSection() {
  const [tab, setTab] = useState("profile");
  const [billingTab, setBillingTab] = useState("payouts");
  const [zones, setZones] = useState<Zone[]>(ZONES);
  const [saved, setSaved] = useState(false);

  // Fleet Defaults state
  const [storageInterval, setStorageInterval] = useState("30");
  const [motionAlerts, setMotionAlerts] = useState(true);
  const [afterHours, setAfterHours] = useState({ autoImmobilize: false, siren: false, push: true, email: true });
  const [wifiEnabled, setWifiEnabled] = useState(true);
  const [autoPushWifi, setAutoPushWifi] = useState(true);
  const [geofenceBreach, setGeofenceBreach] = useState({ immobilize: true, recovery: true, pushEmail: true });

  // Add Zone modal state
  const [showAddZone, setShowAddZone] = useState(false);
  const [zoneName, setZoneName] = useState("");
  const [zoneAddress, setZoneAddress] = useState("123 Golf Cart Lane, Tampa, FL");
  const [zoneRadius, setZoneRadius] = useState(500);
  const [zoneIcon, setZoneIcon] = useState(0);
  const [zoneColor, setZoneColor] = useState(0);
  const [zoneAlerts, setZoneAlerts] = useState({ push: true, email: true, immobilize: false, siren: false });

  // Add Exempt Cart modal state
  const [showExemptModal, setShowExemptModal] = useState(false);
  const [exemptSearch, setExemptSearch] = useState("");
  const [exemptSelected, setExemptSelected] = useState<string[]>(["CC24-78432", "CC24-91205"]);

  // Notifications state
  const [pushNotifs, setPushNotifs] = useState({ serviceRequests: true, deviceReturns: true, fleetAlerts: true, inventoryUpdates: true, newCustomer: true });
  const [fleetNotifs, setFleetNotifs] = useState({ safeZone: true, lowBattery: true, afterHours: true, speedAlert: false });
  const [emailNotifs, setEmailNotifs] = useState({ dailySummary: true, weeklyReport: true, payoutNotifications: true, criticalFaults: true });

  // Privacy state
  const [dataRetention, setDataRetention] = useState("2");
  const [autoDelete, setAutoDelete] = useState(false);
  const [gpsRetention, setGpsRetention] = useState("90d");
  const [usageAnalytics, setUsageAnalytics] = useState("anonymized");
  const [communication, setCommunication] = useState({ marketing: true, product: true, newsletter: false });

  // Modal state
  const [invoiceModal, setInvoiceModal] = useState<{ open: boolean; id: string }>({ open: false, id: "" });
  const [staffModal, setStaffModal] = useState<{ open: boolean; name: string; role: string; color: string; initials: string; email: string; avatarColor: string } | null>(null);
  const [staffModalRole, setStaffModalRole] = useState("manager");
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState("manager");

  const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 2000); };
  const toggleZone = (id: string) => setZones(zones.map(z => z.id === id ? { ...z, enabled: !z.enabled } : z));

  const NAV_ITEMS = [
    { key: "profile", label: "Business Profile" },
    { key: "fleet", label: "Fleet Defaults" },
    { key: "catalog", label: "Cart Catalog" },
    { key: "staff", label: "Staff & Permissions" },
    { key: "notifications", label: "Notifications" },
    { key: "billing", label: "Billing & Payouts" },
    { key: "security", label: "Security" },
    { key: "privacy", label: "Privacy" },
  ];

  return (
    <div>
      <div className="page-header">
        <div>
          <h1 className="page-title">Settings</h1>
          <p className="page-subtitle">Manage your dealer account and preferences</p>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "250px 1fr", gap: 24 }}>
        {/* ── NAV ── */}
        <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, height: "fit-content", overflow: "hidden" }}>
          <div style={{ padding: 12 }}>
            {NAV_ITEMS.map(t => (
              <button key={t.key} onClick={() => setTab(t.key)} style={{ width: "100%", padding: "11px 16px", display: "flex", alignItems: "center", gap: 10, background: tab === t.key ? "linear-gradient(135deg, #10b981, #059669)" : "transparent", color: tab === t.key ? "#fff" : "#64748b", border: "none", borderRadius: 10, cursor: "pointer", fontFamily: "var(--font-main)", fontSize: 13, fontWeight: tab === t.key ? 600 : 500, textAlign: "left", transition: "all 0.15s", marginBottom: 2 }}>
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* ── CONTENT ── */}
        <div>

          {/* ════ BUSINESS PROFILE ════ */}
          {tab === "profile" && (
            <div>
              {/* Logo */}
              <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, marginBottom: 20, overflow: "hidden" }}>
                <div style={{ padding: "16px 20px", borderBottom: "1px solid #e2e8f0" }}>
                  <h2 style={{ fontSize: 16, fontWeight: 600, color: "#0f172a", margin: 0 }}>Dealership Logo</h2>
                </div>
                <div style={{ padding: 20, display: "flex", alignItems: "center", gap: 16 }}>
                  <div style={{ width: 80, height: 80, background: "linear-gradient(135deg, #dcfce7, #bbf7d0)", border: "2px solid #22c55e", borderRadius: 16, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                    <Building2 size={24} color="#16a34a" />
                    <div style={{ fontSize: 9, color: "#16a34a", marginTop: 4, fontWeight: 600 }}>SGC</div>
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 15, marginBottom: 4, color: "#0f172a" }}>Sunshine Golf Carts</div>
                    <div style={{ fontSize: 12, color: "#64748b", marginBottom: 8 }}>Logo appears on customer app, receipts & emails</div>
                    <div style={{ display: "flex", gap: 8 }}>
                      <button style={{ background: "#0f172a", border: "none", padding: "8px 14px", borderRadius: 8, color: "#fff", fontSize: 12, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontWeight: 600 }}><Upload size={13} /> Upload</button>
                      <button style={{ background: "none", border: "1px solid #e2e8f0", padding: "8px 14px", borderRadius: 8, color: "#64748b", fontSize: 12, cursor: "pointer", fontWeight: 600 }}>Remove</button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Business Information */}
              <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, marginBottom: 20, overflow: "hidden" }}>
                <div style={{ padding: "16px 20px", borderBottom: "1px solid #e2e8f0" }}>
                  <h2 style={{ fontSize: 16, fontWeight: 600, color: "#0f172a", margin: 0 }}>Business Information</h2>
                </div>
                <div>
                  <div style={{ padding: "14px 20px", borderBottom: "1px solid #f1f5f9" }}>
                    <label style={{ fontSize: 11, color: "#64748b", textTransform: "uppercase", letterSpacing: 0.5, display: "block", marginBottom: 6, fontWeight: 600 }}>Business Name</label>
                    <input type="text" defaultValue="Sunshine Golf Carts" style={{ width: "100%", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 10, padding: 12, color: "#0f172a", fontSize: 14, boxSizing: "border-box" }} />
                  </div>
                  <div style={{ padding: "14px 20px", borderBottom: "1px solid #f1f5f9", display: "flex", alignItems: "center", gap: 10 }}>
                    <input type="text" defaultValue="DLR-2024-00123" disabled style={{ flex: 1, background: "#f1f5f9", border: "1px solid #e2e8f0", borderRadius: 10, padding: 12, color: "#64748b", fontSize: 14 }} />
                    <span style={{ background: "#dbeafe", color: "#2563eb", padding: "6px 12px", borderRadius: 8, fontSize: 11, fontWeight: 600 }}>Verified</span>
                  </div>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", borderBottom: "1px solid #f1f5f9" }}>
                    <div style={{ padding: "14px 20px", borderRight: "1px solid #f1f5f9" }}>
                      <label style={{ fontSize: 11, color: "#64748b", textTransform: "uppercase", letterSpacing: 0.5, display: "block", marginBottom: 6, fontWeight: 600 }}>Email</label>
                      <input type="email" defaultValue="contact@sunshinegolfcarts.com" style={{ width: "100%", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 10, padding: 12, color: "#0f172a", fontSize: 14, boxSizing: "border-box" }} />
                    </div>
                    <div style={{ padding: "14px 20px" }}>
                      <label style={{ fontSize: 11, color: "#64748b", textTransform: "uppercase", letterSpacing: 0.5, display: "block", marginBottom: 6, fontWeight: 600 }}>Phone</label>
                      <input type="tel" defaultValue="(555) 123-4567" style={{ width: "100%", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 10, padding: 12, color: "#0f172a", fontSize: 14, boxSizing: "border-box" }} />
                    </div>
                  </div>
                  <div style={{ padding: "14px 20px", borderBottom: "1px solid #f1f5f9" }}>
                    <label style={{ fontSize: 11, color: "#64748b", textTransform: "uppercase", letterSpacing: 0.5, display: "block", marginBottom: 6, fontWeight: 600 }}>Address</label>
                    <input type="text" defaultValue="123 Golf Cart Lane, Tampa, FL 33601" style={{ width: "100%", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 10, padding: 12, color: "#0f172a", fontSize: 14, boxSizing: "border-box" }} />
                  </div>
                  <div style={{ padding: "14px 20px" }}>
                    <label style={{ fontSize: 11, color: "#64748b", textTransform: "uppercase", letterSpacing: 0.5, display: "block", marginBottom: 6, fontWeight: 600 }}>Website</label>
                    <input type="url" defaultValue="https://sunshinegolfcarts.com" style={{ width: "100%", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 10, padding: 12, color: "#0f172a", fontSize: 14, boxSizing: "border-box" }} />
                  </div>
                </div>
              </div>

              {/* Business Hours */}
              <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, marginBottom: 20, overflow: "hidden" }}>
                <div style={{ padding: "16px 20px", borderBottom: "1px solid #e2e8f0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <h2 style={{ fontSize: 16, fontWeight: 600, color: "#0f172a", margin: 0 }}>Business Hours</h2>
                  <button style={{ background: "none", border: "none", color: "#3b82f6", fontSize: 12, cursor: "pointer", fontWeight: 500 }}>Copy to All</button>
                </div>
                <div>
                  {[
                    { day: "Monday", start: "8:00 AM", end: "6:00 PM" }, { day: "Tuesday", start: "8:00 AM", end: "6:00 PM" },
                    { day: "Wednesday", start: "8:00 AM", end: "6:00 PM" }, { day: "Thursday", start: "8:00 AM", end: "6:00 PM" },
                    { day: "Friday", start: "8:00 AM", end: "6:00 PM" }, { day: "Saturday", start: "9:00 AM", end: "4:00 PM" },
                    { day: "Sunday", closed: true },
                  ].map((h, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", padding: "12px 20px", borderBottom: i < 6 ? "1px solid #f1f5f9" : "none" }}>
                      <div style={{ width: 90, fontSize: 13, fontWeight: 500, color: h.closed ? "#94a3b8" : "#0f172a" }}>{h.day}</div>
                      {h.closed ? <div style={{ flex: 1, fontSize: 13, color: "#94a3b8" }}>Closed</div> : (
                        <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 8 }}>
                          <input type="text" defaultValue={h.start} style={{ width: 90, background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 8, padding: "8px 10px", color: "#0f172a", fontSize: 13, textAlign: "center" }} />
                          <span style={{ color: "#64748b" }}>to</span>
                          <input type="text" defaultValue={h.end} style={{ width: 90, background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 8, padding: "8px 10px", color: "#0f172a", fontSize: 13, textAlign: "center" }} />
                        </div>
                      )}
                      <div style={{ width: 44, height: 24, background: h.closed ? "#cbd5e1" : "#22c55e", borderRadius: 12, cursor: "pointer", position: "relative", marginLeft: 10 }}>
                        <div style={{ position: "absolute", top: 2, right: h.closed ? 2 : "auto", left: h.closed ? "auto" : 2, width: 20, height: 20, background: "#fff", borderRadius: "50%", boxShadow: "0 1px 3px rgba(0,0,0,0.2)" }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Revenue Share */}
              <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, marginBottom: 20, overflow: "hidden" }}>
                <div style={{ padding: "16px 20px", borderBottom: "1px solid #e2e8f0" }}>
                  <h2 style={{ fontSize: 16, fontWeight: 600, color: "#0f172a", margin: 0 }}>Revenue Share</h2>
                </div>
                <div style={{ padding: 20 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
                    <div style={{ width: 64, height: 64, background: "linear-gradient(135deg, #4ade80, #22c55e)", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, fontWeight: 700, color: "#fff" }}>20%</div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 4, color: "#0f172a" }}>Silver Partner</div>
                      <div style={{ fontSize: 13, color: "#64748b" }}>231 active customers</div>
                    </div>
                  </div>
                  <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 10, padding: 12 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, fontSize: 12, color: "#64748b" }}>
                      <span>Progress to Gold (25%)</span>
                      <span style={{ color: "#f59e0b", fontWeight: 600 }}>231 / 500</span>
                    </div>
                    <div style={{ height: 8, background: "#e2e8f0", borderRadius: 4, overflow: "hidden" }}>
                      <div style={{ height: "100%", width: "46%", background: "linear-gradient(90deg, #4ade80, #f59e0b)", borderRadius: 4 }} />
                    </div>
                    <div style={{ fontSize: 11, color: "#64748b", marginTop: 8 }}>269 more customers to unlock 25% commission</div>
                  </div>
                </div>
              </div>

              <button onClick={handleSave} style={{ width: "100%", padding: 16, background: "linear-gradient(135deg, #3b82f6, #1d4ed8)", border: "none", borderRadius: 12, color: "#fff", fontSize: 15, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                <Save size={18} /> {saved ? "✓ Saved!" : "Save Changes"}
              </button>
            </div>
          )}

          {/* ════ FLEET DEFAULTS ════ */}
          {tab === "fleet" && (
            <div>

              {/* ── SAFE ZONES ── */}
              <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, marginBottom: 16, overflow: "hidden" }}>
                {/* Green gradient header */}
                <div style={{ padding: "14px 16px", background: "linear-gradient(135deg, #dcfce7, #bbf7d0)", borderBottom: "1px solid #bbf7d0", display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 36, height: 36, background: "#fff", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <MapPin size={18} color="#16a34a" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 15, fontWeight: 600, color: "#166534" }}>Safe Zones</div>
                    <div style={{ fontSize: 11, color: "#15803d" }}>Geofence boundaries for all fleet carts</div>
                  </div>
                </div>

                {/* Map Preview */}
                <div style={{ margin: 12, height: 160, background: "linear-gradient(135deg, #e0f2fe 0%, #dbeafe 100%)", borderRadius: 14, position: "relative", overflow: "hidden", border: "1px solid #bae6fd" }}>
                  <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(59,130,246,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.1) 1px, transparent 1px)", backgroundSize: "25px 25px" }} />
                  <div style={{ position: "absolute", top: "30%", left: "25%", width: 70, height: 70, border: "2.5px dashed #22c55e", borderRadius: "50%", background: "rgba(34,197,94,0.15)" }} />
                  <div style={{ position: "absolute", top: "40%", left: "55%", width: 90, height: 90, border: "2.5px dashed #3b82f6", borderRadius: "50%", background: "rgba(59,130,246,0.12)" }} />
                  <div style={{ position: "absolute", top: "35%", left: "30%", width: 24, height: 24, background: "linear-gradient(135deg, #22c55e, #16a34a)", borderRadius: "50% 50% 50% 0", transform: "rotate(-45deg)", boxShadow: "0 2px 8px rgba(34,197,94,0.4)", border: "2px solid #fff" }} />
                  {/* Legend */}
                  <div style={{ position: "absolute", bottom: 8, left: 8, display: "flex", gap: 6 }}>
                    <div style={{ background: "rgba(255,255,255,0.95)", padding: "4px 8px", borderRadius: 5, fontSize: 9, color: "#16a34a", fontWeight: 600, display: "flex", alignItems: "center", gap: 3, border: "1px solid #dcfce7" }}>
                      <div style={{ width: 6, height: 6, background: "#22c55e", borderRadius: "50%" }} /> Dealership
                    </div>
                    <div style={{ background: "rgba(255,255,255,0.95)", padding: "4px 8px", borderRadius: 5, fontSize: 9, color: "#1d4ed8", fontWeight: 600, display: "flex", alignItems: "center", gap: 3, border: "1px solid #dbeafe" }}>
                      <div style={{ width: 6, height: 6, background: "#3b82f6", borderRadius: "50%" }} /> Golf Course
                    </div>
                  </div>
                </div>

                {/* Zone list header */}
                <div style={{ padding: "10px 16px", borderBottom: "1px solid #e2e8f0", display: "flex", justifyContent: "space-between", alignItems: "center", background: "#f8fafc" }}>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "#475569" }}>ACTIVE ZONES</span>
                  <button onClick={() => setShowAddZone(true)} style={{ background: "linear-gradient(135deg, #22c55e, #16a34a)", color: "#fff", border: "none", padding: "6px 12px", borderRadius: 8, fontSize: 11, fontWeight: 600, cursor: "pointer", boxShadow: "0 2px 6px rgba(34,197,94,0.3)", display: "flex", alignItems: "center", gap: 4 }}>
                    <Plus size={12} /> Add Zone
                  </button>
                </div>

                {/* Zone 1 – Dealership */}
                <div style={{ padding: "14px 16px", borderBottom: "1px solid #f1f5f9" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 38, height: 38, background: "linear-gradient(135deg, #dcfce7, #bbf7d0)", border: "2px solid #22c55e", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Building2 size={16} color="#16a34a" />
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, color: "#0f172a", fontSize: 14 }}>Dealership Property</div>
                        <div style={{ fontSize: 11, color: "#64748b" }}>500 ft radius • Primary</div>
                      </div>
                    </div>
                    <div onClick={() => toggleZone("dealership")} style={{ width: 44, height: 24, background: zones.find(z => z.id === "dealership")?.enabled ? "#22c55e" : "#cbd5e1", borderRadius: 12, position: "relative", cursor: "pointer", transition: "background 0.2s" }}>
                      <div style={{ position: "absolute", top: 2, right: zones.find(z => z.id === "dealership")?.enabled ? 2 : "auto", left: zones.find(z => z.id === "dealership")?.enabled ? "auto" : 2, width: 20, height: 20, background: "#fff", borderRadius: "50%", boxShadow: "0 1px 3px rgba(0,0,0,0.2)", transition: "all 0.2s" }} />
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    <span style={{ fontSize: 10, background: "#dcfce7", color: "#166534", padding: "4px 8px", borderRadius: 5, fontWeight: 500, display: "flex", alignItems: "center", gap: 3 }}><Bell size={10} /> Exit alerts</span>
                    <span style={{ fontSize: 10, background: "#fef3c7", color: "#92400e", padding: "4px 8px", borderRadius: 5, fontWeight: 500, display: "flex", alignItems: "center", gap: 3 }}><Volume2 size={10} /> Siren enabled</span>
                  </div>
                </div>

                {/* Zone 2 – Golf Course */}
                <div style={{ padding: "14px 16px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                      <div style={{ width: 38, height: 38, background: "linear-gradient(135deg, #dbeafe, #bfdbfe)", border: "2px solid #3b82f6", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Flag size={16} color="#1d4ed8" />
                      </div>
                      <div>
                        <div style={{ fontWeight: 600, color: "#0f172a", fontSize: 14 }}>Golf Course Partner</div>
                        <div style={{ fontSize: 11, color: "#64748b" }}>1 mile radius • Secondary</div>
                      </div>
                    </div>
                    <div onClick={() => toggleZone("golf-course")} style={{ width: 44, height: 24, background: zones.find(z => z.id === "golf-course")?.enabled ? "#22c55e" : "#cbd5e1", borderRadius: 12, position: "relative", cursor: "pointer", transition: "background 0.2s" }}>
                      <div style={{ position: "absolute", top: 2, right: zones.find(z => z.id === "golf-course")?.enabled ? 2 : "auto", left: zones.find(z => z.id === "golf-course")?.enabled ? "auto" : 2, width: 20, height: 20, background: "#fff", borderRadius: "50%", boxShadow: "0 1px 3px rgba(0,0,0,0.2)", transition: "all 0.2s" }} />
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: 6 }}>
                    <span style={{ fontSize: 10, background: "#dbeafe", color: "#1e40af", padding: "4px 8px", borderRadius: 5, fontWeight: 500, display: "flex", alignItems: "center", gap: 3 }}><Bell size={10} /> Exit alerts</span>
                  </div>
                </div>
              </div>

              {/* ── LONG TERM STORAGE ── */}
              <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, marginBottom: 16, overflow: "hidden" }}>
                {/* Indigo gradient header */}
                <div style={{ padding: "14px 16px", background: "linear-gradient(135deg, #e0e7ff, #c7d2fe)", borderBottom: "1px solid #c7d2fe", display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 36, height: 36, background: "#fff", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <BatteryCharging size={18} color="#4f46e5" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 15, fontWeight: 600, color: "#3730a3" }}>Long Term Storage</div>
                    <div style={{ fontSize: 11, color: "#4338ca" }}>Default settings when storage mode enabled</div>
                  </div>
                </div>

                {/* Interval pill selector */}
                <div style={{ padding: "14px 16px", borderBottom: "1px solid #f1f5f9" }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: "#64748b", marginBottom: 10 }}>LOCATION CHECK-IN INTERVAL</div>
                  <div style={{ display: "flex", gap: 6 }}>
                    {["14", "30", "45", "60"].map(d => (
                      <div key={d} onClick={() => setStorageInterval(d)} style={{ flex: 1, padding: "12px 8px", background: storageInterval === d ? "#4f46e5" : "#f1f5f9", borderRadius: 10, textAlign: "center", cursor: "pointer", fontSize: 12, fontWeight: 600, color: storageInterval === d ? "#fff" : "#64748b", transition: "all 0.15s" }}>
                        {d} days
                      </div>
                    ))}
                  </div>
                </div>

                {/* Info banner */}
                <div style={{ padding: "12px 16px", background: "#eff6ff", borderBottom: "1px solid #f1f5f9" }}>
                  <div style={{ display: "flex", gap: 10 }}>
                    <Info size={16} color="#3b82f6" style={{ flexShrink: 0, marginTop: 1 }} />
                    <div style={{ fontSize: 12, color: "#1e40af", lineHeight: 1.4 }}>
                      Storage mode extends tracker battery life by reducing location check-ins. <strong>Motion detection stays active</strong> — you&apos;ll still be alerted immediately if the cart moves.
                    </div>
                  </div>
                </div>

                {/* Motion alerts toggle */}
                <div style={{ padding: "14px 16px" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 500, color: "#0f172a" }}>Motion alerts in storage</div>
                      <div style={{ fontSize: 11, color: "#64748b" }}>Get notified if cart moves while in storage</div>
                    </div>
                    <div onClick={() => setMotionAlerts(!motionAlerts)} style={{ width: 44, height: 24, background: motionAlerts ? "#22c55e" : "#cbd5e1", borderRadius: 12, position: "relative", cursor: "pointer", transition: "background 0.2s" }}>
                      <div style={{ position: "absolute", top: 2, right: motionAlerts ? 2 : "auto", left: motionAlerts ? "auto" : 2, width: 20, height: 20, background: "#fff", borderRadius: "50%", boxShadow: "0 1px 3px rgba(0,0,0,0.2)", transition: "all 0.2s" }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* ── AFTER HOURS BEHAVIOR ── */}
              <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, marginBottom: 16, overflow: "hidden" }}>
                {/* Amber gradient header */}
                <div style={{ padding: "14px 16px", background: "linear-gradient(135deg, #fef3c7, #fde68a)", borderBottom: "1px solid #fde68a", display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 36, height: 36, background: "#fff", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Moon size={18} color="#d97706" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 15, fontWeight: 600, color: "#92400e" }}>After Hours Behavior</div>
                    <div style={{ fontSize: 11, color: "#b45309" }}>What happens outside business hours</div>
                  </div>
                </div>

                {/* Hours display */}
                <div style={{ padding: "12px 16px", borderBottom: "1px solid #f1f5f9", background: "#fffbeb" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <Clock size={14} color="#d97706" />
                    <span style={{ fontSize: 13, color: "#92400e" }}>After hours: <strong>6:00 PM – 8:00 AM</strong></span>
                    <button style={{ marginLeft: "auto", background: "none", border: "none", color: "#d97706", fontSize: 12, fontWeight: 600, cursor: "pointer" }}>Edit Hours</button>
                  </div>
                </div>

                {/* Action toggles */}
                <div style={{ padding: "14px 16px", borderBottom: "1px solid #f1f5f9" }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: "#64748b", marginBottom: 12 }}>WHEN CART MOVES AFTER HOURS</div>
                  {[
                    { key: "autoImmobilize" as const, icon: <Lock size={14} color="#dc2626" />, iconBg: "#fee2e2", label: "Auto-immobilize cart", on: false },
                    { key: "siren" as const, icon: <BellRing size={14} color="#d97706" />, iconBg: "#fef3c7", label: "Trigger siren alarm", on: false },
                    { key: "push" as const, icon: <Smartphone size={14} color="#2563eb" />, iconBg: "#dbeafe", label: "Send push notification", on: true },
                    { key: "email" as const, icon: <Mail size={14} color="#16a34a" />, iconBg: "#dcfce7", label: "Send email alert", on: true },
                  ].map((item, i) => (
                    <div key={item.key} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: i < 3 ? 12 : 0 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{ width: 32, height: 32, background: item.iconBg, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>{item.icon}</div>
                        <span style={{ fontSize: 14, color: "#0f172a" }}>{item.label}</span>
                      </div>
                      <div onClick={() => setAfterHours(p => ({ ...p, [item.key]: !p[item.key] }))} style={{ width: 44, height: 24, background: afterHours[item.key] ? "#22c55e" : "#cbd5e1", borderRadius: 12, position: "relative", cursor: "pointer", transition: "background 0.2s" }}>
                        <div style={{ position: "absolute", top: 2, right: afterHours[item.key] ? 2 : "auto", left: afterHours[item.key] ? "auto" : 2, width: 20, height: 20, background: "#fff", borderRadius: "50%", boxShadow: "0 1px 3px rgba(0,0,0,0.2)", transition: "all 0.2s" }} />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Exempt carts */}
                <div style={{ padding: "14px 16px" }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: "#64748b", marginBottom: 4 }}>EXEMPT FROM AFTER HOURS RULES</div>
                  <div style={{ fontSize: 12, color: "#64748b", marginBottom: 10 }}>These carts won&apos;t trigger after-hours alerts</div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {exemptSelected.map(cart => (
                      <span key={cart} style={{ background: "#f1f5f9", color: "#475569", padding: "6px 10px", borderRadius: 8, fontSize: 11, fontWeight: 500, display: "flex", alignItems: "center", gap: 4, fontFamily: "monospace" }}>
                        {cart}
                        <X size={12} style={{ cursor: "pointer" }} onClick={() => setExemptSelected(p => p.filter(c => c !== cart))} />
                      </span>
                    ))}
                    <button onClick={() => setShowExemptModal(true)} style={{ background: "none", border: "2px dashed #cbd5e1", color: "#64748b", padding: "6px 10px", borderRadius: 8, fontSize: 12, fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", gap: 4 }}>
                      <Plus size={12} /> Add Cart
                    </button>
                  </div>
                </div>
              </div>

              {/* ── WIFI CONFIGURATION ── */}
              <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, marginBottom: 16, overflow: "hidden" }}>
                {/* Purple gradient header */}
                <div style={{ padding: "14px 16px", background: "linear-gradient(135deg, #f3e8ff, #e9d5ff)", borderBottom: "1px solid #e9d5ff", display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 36, height: 36, background: "#fff", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Wifi size={18} color="#7c3aed" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 15, fontWeight: 600, color: "#5b21b6" }}>WiFi Configuration</div>
                    <div style={{ fontSize: 11, color: "#6d28d9" }}>Default network settings for fleet trackers</div>
                  </div>
                </div>

                {/* Enable toggle */}
                <div style={{ padding: "14px 16px", borderBottom: "1px solid #f1f5f9" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 500, color: "#0f172a" }}>Enable WiFi Connectivity</div>
                      <div style={{ fontSize: 11, color: "#64748b" }}>Allow trackers to connect via WiFi when available</div>
                    </div>
                    <div onClick={() => setWifiEnabled(!wifiEnabled)} style={{ width: 44, height: 24, background: wifiEnabled ? "#22c55e" : "#cbd5e1", borderRadius: 12, position: "relative", cursor: "pointer", transition: "background 0.2s" }}>
                      <div style={{ position: "absolute", top: 2, right: wifiEnabled ? 2 : "auto", left: wifiEnabled ? "auto" : 2, width: 20, height: 20, background: "#fff", borderRadius: "50%", boxShadow: "0 1px 3px rgba(0,0,0,0.2)", transition: "all 0.2s" }} />
                    </div>
                  </div>
                </div>

                {/* Info banner */}
                <div style={{ padding: "12px 16px", background: "#faf5ff", borderBottom: "1px solid #f1f5f9" }}>
                  <div style={{ display: "flex", gap: 10 }}>
                    <Info size={16} color="#7c3aed" style={{ flexShrink: 0, marginTop: 1 }} />
                    <div style={{ fontSize: 12, color: "#5b21b6", lineHeight: 1.4 }}>
                      WiFi connectivity allows faster data sync and OTA updates when trackers are in range. <strong>Cellular remains primary</strong> for location tracking.
                    </div>
                  </div>
                </div>

                {/* Saved Networks */}
                <div style={{ padding: "14px 16px" }}>
                  <div style={{ fontSize: 12, fontWeight: 600, color: "#64748b", marginBottom: 10 }}>SAVED NETWORKS</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 12 }}>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: 12, background: "#f8fafc", borderRadius: 10, border: "1px solid #e2e8f0" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{ width: 32, height: 32, background: "#f3e8ff", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}><Wifi size={14} color="#7c3aed" /></div>
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 500, color: "#0f172a" }}>Dealership-Main</div>
                          <div style={{ fontSize: 11, color: "#22c55e" }}>Default Network</div>
                        </div>
                      </div>
                      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                        <span style={{ fontSize: 10, background: "#dcfce7", color: "#166534", padding: "3px 8px", borderRadius: 6, fontWeight: 500 }}>Primary</span>
                        <MoreVertical size={16} color="#94a3b8" style={{ cursor: "pointer" }} />
                      </div>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: 12, background: "#f8fafc", borderRadius: 10, border: "1px solid #e2e8f0" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{ width: 32, height: 32, background: "#f1f5f9", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}><Wifi size={14} color="#64748b" /></div>
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 500, color: "#0f172a" }}>ServiceBay-WiFi</div>
                          <div style={{ fontSize: 11, color: "#64748b" }}>Backup Network</div>
                        </div>
                      </div>
                      <MoreVertical size={16} color="#94a3b8" style={{ cursor: "pointer" }} />
                    </div>
                  </div>
                  <button style={{ width: "100%", padding: 12, background: "#f8fafc", border: "2px dashed #cbd5e1", borderRadius: 10, color: "#64748b", fontSize: 13, fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                    <Plus size={14} /> Add Fleet WiFi Network
                  </button>
                </div>

                {/* Auto-push section */}
                <div style={{ padding: "14px 16px", borderTop: "1px solid #f1f5f9", background: "#faf5ff" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 500, color: "#0f172a" }}>Auto-Push to New Carts</div>
                      <div style={{ fontSize: 11, color: "#64748b" }}>Apply WiFi settings to newly added fleet carts</div>
                    </div>
                    <div onClick={() => setAutoPushWifi(!autoPushWifi)} style={{ width: 44, height: 24, background: autoPushWifi ? "#22c55e" : "#cbd5e1", borderRadius: 12, position: "relative", cursor: "pointer", transition: "background 0.2s" }}>
                      <div style={{ position: "absolute", top: 2, right: autoPushWifi ? 2 : "auto", left: autoPushWifi ? "auto" : 2, width: 20, height: 20, background: "#fff", borderRadius: "50%", boxShadow: "0 1px 3px rgba(0,0,0,0.2)", transition: "all 0.2s" }} />
                    </div>
                  </div>
                </div>
              </div>

              {/* ── GEOFENCE BREACH ACTIONS ── */}
              <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, marginBottom: 16, overflow: "hidden" }}>
                {/* Red gradient header */}
                <div style={{ padding: "14px 16px", background: "linear-gradient(135deg, #fee2e2, #fecaca)", borderBottom: "1px solid #fecaca", display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 36, height: 36, background: "#fff", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <AlertTriangle size={18} color="#dc2626" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 15, fontWeight: 600, color: "#991b1b" }}>Geofence Breach Actions</div>
                    <div style={{ fontSize: 11, color: "#b91c1c" }}>When any cart leaves safe zone</div>
                  </div>
                </div>

                <div style={{ padding: "14px 16px" }}>
                  {[
                    { key: "immobilize" as const, icon: <Lock size={14} color="#dc2626" />, iconBg: "#fee2e2", label: "Auto-immobilize" },
                    { key: "recovery" as const, icon: <Radar size={14} color="#7c3aed" />, iconBg: "#ede9fe", label: "Enable recovery mode" },
                    { key: "pushEmail" as const, icon: <Smartphone size={14} color="#2563eb" />, iconBg: "#dbeafe", label: "Push + Email alert" },
                  ].map((item, i) => (
                    <div key={item.key} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: i < 2 ? 12 : 0 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{ width: 32, height: 32, background: item.iconBg, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>{item.icon}</div>
                        <span style={{ fontSize: 14, color: "#0f172a" }}>{item.label}</span>
                      </div>
                      <div onClick={() => setGeofenceBreach(p => ({ ...p, [item.key]: !p[item.key] }))} style={{ width: 44, height: 24, background: geofenceBreach[item.key] ? "#22c55e" : "#cbd5e1", borderRadius: 12, position: "relative", cursor: "pointer", transition: "background 0.2s" }}>
                        <div style={{ position: "absolute", top: 2, right: geofenceBreach[item.key] ? 2 : "auto", left: geofenceBreach[item.key] ? "auto" : 2, width: 20, height: 20, background: "#fff", borderRadius: "50%", boxShadow: "0 1px 3px rgba(0,0,0,0.2)", transition: "all 0.2s" }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Save Button */}
              <button onClick={handleSave} style={{ width: "100%", padding: 16, background: "linear-gradient(135deg, #4f46e5, #4338ca)", border: "none", borderRadius: 14, color: "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, boxShadow: "0 4px 16px rgba(79,70,229,0.3)" }}>
                <Check size={18} /> {saved ? "✓ Saved!" : "Save Fleet Settings"}
              </button>

              {/* ══ ADD ZONE MODAL ══ */}
              {showAddZone && (
                <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }} onClick={e => { if (e.target === e.currentTarget) setShowAddZone(false); }}>
                  <div style={{ background: "#f8fafc", borderRadius: 20, width: "100%", maxWidth: 480, maxHeight: "90vh", overflow: "hidden", display: "flex", flexDirection: "column", boxShadow: "0 25px 60px rgba(0,0,0,0.3)" }}>
                    {/* Modal header */}
                    <div style={{ padding: "16px 20px", display: "flex", alignItems: "center", gap: 12, background: "#fff", borderBottom: "1px solid #e2e8f0" }}>
                      <button onClick={() => setShowAddZone(false)} style={{ background: "#fff", border: "1px solid #e2e8f0", color: "#0f172a", width: 36, height: 36, borderRadius: 10, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <ChevronRight size={18} style={{ transform: "rotate(180deg)" }} />
                      </button>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 18, fontWeight: 700, color: "#0f172a" }}>Add Safe Zone</div>
                        <div style={{ fontSize: 12, color: "#64748b" }}>Create geofence boundary</div>
                      </div>
                      <div style={{ width: 40, height: 40, background: "linear-gradient(135deg, #dcfce7, #bbf7d0)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <MapPin size={18} color="#16a34a" />
                      </div>
                    </div>

                    {/* Modal body */}
                    <div style={{ overflowY: "auto", padding: 16, flex: 1 }}>
                      {/* Map preview */}
                      <div style={{ background: "#e2e8f0", borderRadius: 16, height: 180, marginBottom: 16, position: "relative", overflow: "hidden" }}>
                        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, #cbd5e1 25%, transparent 25%), linear-gradient(-135deg, #cbd5e1 25%, transparent 25%), linear-gradient(45deg, #cbd5e1 25%, transparent 25%), linear-gradient(-45deg, #cbd5e1 25%, transparent 25%)", backgroundSize: "20px 20px", backgroundPosition: "0 0, 10px 0, 10px -10px, 0px 10px", opacity: 0.3 }} />
                        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 120, height: 120, border: "3px solid #22c55e", borderRadius: "50%", background: "rgba(34,197,94,0.15)" }} />
                        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", width: 12, height: 12, background: "#22c55e", borderRadius: "50%", border: "3px solid #fff", boxShadow: "0 2px 8px rgba(0,0,0,0.3)" }} />
                        <div style={{ position: "absolute", bottom: 12, right: 12, display: "flex", flexDirection: "column", gap: 4 }}>
                          <button style={{ width: 32, height: 32, background: "#fff", border: "1px solid #e2e8f0", borderRadius: 8, cursor: "pointer", fontSize: 18, color: "#475569", display: "flex", alignItems: "center", justifyContent: "center" }}>+</button>
                          <button style={{ width: 32, height: 32, background: "#fff", border: "1px solid #e2e8f0", borderRadius: 8, cursor: "pointer", fontSize: 18, color: "#475569", display: "flex", alignItems: "center", justifyContent: "center" }}>−</button>
                        </div>
                        <div style={{ position: "absolute", top: 12, left: 12, background: "#fff", padding: "6px 10px", borderRadius: 8, fontSize: 11, color: "#64748b", boxShadow: "0 2px 8px rgba(0,0,0,0.1)", display: "flex", alignItems: "center", gap: 4 }}>
                          ✥ Drag to adjust
                        </div>
                      </div>

                      {/* Zone Name */}
                      <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 14, padding: 16, marginBottom: 12 }}>
                        <label style={{ fontSize: 12, fontWeight: 600, color: "#64748b", display: "block", marginBottom: 8 }}>ZONE NAME</label>
                        <input type="text" placeholder="e.g., Dealership, Golf Course, Storage Lot" value={zoneName} onChange={e => setZoneName(e.target.value)} style={{ width: "100%", padding: "12px 14px", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 10, fontSize: 14, color: "#0f172a", boxSizing: "border-box" }} />
                      </div>

                      {/* Location */}
                      <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 14, padding: 16, marginBottom: 12 }}>
                        <label style={{ fontSize: 12, fontWeight: 600, color: "#64748b", display: "block", marginBottom: 8 }}>LOCATION</label>
                        <div style={{ display: "flex", gap: 8 }}>
                          <input type="text" placeholder="Enter address or coordinates" value={zoneAddress} onChange={e => setZoneAddress(e.target.value)} style={{ flex: 1, padding: "12px 14px", background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 10, fontSize: 14, color: "#0f172a" }} />
                          <button style={{ width: 44, height: 44, background: "#3b82f6", border: "none", borderRadius: 10, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                            <Locate size={18} color="#fff" />
                          </button>
                        </div>
                      </div>

                      {/* Radius slider */}
                      <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 14, padding: 16, marginBottom: 12 }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
                          <label style={{ fontSize: 12, fontWeight: 600, color: "#64748b" }}>ZONE RADIUS</label>
                          <span style={{ fontSize: 14, fontWeight: 700, color: "#16a34a" }}>{zoneRadius >= 5280 ? "1 mile" : `${zoneRadius} ft`}</span>
                        </div>
                        <input type="range" min={100} max={5280} value={zoneRadius} onChange={e => setZoneRadius(Number(e.target.value))} style={{ width: "100%", accentColor: "#22c55e" }} />
                        <div style={{ display: "flex", justifyContent: "space-between", marginTop: 6 }}>
                          <span style={{ fontSize: 11, color: "#94a3b8" }}>100 ft</span>
                          <span style={{ fontSize: 11, color: "#94a3b8" }}>1 mile</span>
                        </div>
                      </div>

                      {/* Zone Icon */}
                      <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 14, padding: 16, marginBottom: 12 }}>
                        <label style={{ fontSize: 12, fontWeight: 600, color: "#64748b", display: "block", marginBottom: 12 }}>ZONE ICON</label>
                        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                          {[<Building2 size={20} />, <Flag size={20} />, <Warehouse size={20} />, <Car size={20} />, <Store size={20} />, <MapPin size={20} />].map((icon, i) => (
                            <div key={i} onClick={() => setZoneIcon(i)} style={{ width: 44, height: 44, background: zoneIcon === i ? "linear-gradient(135deg, #dcfce7, #bbf7d0)" : "#f8fafc", border: `2px solid ${zoneIcon === i ? "#22c55e" : "#e2e8f0"}`, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: zoneIcon === i ? "#16a34a" : "#64748b", transition: "all 0.15s" }}>
                              {icon}
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Zone Color */}
                      <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 14, padding: 16, marginBottom: 12 }}>
                        <label style={{ fontSize: 12, fontWeight: 600, color: "#64748b", display: "block", marginBottom: 12 }}>ZONE COLOR</label>
                        <div style={{ display: "flex", gap: 10 }}>
                          {["#22c55e", "#3b82f6", "#8b5cf6", "#f59e0b", "#ef4444"].map((color, i) => (
                            <div key={i} onClick={() => setZoneColor(i)} style={{ width: 36, height: 36, background: color, borderRadius: "50%", cursor: "pointer", border: `2px solid ${zoneColor === i ? "#0f172a" : "transparent"}`, transition: "border 0.15s" }} />
                          ))}
                        </div>
                      </div>

                      {/* Alert settings */}
                      <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 14, overflow: "hidden", marginBottom: 16 }}>
                        <div style={{ padding: "14px 16px", background: "#f8fafc", borderBottom: "1px solid #e2e8f0" }}>
                          <span style={{ fontSize: 12, fontWeight: 600, color: "#64748b" }}>ALERT WHEN CART LEAVES ZONE</span>
                        </div>
                        {[
                          { key: "push" as const, label: "Push notification" },
                          { key: "email" as const, label: "Email alert" },
                          { key: "immobilize" as const, label: "Auto-immobilize on breach" },
                          { key: "siren" as const, label: "Trigger siren on breach", icon: <div style={{ width: 28, height: 28, background: "linear-gradient(135deg, #fef3c7, #fde68a)", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center" }}><Volume2 size={14} color="#d97706" /></div> },
                        ].map((item, i) => (
                          <div key={item.key} style={{ padding: "12px 16px", borderBottom: i < 3 ? "1px solid #f1f5f9" : "none", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                              {item.icon}
                              <span style={{ fontSize: 14, color: "#0f172a" }}>{item.label}</span>
                            </div>
                            <div onClick={() => setZoneAlerts(p => ({ ...p, [item.key]: !p[item.key] }))} style={{ width: 44, height: 24, background: zoneAlerts[item.key] ? "#22c55e" : "#cbd5e1", borderRadius: 12, position: "relative", cursor: "pointer", transition: "background 0.2s" }}>
                              <div style={{ position: "absolute", top: 2, right: zoneAlerts[item.key] ? 2 : "auto", left: zoneAlerts[item.key] ? "auto" : 2, width: 20, height: 20, background: "#fff", borderRadius: "50%", boxShadow: "0 1px 3px rgba(0,0,0,0.2)", transition: "all 0.2s" }} />
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Create button */}
                      <button onClick={() => { setShowAddZone(false); setZoneName(""); handleSave(); }} style={{ width: "100%", padding: 16, background: "linear-gradient(135deg, #22c55e, #16a34a)", border: "none", borderRadius: 14, color: "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, boxShadow: "0 4px 16px rgba(34,197,94,0.3)" }}>
                        <Check size={18} /> Create Safe Zone
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* ══ ADD EXEMPT CART MODAL ══ */}
              {showExemptModal && (
                <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 9999, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }} onClick={e => { if (e.target === e.currentTarget) setShowExemptModal(false); }}>
                  <div style={{ background: "#f8fafc", borderRadius: 20, width: "100%", maxWidth: 440, maxHeight: "85vh", overflow: "hidden", display: "flex", flexDirection: "column", boxShadow: "0 25px 60px rgba(0,0,0,0.3)" }}>
                    {/* Header */}
                    <div style={{ padding: "16px 20px", display: "flex", alignItems: "center", gap: 12, background: "#fff", borderBottom: "1px solid #e2e8f0" }}>
                      <button onClick={() => setShowExemptModal(false)} style={{ background: "#fff", border: "1px solid #e2e8f0", color: "#0f172a", width: 36, height: 36, borderRadius: 10, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <ChevronRight size={18} style={{ transform: "rotate(180deg)" }} />
                      </button>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 18, fontWeight: 700, color: "#0f172a" }}>Exempt Carts</div>
                        <div style={{ fontSize: 12, color: "#64748b" }}>Select carts to exempt from after-hours rules</div>
                      </div>
                    </div>

                    <div style={{ overflowY: "auto", padding: 16, flex: 1 }}>
                      {/* Info banner */}
                      <div style={{ background: "#fef3c7", border: "1px solid #fde68a", borderRadius: 12, padding: "12px 14px", marginBottom: 16 }}>
                        <div style={{ display: "flex", gap: 10 }}>
                          <Info size={16} color="#d97706" style={{ flexShrink: 0, marginTop: 1 }} />
                          <div style={{ fontSize: 12, color: "#92400e", lineHeight: 1.4 }}>Exempt carts can operate after business hours without triggering alerts or automatic actions.</div>
                        </div>
                      </div>

                      {/* Search */}
                      <div style={{ position: "relative", marginBottom: 16 }}>
                        <Search size={16} color="#94a3b8" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }} />
                        <input type="text" placeholder="Search fleet carts..." value={exemptSearch} onChange={e => setExemptSearch(e.target.value)} style={{ width: "100%", padding: "12px 14px 12px 42px", background: "#fff", border: "1px solid #e2e8f0", borderRadius: 12, fontSize: 14, color: "#0f172a", boxSizing: "border-box" }} />
                      </div>

                      {/* Cart List */}
                      <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 14, overflow: "hidden", marginBottom: 16 }}>
                        <div style={{ padding: "10px 16px", background: "#f8fafc", borderBottom: "1px solid #e2e8f0" }}>
                          <span style={{ fontSize: 11, fontWeight: 600, color: "#64748b" }}>SELECT CARTS TO EXEMPT</span>
                        </div>
                        {[
                          { id: "CC24-78432", label: "Rental Cart #1", sub: "Club Car Tempo 2024", serial: "S/N: CC24-78432 • VIN: 1CC24T789012345", initials: "R1", avatarBg: "#dbeafe", avatarColor: "#2563eb" },
                          { id: "CC24-91205", label: "Demo - Onward", sub: "Club Car Onward 2024", serial: "S/N: CC24-91205", initials: "D1", avatarBg: "#fef3c7", avatarColor: "#d97706" },
                          { id: "EZ24-55891", label: "Rental Cart #2", sub: "E-Z-GO RXV 2024", serial: "S/N: EZ24-55891 • VIN: 4EZ24R558910001", initials: "R2", avatarBg: "#dbeafe", avatarColor: "#2563eb" },
                          { id: "CC24-78501", label: "Demo - Tempo", sub: "Club Car Tempo 2024", serial: "S/N: CC24-78501", initials: "D2", avatarBg: "#fef3c7", avatarColor: "#d97706" },
                          { id: "YM22-34219", label: "Shop Cart", sub: "Yamaha Drive2 2022", serial: "S/N: YM22-34219", initials: "SH", avatarBg: "#f1f5f9", avatarColor: "#64748b" },
                        ].filter(c => !exemptSearch || c.label.toLowerCase().includes(exemptSearch.toLowerCase()) || c.id.toLowerCase().includes(exemptSearch.toLowerCase())).map((cart, i, arr) => {
                          const isExempt = exemptSelected.includes(cart.id);
                          return (
                            <div key={cart.id} onClick={() => setExemptSelected(p => isExempt ? p.filter(c => c !== cart.id) : [...p, cart.id])} style={{ padding: "12px 16px", borderBottom: i < arr.length - 1 ? "1px solid #f1f5f9" : "none", display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }}>
                              <div style={{ width: 20, height: 20, background: isExempt ? "#22c55e" : "#e2e8f0", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "background 0.15s" }}>
                                {isExempt && <Check size={14} color="#fff" />}
                              </div>
                              <div style={{ width: 40, height: 40, background: `linear-gradient(135deg, ${cart.avatarBg}, ${cart.avatarBg})`, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 12, color: cart.avatarColor, flexShrink: 0 }}>{cart.initials}</div>
                              <div style={{ flex: 1 }}>
                                <div style={{ fontSize: 14, fontWeight: 600, color: "#0f172a" }}>{cart.label}</div>
                                <div style={{ fontSize: 11, color: "#64748b" }}>{cart.sub}</div>
                                <div style={{ fontSize: 11, color: "#64748b", fontFamily: "monospace" }}>{cart.serial}</div>
                              </div>
                              {isExempt && <span style={{ background: "#dcfce7", color: "#16a34a", fontSize: 10, padding: "4px 8px", borderRadius: 6, fontWeight: 600 }}>EXEMPT</span>}
                            </div>
                          );
                        })}
                      </div>

                      <button onClick={() => setShowExemptModal(false)} style={{ width: "100%", padding: 16, background: "linear-gradient(135deg, #4f46e5, #4338ca)", border: "none", borderRadius: 14, color: "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, boxShadow: "0 4px 16px rgba(79,70,229,0.3)" }}>
                        <Check size={18} /> Save Changes
                      </button>
                    </div>
                  </div>
                </div>
              )}

            </div>
          )}

          {/* ════ CART CATALOG ════ */}
          {tab === "catalog" && (
            <div>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
                <div>
                  <h2 style={{ fontSize: 18, fontWeight: 600, color: "#0f172a", margin: "0 0 4px" }}>Cart Catalog</h2>
                  <p style={{ fontSize: 13, color: "#64748b", margin: 0 }}>Manage the brands and models you sell or service</p>
                </div>
                <button style={{ padding: "10px 18px", background: "linear-gradient(135deg, #0d9488, #0f766e)", border: "none", borderRadius: 10, color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}><Plus size={16} /> Add Brand</button>
              </div>
              <div style={{ background: "linear-gradient(135deg, #dbeafe, #bfdbfe)", border: "1px solid #93c5fd", borderRadius: 12, padding: "14px 16px", marginBottom: 20, display: "flex", alignItems: "flex-start", gap: 12 }}>
                <Info size={20} color="#2563eb" style={{ flexShrink: 0, marginTop: 1 }} />
                <div style={{ fontSize: 13, color: "#1e40af", lineHeight: 1.5 }}>Add the brands and models you sell or service. These will appear in your install flow dropdowns. Select year ranges to bulk-add multiple years at once.</div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 20 }}>
                {BRANDS.map(brand => (
                  <div key={brand.name} style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, overflow: "hidden" }}>
                    <div style={{ padding: "16px 18px", borderBottom: "1px solid #f1f5f9", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{ width: 44, height: 44, background: `linear-gradient(135deg, ${brand.color}, ${brand.borderColor}30)`, border: `2px solid ${brand.borderColor}`, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>🚗</div>
                        <div>
                          <div style={{ fontSize: 16, fontWeight: 600, color: "#0f172a" }}>{brand.name}</div>
                          <div style={{ fontSize: 12, color: "#64748b" }}>{brand.count} models</div>
                        </div>
                      </div>
                      <button style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 8, padding: "8px 12px", cursor: "pointer", display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: "#475569", fontWeight: 500 }}><Plus size={14} /> Model</button>
                    </div>
                    <div style={{ maxHeight: 260, overflowY: "auto" }}>
                      {brand.models.map((m, i) => (
                        <div key={i} style={{ padding: "12px 18px", borderBottom: i < brand.models.length - 1 ? "1px solid #f1f5f9" : "none", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                          <div>
                            <div style={{ fontSize: 14, fontWeight: 500, color: "#0f172a" }}>{m.name}</div>
                            <div style={{ display: "flex", gap: 6, marginTop: 4, flexWrap: "wrap" }}>
                              {m.types.map(t => <span key={t} style={{ fontSize: 10, background: t === "Lead-Acid" ? "#dcfce7" : t === "Lithium" ? "#dbeafe" : "#fef3c7", color: t === "Lead-Acid" ? "#166534" : t === "Lithium" ? "#1e40af" : "#92400e", padding: "2px 6px", borderRadius: 4, fontWeight: 500 }}>{t}</span>)}
                              <span style={{ fontSize: 10, background: "#f1f5f9", color: "#475569", padding: "2px 6px", borderRadius: 4 }}>{m.years}</span>
                            </div>
                          </div>
                          <button style={{ background: "transparent", border: "none", padding: 6, cursor: "pointer", color: "#94a3b8" }}><Edit2 size={14} /></button>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ════ STAFF & PERMISSIONS ════ */}
          {tab === "staff" && (
            <div>
              {/* Invite Button */}
              <div style={{ marginBottom: 20 }}>
                <button onClick={() => { setInviteEmail(""); setInviteRole("manager"); setInviteOpen(true); }} style={{ width: "100%", padding: 16, background: "linear-gradient(135deg, #3b82f6, #1d4ed8)", border: "none", borderRadius: 14, color: "#fff", fontSize: 15, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
                  <UserPlus size={20} /> Invite Staff Member
                </button>
              </div>

              {/* Team Members */}
              <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, marginBottom: 20, overflow: "hidden" }}>
                <div style={{ padding: "16px 20px", borderBottom: "1px solid #e2e8f0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <h2 style={{ fontSize: 16, fontWeight: 600, color: "#0f172a", margin: 0 }}>Team Members</h2>
                  <span style={{ fontSize: 13, color: "#64748b" }}>4 members</span>
                </div>
                <div style={{ padding: 0 }}>
                  {STAFF_MEMBERS.map((m, i) => (
                    <div key={i} onClick={m.isOwner ? undefined : () => { setStaffModalRole(m.role.toLowerCase()); setStaffModal({ open: true, name: m.name, role: m.role, color: m.avatarBg, initials: m.initials, email: m.email, avatarColor: m.avatarColor }); }} style={{ display: "flex", alignItems: "center", padding: 16, borderBottom: i < STAFF_MEMBERS.length - 1 ? "1px solid #e2e8f0" : "none", cursor: m.isOwner ? "default" : "pointer", transition: "background 0.15s" }} onMouseOver={e => { if (!m.isOwner) (e.currentTarget as HTMLDivElement).style.background = "#f8fafc"; }} onMouseOut={e => { (e.currentTarget as HTMLDivElement).style.background = "transparent"; }}>
                      <div style={{ width: 48, height: 48, background: m.avatarBg, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 16, color: m.avatarColor, marginRight: 14, flexShrink: 0 }}>{m.initials}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 600, fontSize: 15, color: "#0f172a" }}>{m.name}</div>
                        <div style={{ fontSize: 12, color: "#64748b" }}>{m.email}</div>
                      </div>
                      <span style={{ background: m.badgeBg, color: m.badgeColor, padding: "4px 12px", borderRadius: 12, fontSize: 11, fontWeight: 600, marginRight: 10 }}>{m.role}</span>
                      {m.isOwner ? <span style={{ fontSize: 12, color: "#64748b" }}>You</span> : <ChevronRight size={16} color="#94a3b8" />}
                    </div>
                  ))}
                </div>
              </div>

              {/* Pending Invitations */}
              <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, marginBottom: 20, overflow: "hidden" }}>
                <div style={{ padding: "16px 20px", borderBottom: "1px solid #e2e8f0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <h2 style={{ fontSize: 16, fontWeight: 600, color: "#0f172a", margin: 0 }}>Pending Invitations</h2>
                  <span style={{ fontSize: 13, color: "#d97706" }}>1 pending</span>
                </div>
                <div style={{ padding: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", padding: 16 }}>
                    <div style={{ width: 48, height: 48, background: "#fffbeb", border: "2px dashed #f59e0b", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, marginRight: 14, flexShrink: 0 }}>✉️</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 500, fontSize: 14, color: "#0f172a" }}>alex@example.com</div>
                      <div style={{ fontSize: 12, color: "#d97706" }}>Sent Dec 18 · Technician role</div>
                    </div>
                    <button onClick={() => alert("Invitation resent!")} style={{ background: "#f1f5f9", border: "1px solid #e2e8f0", padding: "8px 14px", borderRadius: 8, fontSize: 12, color: "#0f172a", cursor: "pointer", marginRight: 8 }}>Resend</button>
                    <button onClick={() => alert("Cancel invitation?")} style={{ background: "none", border: "none", padding: 8, color: "#ef4444", cursor: "pointer", fontSize: 16 }}>✕</button>
                  </div>
                </div>
              </div>

              {/* Role Permissions */}
              <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, marginBottom: 20, overflow: "hidden" }}>
                <div style={{ padding: "16px 20px", borderBottom: "1px solid #e2e8f0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <h2 style={{ fontSize: 16, fontWeight: 600, color: "#0f172a", margin: 0 }}>Role Permissions</h2>
                  <button onClick={() => alert("Role Permissions Matrix\n\nPermission          Admin   Manager   Tech   View\n─────────────────────────────────────────────────\nView Dashboard        ✓        ✓        ✓       ✓\nView Customers        ✓        ✓        ✓       ✓\nInstall Devices       ✓        ✓        ✓       ✗\nService Requests      ✓        ✓        ✓       ✗\nOrder Inventory       ✓        ✓        ✗       ✗\nCreate Promotions     ✓        ✓        ✗       ✗\nManage Staff          ✓        ✗        ✗       ✗\nAccess Billing        ✗        ✗        ✗       ✗")} style={{ background: "none", border: "none", color: "#3b82f6", fontSize: 13, cursor: "pointer", fontWeight: 500 }}>View All</button>
                </div>
                <div style={{ padding: 0 }}>
                  {[
                    { role: "Admin", bg: "#3b82f6", color: "#fff", desc: "Full access except billing & staff management" },
                    { role: "Manager", bg: "#8b5cf6", color: "#fff", desc: "Manage fleet, customers & service requests" },
                    { role: "Technician", bg: "#f59e0b", color: "#000", desc: "Install devices & handle service requests" },
                    { role: "View Only", bg: "#64748b", color: "#fff", desc: "Can only view dashboard & fleet status" },
                  ].map((r, i) => (
                    <div key={r.role} style={{ padding: "14px 16px", borderBottom: i < 3 ? "1px solid #e2e8f0" : "none" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
                        <span style={{ background: r.bg, color: r.color, padding: "3px 10px", borderRadius: 10, fontSize: 11, fontWeight: 600 }}>{r.role}</span>
                      </div>
                      <div style={{ fontSize: 13, color: "#64748b" }}>{r.desc}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Security Note */}
              <div style={{ marginTop: 16, background: "rgba(139,92,246,0.1)", border: "1px solid rgba(139,92,246,0.3)", borderRadius: 12, padding: 14, display: "flex", gap: 12, alignItems: "flex-start" }}>
                <Shield size={20} color="#8b5cf6" style={{ flexShrink: 0 }} />
                <div>
                  <div style={{ fontWeight: 600, fontSize: 13, marginBottom: 4, color: "#0f172a" }}>Owner-Only Permissions</div>
                  <div style={{ fontSize: 12, color: "#94a3b8" }}>Staff management and billing are restricted to the account owner for security.</div>
                </div>
              </div>
            </div>
          )}

          {/* ════ NOTIFICATIONS ════ */}
          {tab === "notifications" && (
            <div>
              {/* Push Notifications */}
              <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, overflow: "hidden", marginBottom: 20 }}>
                <div style={{ padding: "14px 16px", borderBottom: "1px solid #e2e8f0", display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 38, height: 38, background: "linear-gradient(135deg, #dbeafe, #bfdbfe)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", color: "#2563eb" }}><Smartphone size={18} /></div>
                  <div style={{ flex: 1 }}><span style={{ fontSize: 15, fontWeight: 600, color: "#0f172a" }}>Push Notifications</span></div>
                  <span style={{ fontSize: 11, color: "#22c55e", fontWeight: 500, background: "#dcfce7", padding: "4px 10px", borderRadius: 20 }}>5 enabled</span>
                </div>
                {[
                  { key: "serviceRequests" as const, icon: <Wrench size={18} />, title: "Service Requests", sub: "When customers request service", color: "#d97706", bg: "#fef3c7" },
                  { key: "deviceReturns" as const, icon: <RefreshCw size={18} />, title: "Device Returns", sub: "When a device is returned to you", color: "#db2777", bg: "#fce7f3" },
                  { key: "fleetAlerts" as const, icon: <AlertTriangle size={18} />, title: "Fleet Alerts", sub: "Critical faults in your fleet", color: "#dc2626", bg: "#fee2e2" },
                  { key: "inventoryUpdates" as const, icon: <Package size={18} />, title: "Inventory Updates", sub: "Order shipped, low stock alerts", color: "#7c3aed", bg: "#ddd6fe" },
                  { key: "newCustomer" as const, icon: <UserPlus size={18} />, title: "New Customer Signup", sub: "When a new customer activates", color: "#16a34a", bg: "#dcfce7" },
                ].map((n, i) => (
                  <div key={n.key} style={{ padding: "14px 16px", borderBottom: i < 4 ? "1px solid #f1f5f9" : "none", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{ width: 36, height: 36, background: n.bg, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", color: n.color }}>{n.icon}</div>
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 500, color: "#0f172a" }}>{n.title}</div>
                        <div style={{ fontSize: 11, color: "#64748b" }}>{n.sub}</div>
                      </div>
                    </div>
                    <Toggle on={pushNotifs[n.key]} onToggle={() => setPushNotifs(p => ({ ...p, [n.key]: !p[n.key] }))} />
                  </div>
                ))}
              </div>

              {/* Fleet Monitoring */}
              <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, overflow: "hidden", marginBottom: 20 }}>
                <div style={{ padding: "14px 16px", borderBottom: "1px solid #e2e8f0", display: "flex", alignItems: "center", gap: 10, justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 38, height: 38, background: "linear-gradient(135deg, #dcfce7, #bbf7d0)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", color: "#16a34a" }}><Car size={18} /></div>
                    <span style={{ fontSize: 15, fontWeight: 600, color: "#0f172a" }}>Fleet Monitoring</span>
                  </div>
                  <span style={{ fontSize: 11, color: "#3b82f6", fontWeight: 500, background: "#eff6ff", padding: "4px 10px", borderRadius: 20 }}>My Fleet Only</span>
                </div>
                {[
                  { key: "safeZone" as const, icon: <MapPin size={18} />, title: "Safezone Alerts", sub: "When cart leaves dealership geofence", color: "#d97706", bg: "#fef3c7" },
                  { key: "lowBattery" as const, icon: <BatteryLow size={18} />, title: "Low Battery", sub: "When battery drops below 20%", color: "#dc2626", bg: "#fee2e2" },
                  { key: "afterHours" as const, icon: <Moon size={18} />, title: "After Hours Movement", sub: "Cart moves outside business hours", color: "#4f46e5", bg: "#e0e7ff" },
                  { key: "speedAlert" as const, icon: <Gauge size={18} />, title: "Speed Alert", sub: "Cart exceeds speed limit", color: "#ea580c", bg: "#ffedd5" },
                ].map((n, i) => (
                  <div key={n.key} style={{ padding: "14px 16px", borderBottom: i < 3 ? "1px solid #f1f5f9" : "none", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{ width: 36, height: 36, background: n.bg, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", color: n.color }}>{n.icon}</div>
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 500, color: "#0f172a" }}>{n.title}</div>
                        <div style={{ fontSize: 11, color: "#64748b" }}>{n.sub}</div>
                      </div>
                    </div>
                    <Toggle on={fleetNotifs[n.key]} onToggle={() => setFleetNotifs(p => ({ ...p, [n.key]: !p[n.key] }))} />
                  </div>
                ))}
              </div>

              {/* Email Notifications */}
              <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, overflow: "hidden", marginBottom: 20 }}>
                <div style={{ padding: "14px 16px", borderBottom: "1px solid #e2e8f0", display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 38, height: 38, background: "linear-gradient(135deg, #f0fdf4, #dcfce7)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", color: "#16a34a" }}><Mail size={18} /></div>
                  <div style={{ flex: 1 }}><span style={{ fontSize: 15, fontWeight: 600, color: "#0f172a" }}>Email Notifications</span></div>
                </div>
                {[
                  { key: "dailySummary" as const, icon: <Sunrise size={18} />, title: "Daily Summary", sub: "Morning digest of fleet activity", color: "#f59e0b", bg: "#fef3c7" },
                  { key: "weeklyReport" as const, icon: <Calendar size={18} />, title: "Weekly Report", sub: "Performance and earnings overview", color: "#3b82f6", bg: "#dbeafe" },
                  { key: "payoutNotifications" as const, icon: <Banknote size={18} />, title: "Payout Notifications", sub: "When a payout is processed", color: "#16a34a", bg: "#dcfce7" },
                  { key: "criticalFaults" as const, icon: <AlertTriangle size={18} />, title: "Critical Fault Alerts", sub: "Immediate email on device failures", color: "#dc2626", bg: "#fee2e2" },
                ].map((n, i) => (
                  <div key={n.key} style={{ padding: "14px 16px", borderBottom: i < 3 ? "1px solid #f1f5f9" : "none", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                      <div style={{ width: 36, height: 36, background: n.bg, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", color: n.color }}>{n.icon}</div>
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 500, color: "#0f172a" }}>{n.title}</div>
                        <div style={{ fontSize: 11, color: "#64748b" }}>{n.sub}</div>
                      </div>
                    </div>
                    <Toggle on={emailNotifs[n.key]} onToggle={() => setEmailNotifs(p => ({ ...p, [n.key]: !p[n.key] }))} />
                  </div>
                ))}
              </div>

              {/* Notification Recipients */}
              <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, overflow: "hidden", marginBottom: 20 }}>
                <div style={{ padding: "16px 20px", borderBottom: "1px solid #e2e8f0" }}>
                  <h2 style={{ fontSize: 16, fontWeight: 600, color: "#0f172a", margin: 0 }}>Notification Recipients</h2>
                </div>
                <div style={{ padding: 16 }}>
                  {[
                    { initials: "DM", name: "Dave Mitchell", email: "dave@sunshinegolfcarts.com", scope: "All notifications", avatarBg: "#dcfce7", avatarColor: "#16a34a", badge: "PRIMARY", badgeBg: "#dcfce7", badgeColor: "#166534" },
                    { initials: "SJ", name: "Sarah Johnson", email: "sarah@sunshinegolfcarts.com", scope: "Service requests only", avatarBg: "#dbeafe", avatarColor: "#2563eb", badge: "MANAGER", badgeBg: "#dbeafe", badgeColor: "#1e40af" },
                  ].map((r, i) => (
                    <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 4px", borderBottom: i < 1 ? "1px solid #f1f5f9" : "none" }}>
                      <div style={{ width: 44, height: 44, borderRadius: 12, background: r.avatarBg, color: r.avatarColor, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 14 }}>{r.initials}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 14, fontWeight: 600, color: "#0f172a" }}>{r.name}</div>
                        <div style={{ fontSize: 12, color: "#64748b" }}>{r.email}</div>
                        <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 2 }}>{r.scope}</div>
                      </div>
                      <span style={{ fontSize: 10, background: r.badgeBg, color: r.badgeColor, padding: "4px 8px", borderRadius: 6, fontWeight: 600 }}>{r.badge}</span>
                      <button style={{ background: "none", border: "1px solid #e2e8f0", padding: "7px 14px", borderRadius: 8, color: "#475569", fontSize: 12, cursor: "pointer", fontWeight: 500 }}>Edit</button>
                    </div>
                  ))}
                </div>
              </div>

              <button onClick={handleSave} style={{ width: "100%", padding: 16, background: "linear-gradient(135deg, #22c55e, #16a34a)", border: "none", borderRadius: 12, color: "#fff", fontSize: 15, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                <Save size={18} /> {saved ? "✓ Saved!" : "Save Preferences"}
              </button>
            </div>
          )}

          {/* ════ BILLING & PAYOUTS ════ */}
          {tab === "billing" && (
            <div style={{ background: "#fff", borderRadius: 16, border: "1px solid #e2e8f0", overflow: "hidden" }}>
              <div style={{ padding: "20px 24px", borderBottom: "1px solid #e2e8f0" }}>
                <h2 style={{ fontSize: 18, fontWeight: 600, color: "#0f172a", margin: 0 }}>Billing &amp; Payouts</h2>
              </div>
              <div style={{ padding: 24, background: "#f8fafc" }}>
                {/* Tabs */}
                <div style={{ display: "flex", gap: 8, marginBottom: 24, background: "#e2e8f0", padding: 4, borderRadius: 12 }}>
                  <button onClick={() => setBillingTab("payouts")} style={{ flex: 1, padding: "12px 20px", border: "none", borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: billingTab === "payouts" ? "#fff" : "transparent", color: billingTab === "payouts" ? "#0f172a" : "#64748b", boxShadow: billingTab === "payouts" ? "0 1px 3px rgba(0,0,0,0.1)" : "none" }}>
                    <TrendingUp size={18} color="#16a34a" /> Earnings &amp; Payouts
                  </button>
                  <button onClick={() => setBillingTab("charges")} style={{ flex: 1, padding: "12px 20px", border: "none", borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, background: billingTab === "charges" ? "#fff" : "transparent", color: billingTab === "charges" ? "#0f172a" : "#64748b", boxShadow: billingTab === "charges" ? "0 1px 3px rgba(0,0,0,0.1)" : "none" }}>
                    <Receipt size={18} color="#6366f1" /> Billing &amp; Charges
                  </button>
                </div>

                {/* Payouts Tab */}
                {billingTab === "payouts" && (
                  <div>
                    {/* Summary Cards */}
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 24 }}>
                      <div style={{ background: "linear-gradient(135deg, #16a34a 0%, #15803d 100%)", borderRadius: 16, padding: 20, position: "relative", overflow: "hidden" }}>
                        <div style={{ position: "absolute", top: -20, right: -20, width: 80, height: 80, background: "rgba(255,255,255,0.1)", borderRadius: "50%" }} />
                        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.8)", marginBottom: 6, display: "flex", alignItems: "center", gap: 6 }}><Wallet size={14} /> Available Balance</div>
                        <div style={{ fontSize: 28, fontWeight: 700, color: "#fff" }}>$1,247.50</div>
                        <button onClick={() => alert("Request Payout\n\nAvailable: $1,247.50\n\nPayout will be processed within 2-3 business days.")} style={{ marginTop: 12, background: "#fff", border: "none", color: "#16a34a", padding: "10px 18px", borderRadius: 8, fontWeight: 600, cursor: "pointer", fontSize: 13, display: "flex", alignItems: "center", gap: 6 }}><ArrowUpRight size={14} /> Request Payout</button>
                      </div>
                      <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, padding: 20 }}>
                        <div style={{ fontSize: 12, color: "#64748b", marginBottom: 6 }}>This Month</div>
                        <div style={{ fontSize: 28, fontWeight: 700, color: "#0f172a" }}>$825.00</div>
                        <div style={{ fontSize: 12, color: "#16a34a", marginTop: 8, display: "flex", alignItems: "center", gap: 4 }}><TrendingUp size={14} /> +18% vs last month</div>
                      </div>
                      <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, padding: 20 }}>
                        <div style={{ fontSize: 12, color: "#64748b", marginBottom: 6 }}>Lifetime Earnings</div>
                        <div style={{ fontSize: 28, fontWeight: 700, color: "#0f172a" }}>$12,450</div>
                        <div style={{ fontSize: 12, color: "#64748b", marginTop: 8 }}>Since Jan 2024</div>
                      </div>
                    </div>

                    {/* Revenue Share */}
                    <div style={{ background: "#f0fdf4", border: "1px solid #bbf7d0", borderRadius: 14, padding: 16, marginBottom: 24 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                        <div style={{ width: 36, height: 36, background: "linear-gradient(135deg, #dcfce7, #bbf7d0)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", color: "#16a34a" }}><Percent size={18} /></div>
                        <span style={{ fontSize: 14, fontWeight: 600, color: "#0f172a" }}>Revenue Share from Customer Subscriptions</span>
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
                        {[{ val: "$2.00", label: "per cart / Base Sub" }, { val: "$0.50", label: "per cart / Immobilizer" }, { val: "$6.00", label: "per cart / Diagnostics" }].map((item, i) => (
                          <div key={i} style={{ background: "#fff", borderRadius: 10, padding: 12, textAlign: "center" }}>
                            <div style={{ fontSize: 18, fontWeight: 700, color: "#16a34a" }}>{item.val}</div>
                            <div style={{ fontSize: 11, color: "#64748b" }}>{item.label}</div>
                          </div>
                        ))}
                      </div>
                      <div style={{ marginTop: 12, fontSize: 12, color: "#16a34a", display: "flex", alignItems: "center", gap: 6 }}><Repeat size={14} /> Recurring monthly for the life of each customer subscription</div>
                    </div>

                    {/* Payout Method */}
                    <div style={{ marginBottom: 24 }}>
                      <h3 style={{ fontSize: 13, color: "#64748b", marginBottom: 12, fontWeight: 600 }}>PAYOUT METHOD</h3>
                      <div style={{ display: "flex", alignItems: "center", gap: 16, padding: 16, background: "#fff", borderRadius: 12, border: "2px solid #22c55e" }}>
                        <div style={{ width: 48, height: 48, background: "linear-gradient(135deg, #1e40af, #1d4ed8)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}><Landmark size={22} /></div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 600, color: "#0f172a" }}>Bank Account ending in ****8842</div>
                          <div style={{ fontSize: 13, color: "#64748b" }}>Chase Business Checking</div>
                        </div>
                        <span style={{ color: "#16a34a", fontSize: 12, fontWeight: 500, background: "#dcfce7", padding: "6px 12px", borderRadius: 20, display: "flex", alignItems: "center", gap: 4 }}><Check size={14} /> Primary</span>
                        <button onClick={() => alert("Edit payout method...")} style={{ background: "#f1f5f9", border: "none", color: "#0f172a", padding: "10px 16px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 500 }}>Edit</button>
                      </div>
                    </div>

                    {/* Payout History */}
                    <div style={{ background: "#fff", border: "2px solid #e2e8f0", borderRadius: 16, overflow: "hidden" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 20px", borderBottom: "1px solid #e2e8f0" }}>
                        <div style={{ fontSize: 16, fontWeight: 600, color: "#0f172a" }}>Payout History</div>
                        <button onClick={() => alert("View All Payouts\n\nShowing complete payout history...")} style={{ background: "#f1f5f9", border: "1px solid #e2e8f0", color: "#475569", padding: "8px 16px", borderRadius: 8, cursor: "pointer", fontSize: 12, fontWeight: 500, display: "flex", alignItems: "center", gap: 6 }}><FileText size={14} /> View All Payouts</button>
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "120px 100px 1fr 100px 60px", gap: 16, padding: "12px 20px", background: "#f8fafc", borderBottom: "1px solid #e2e8f0", fontSize: 11, fontWeight: 600, color: "#64748b", textTransform: "uppercase", letterSpacing: 0.5 }}>
                        <div>Date</div><div style={{ textAlign: "right" }}>Amount</div><div>Method</div><div>Status</div><div style={{ textAlign: "center" }}>Receipt</div>
                      </div>
                      {PAYOUTS.map((p, i) => (
                        <div key={i} style={{ display: "grid", gridTemplateColumns: "120px 100px 1fr 100px 60px", gap: 16, padding: "14px 20px", alignItems: "center", borderBottom: i < PAYOUTS.length - 1 ? "1px solid #f1f5f9" : "none" }}>
                          <div style={{ fontSize: 14, fontWeight: 500, color: "#0f172a" }}>{p.date}</div>
                          <div style={{ textAlign: "right", fontSize: 14, fontWeight: 600, color: "#16a34a" }}>+{p.amount}</div>
                          <div style={{ fontSize: 13, color: "#64748b" }}>{p.method}</div>
                          <div><span style={{ background: "#dcfce7", color: "#16a34a", padding: "4px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600 }}>Completed</span></div>
                          <div style={{ textAlign: "center" }}>
                            <button onClick={() => alert(`Downloading payout receipt for ${p.date}...`)} onMouseOver={e => { const b = e.currentTarget as HTMLButtonElement; b.style.background = "#dcfce7"; b.style.borderColor = "#16a34a"; b.style.color = "#16a34a"; }} onMouseOut={e => { const b = e.currentTarget as HTMLButtonElement; b.style.background = "#f8fafc"; b.style.borderColor = "#e2e8f0"; b.style.color = "#64748b"; }} style={{ width: 32, height: 32, background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 8, color: "#64748b", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.15s" }}><Download size={14} /></button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Charges Tab */}
                {billingTab === "charges" && (
                  <div>
                    {/* Billing Summary Cards */}
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 16, marginBottom: 24 }}>
                      <div style={{ background: "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)", borderRadius: 16, padding: 20, position: "relative", overflow: "hidden" }}>
                        <div style={{ position: "absolute", top: -20, right: -20, width: 80, height: 80, background: "rgba(255,255,255,0.1)", borderRadius: "50%" }} />
                        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.8)", marginBottom: 6, display: "flex", alignItems: "center", gap: 6 }}><CreditCard size={14} /> Current Balance Due</div>
                        <div style={{ fontSize: 28, fontWeight: 700, color: "#fff" }}>$0.00</div>
                        <div style={{ marginTop: 8, fontSize: 12, color: "rgba(255,255,255,0.8)" }}>All invoices paid</div>
                      </div>
                      <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, padding: 20 }}>
                        <div style={{ fontSize: 12, color: "#64748b", marginBottom: 6 }}>This Month&apos;s Charges</div>
                        <div style={{ fontSize: 28, fontWeight: 700, color: "#0f172a" }}>$180.00</div>
                        <div style={{ fontSize: 12, color: "#64748b", marginTop: 8 }}>Due Jan 15, 2025</div>
                      </div>
                      <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, padding: 20 }}>
                        <div style={{ fontSize: 12, color: "#64748b", marginBottom: 6 }}>YTD Billing Total</div>
                        <div style={{ fontSize: 28, fontWeight: 700, color: "#0f172a" }}>$2,160.00</div>
                        <div style={{ fontSize: 12, color: "#64748b", marginTop: 8 }}>12 invoices paid</div>
                      </div>
                    </div>

                    {/* Active Fleet Subscriptions */}
                    <div style={{ background: "#eef2ff", border: "1px solid #c7d2fe", borderRadius: 14, padding: 16, marginBottom: 24 }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                        <div style={{ width: 36, height: 36, background: "linear-gradient(135deg, #e0e7ff, #c7d2fe)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", color: "#6366f1" }}><Zap size={18} /></div>
                        <span style={{ fontSize: 14, fontWeight: 600, color: "#0f172a" }}>Your Active Fleet Subscriptions</span>
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 12 }}>
                        <div style={{ background: "#fff", borderRadius: 10, padding: 14 }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                            <div>
                              <div style={{ fontWeight: 600, color: "#0f172a" }}>Fleet Tracking</div>
                              <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>8 demo carts</div>
                            </div>
                            <span style={{ fontSize: 16, fontWeight: 700, color: "#6366f1" }}>$160/mo</span>
                          </div>
                          <div style={{ fontSize: 11, color: "#64748b", marginTop: 8 }}>$20/cart × 8 carts</div>
                        </div>
                        <div style={{ background: "#fff", borderRadius: 10, padding: 14 }}>
                          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                            <div>
                              <div style={{ fontWeight: 600, color: "#0f172a" }}>Immobilizer Add-on</div>
                              <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>4 carts</div>
                            </div>
                            <span style={{ fontSize: 16, fontWeight: 700, color: "#6366f1" }}>$20/mo</span>
                          </div>
                          <div style={{ fontSize: 11, color: "#64748b", marginTop: 8 }}>$5/cart × 4 carts</div>
                        </div>
                      </div>
                    </div>

                    {/* Payment Method */}
                    <div style={{ marginBottom: 24 }}>
                      <h3 style={{ fontSize: 13, color: "#64748b", marginBottom: 12, fontWeight: 600 }}>PAYMENT METHOD</h3>
                      <div style={{ display: "flex", alignItems: "center", gap: 16, padding: 16, background: "#fff", borderRadius: 12, border: "2px solid #6366f1" }}>
                        <div style={{ width: 48, height: 32, background: "linear-gradient(135deg, #1a1f71, #00579f)", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, color: "#fff" }}>VISA</div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 600, color: "#0f172a" }}>Visa ending in ****4821</div>
                          <div style={{ fontSize: 13, color: "#64748b" }}>Expires 08/2026</div>
                        </div>
                        <span style={{ color: "#6366f1", fontSize: 12, fontWeight: 500, background: "#eef2ff", padding: "6px 12px", borderRadius: 20, display: "flex", alignItems: "center", gap: 4 }}><Check size={14} /> Default</span>
                        <button onClick={() => alert("Edit payment method...")} style={{ background: "#f1f5f9", border: "none", color: "#0f172a", padding: "10px 16px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 500 }}>Edit</button>
                      </div>
                    </div>

                    {/* Billing History */}
                    <div style={{ background: "#fff", border: "2px solid #e2e8f0", borderRadius: 16, overflow: "hidden" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 20px", borderBottom: "1px solid #e2e8f0" }}>
                        <div style={{ fontSize: 16, fontWeight: 600, color: "#0f172a" }}>Billing History</div>
                        <button onClick={() => alert("View All Invoices\n\nShowing complete invoice history...")} style={{ background: "#f1f5f9", border: "1px solid #e2e8f0", color: "#475569", padding: "8px 16px", borderRadius: 8, cursor: "pointer", fontSize: 12, fontWeight: 500, display: "flex", alignItems: "center", gap: 6 }}><FileText size={14} /> View All Invoices</button>
                      </div>
                      <div style={{ display: "grid", gridTemplateColumns: "120px 1fr 100px 100px 60px", gap: 16, padding: "12px 20px", background: "#f8fafc", borderBottom: "1px solid #e2e8f0", fontSize: 11, fontWeight: 600, color: "#64748b", textTransform: "uppercase", letterSpacing: 0.5 }}>
                        <div>Date</div><div>Description</div><div>Status</div><div style={{ textAlign: "right" }}>Amount</div><div style={{ textAlign: "center" }}>Invoice</div>
                      </div>
                      {[
                        { date: "Dec 15, 2024", desc: "Fleet Subscription - December", sub: null, amount: "$180.00", amtColor: "#0f172a", id: "dec-fleet" },
                        { date: "Nov 15, 2024", desc: "Fleet Subscription - November", sub: null, amount: "$180.00", amtColor: "#0f172a", id: "nov-fleet" },
                        { date: "Oct 28, 2024", desc: "Tracker Purchase (3 units)", sub: "Hardware Order #ORD-2024-0891", amount: "$447.00", amtColor: "#6366f1", id: "oct-hardware" },
                        { date: "Oct 15, 2024", desc: "Fleet Subscription - October", sub: null, amount: "$160.00", amtColor: "#0f172a", id: "oct-fleet" },
                      ].map((inv, i) => (
                        <div key={i} style={{ display: "grid", gridTemplateColumns: "120px 1fr 100px 100px 60px", gap: 16, padding: "14px 20px", alignItems: "center", borderBottom: i < 3 ? "1px solid #f1f5f9" : "none", background: inv.id === "oct-hardware" ? "rgba(99,102,241,0.05)" : "transparent" }}>
                          <div style={{ fontSize: 14, fontWeight: 500, color: "#0f172a" }}>{inv.date}</div>
                          <div>
                            <div style={{ fontSize: 13, color: "#64748b" }}>{inv.desc}</div>
                            {inv.sub && <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 2 }}>{inv.sub}</div>}
                          </div>
                          <div><span style={{ background: "#dcfce7", color: "#16a34a", padding: "4px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600 }}>Paid</span></div>
                          <div style={{ textAlign: "right", fontSize: 14, fontWeight: 600, color: inv.amtColor }}>{inv.amount}</div>
                          <div style={{ textAlign: "center" }}>
                            <button onClick={() => setInvoiceModal({ open: true, id: inv.id })} onMouseOver={e => { const b = e.currentTarget as HTMLButtonElement; b.style.background = "#eef2ff"; b.style.borderColor = "#6366f1"; b.style.color = "#6366f1"; }} onMouseOut={e => { const b = e.currentTarget as HTMLButtonElement; b.style.background = "#f8fafc"; b.style.borderColor = "#e2e8f0"; b.style.color = "#64748b"; }} style={{ width: 32, height: 32, background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 8, color: "#64748b", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.15s" }}><Download size={14} /></button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ════ SECURITY ════ */}
          {tab === "security" && (
            <div style={{ background: "#f8fafc" }}>
              {/* Password */}
              <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, marginBottom: 20, overflow: "hidden" }}>
                <div style={{ padding: "16px 20px", borderBottom: "1px solid #e2e8f0" }}>
                  <h3 style={{ fontSize: 11, color: "#64748b", textTransform: "uppercase", letterSpacing: 1, margin: 0 }}>Password</h3>
                </div>
                <div style={{ padding: 20 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <div style={{ fontWeight: 600, color: "#0f172a" }}>Password</div>
                      <div style={{ fontSize: 13, color: "#64748b" }}>Last changed 45 days ago</div>
                    </div>
                    <button onClick={() => alert("Change Password\n\nEnter current password and new password.")} style={{ background: "#0f172a", border: "none", color: "#fff", padding: "10px 20px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 500 }}>Change Password</button>
                  </div>
                </div>
              </div>

              {/* Two-Factor Authentication */}
              <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, marginBottom: 20, overflow: "hidden" }}>
                <div style={{ padding: "16px 20px", borderBottom: "1px solid #e2e8f0" }}>
                  <h3 style={{ fontSize: 11, color: "#64748b", textTransform: "uppercase", letterSpacing: 1, margin: 0 }}>Two-Factor Authentication</h3>
                </div>
                <div style={{ padding: 20 }}>
                  <div style={{ background: "linear-gradient(135deg, #dcfce7 0%, #bbf7d0 100%)", borderRadius: 12, padding: 20, border: "1px solid #86efac" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                        <div style={{ width: 48, height: 48, background: "#fff", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}><ShieldCheck size={24} color="#16a34a" /></div>
                        <div>
                          <div style={{ fontWeight: 600, color: "#0f172a" }}>Two-Factor Authentication</div>
                          <div style={{ fontSize: 13, color: "#16a34a" }}>Enabled via Authenticator App</div>
                        </div>
                      </div>
                      <span style={{ background: "#16a34a", color: "#fff", padding: "6px 14px", borderRadius: 20, fontSize: 12, fontWeight: 600 }}>Enabled</span>
                    </div>
                    <div style={{ marginTop: 16, display: "flex", gap: 12 }}>
                      <button onClick={() => alert("View backup codes...")} style={{ background: "#fff", border: "1px solid #e2e8f0", color: "#0f172a", padding: "8px 16px", borderRadius: 6, cursor: "pointer", fontSize: 13, fontWeight: 500 }}>View Backup Codes</button>
                      <button onClick={() => alert("Disable 2FA?\n\nThis will make your account less secure.")} style={{ background: "none", border: "none", color: "#dc2626", cursor: "pointer", fontSize: 13, fontWeight: 500 }}>Disable 2FA</button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Active Sessions */}
              <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, marginBottom: 20, overflow: "hidden" }}>
                <div style={{ padding: "16px 20px", borderBottom: "1px solid #e2e8f0", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <h3 style={{ fontSize: 11, color: "#64748b", textTransform: "uppercase", letterSpacing: 1, margin: 0 }}>Active Sessions</h3>
                  <button onClick={() => alert("Sign out of all other sessions?")} style={{ background: "none", border: "none", color: "#ef4444", cursor: "pointer", fontSize: 13, fontWeight: 500 }}>Sign Out All Others</button>
                </div>
                <div style={{ padding: "16px 20px", borderBottom: "1px solid #f1f5f9" }}>
                  <div style={{ background: "#f0fdf4", border: "2px solid #22c55e", borderRadius: 12, padding: 16 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                      <div style={{ width: 40, height: 40, background: "#dcfce7", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}><Monitor size={20} color="#16a34a" /></div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 600, color: "#0f172a" }}>Chrome on MacOS</div>
                        <div style={{ fontSize: 13, color: "#64748b" }}>Tampa, FL, USA - Current session</div>
                      </div>
                      <span style={{ color: "#16a34a", fontSize: 12, fontWeight: 600 }}>This device</span>
                    </div>
                  </div>
                </div>
                <div style={{ padding: "16px 20px", borderBottom: "1px solid #f1f5f9" }}>
                  <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 12, padding: 16 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                      <div style={{ width: 40, height: 40, background: "#f1f5f9", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}><Smartphone size={20} color="#64748b" /></div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 600, color: "#0f172a" }}>CartTrack Dealer App on iPhone</div>
                        <div style={{ fontSize: 13, color: "#64748b" }}>Tampa, FL, USA - Last active 2 hours ago</div>
                      </div>
                      <button onClick={() => alert("Sign out this device?")} style={{ background: "#f1f5f9", border: "1px solid #e2e8f0", color: "#0f172a", padding: "6px 12px", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 500 }}>Sign Out</button>
                    </div>
                  </div>
                </div>
                <div style={{ padding: "16px 20px" }}>
                  <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 12, padding: 16 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                      <div style={{ width: 40, height: 40, background: "#f1f5f9", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}><Tablet size={20} color="#64748b" /></div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 600, color: "#0f172a" }}>Safari on iPad</div>
                        <div style={{ fontSize: 13, color: "#64748b" }}>Tampa, FL, USA - Last active 3 days ago</div>
                      </div>
                      <button onClick={() => alert("Sign out this device?")} style={{ background: "#f1f5f9", border: "1px solid #e2e8f0", color: "#0f172a", padding: "6px 12px", borderRadius: 6, cursor: "pointer", fontSize: 12, fontWeight: 500 }}>Sign Out</button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Login Activity */}
              <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, marginBottom: 20, overflow: "hidden" }}>
                <div style={{ padding: "16px 20px", borderBottom: "1px solid #e2e8f0" }}>
                  <h3 style={{ fontSize: 11, color: "#64748b", textTransform: "uppercase", letterSpacing: 1, margin: 0 }}>Recent Login Activity</h3>
                </div>
                <div style={{ padding: 0 }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
                    <thead>
                      <tr style={{ borderBottom: "1px solid #e2e8f0", background: "#f8fafc" }}>
                        <th style={{ textAlign: "left", padding: "12px 20px", color: "#64748b", fontWeight: 500 }}>Date &amp; Time</th>
                        <th style={{ textAlign: "left", padding: "12px 20px", color: "#64748b", fontWeight: 500 }}>Device</th>
                        <th style={{ textAlign: "left", padding: "12px 20px", color: "#64748b", fontWeight: 500 }}>Location</th>
                        <th style={{ textAlign: "left", padding: "12px 20px", color: "#64748b", fontWeight: 500 }}>Status</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr style={{ borderBottom: "1px solid #f1f5f9" }}>
                        <td style={{ padding: "12px 20px", color: "#0f172a" }}>Dec 21, 2024, 9:15 AM</td>
                        <td style={{ padding: "12px 20px", color: "#0f172a" }}>Chrome on MacOS</td>
                        <td style={{ padding: "12px 20px", color: "#64748b" }}>Tampa, FL</td>
                        <td style={{ padding: "12px 20px" }}><span style={{ color: "#16a34a", fontWeight: 500 }}>&#10003; Success</span></td>
                      </tr>
                      <tr style={{ borderBottom: "1px solid #f1f5f9" }}>
                        <td style={{ padding: "12px 20px", color: "#0f172a" }}>Dec 20, 2024, 2:30 PM</td>
                        <td style={{ padding: "12px 20px", color: "#0f172a" }}>iPhone App</td>
                        <td style={{ padding: "12px 20px", color: "#64748b" }}>Tampa, FL</td>
                        <td style={{ padding: "12px 20px" }}><span style={{ color: "#16a34a", fontWeight: 500 }}>&#10003; Success</span></td>
                      </tr>
                      <tr style={{ borderBottom: "1px solid #f1f5f9" }}>
                        <td style={{ padding: "12px 20px", color: "#0f172a" }}>Dec 19, 2024, 11:45 AM</td>
                        <td style={{ padding: "12px 20px", color: "#0f172a" }}>Safari on iPad</td>
                        <td style={{ padding: "12px 20px", color: "#64748b" }}>Tampa, FL</td>
                        <td style={{ padding: "12px 20px" }}><span style={{ color: "#16a34a", fontWeight: 500 }}>&#10003; Success</span></td>
                      </tr>
                      <tr>
                        <td style={{ padding: "12px 20px", color: "#0f172a" }}>Dec 18, 2024, 8:22 PM</td>
                        <td style={{ padding: "12px 20px", color: "#0f172a" }}>Unknown Browser</td>
                        <td style={{ padding: "12px 20px", color: "#64748b" }}>Miami, FL</td>
                        <td style={{ padding: "12px 20px" }}><span style={{ color: "#ef4444", fontWeight: 500 }}>&#10005; Failed</span></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Danger Zone */}
              <div style={{ background: "#fff", border: "1px solid #fecaca", borderRadius: 16, overflow: "hidden" }}>
                <div style={{ padding: "16px 20px", borderBottom: "1px solid #fecaca", background: "#fef2f2" }}>
                  <h3 style={{ fontSize: 11, color: "#dc2626", textTransform: "uppercase", letterSpacing: 1, margin: 0 }}>Danger Zone</h3>
                </div>
                <div style={{ padding: 20 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <div style={{ fontWeight: 600, color: "#dc2626" }}>Delete Account</div>
                      <div style={{ fontSize: 13, color: "#64748b" }}>Permanently delete your dealer account and all data</div>
                    </div>
                    <button onClick={() => alert("Delete Account?\n\nThis action cannot be undone. All customer data, earnings history, and settings will be permanently deleted.")} style={{ background: "#dc2626", border: "none", color: "#fff", padding: "10px 20px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 500 }}>Delete Account</button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ════ PRIVACY ════ */}
          {tab === "privacy" && (
            <div style={{ background: "#f8fafc" }}>
              {/* Header Banner */}
              <div style={{ background: "linear-gradient(135deg, #a855f7 0%, #7c3aed 100%)", borderRadius: 16, padding: 24, marginBottom: 20, color: "#fff" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
                  <div style={{ width: 56, height: 56, background: "rgba(255,255,255,0.2)", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center" }}><Shield size={28} /></div>
                  <div>
                    <h2 style={{ fontSize: 20, fontWeight: 700, margin: "0 0 4px 0" }}>Privacy Settings</h2>
                    <p style={{ fontSize: 14, opacity: 0.9, margin: 0 }}>Manage how your data is collected, stored, and shared</p>
                  </div>
                </div>
              </div>

              {/* Customer Data Handling */}
              <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, marginBottom: 20, overflow: "hidden" }}>
                <div style={{ padding: "16px 20px", borderBottom: "1px solid #e2e8f0" }}>
                  <h3 style={{ fontSize: 11, color: "#64748b", textTransform: "uppercase", letterSpacing: 1, margin: 0 }}>Customer Data Handling</h3>
                </div>
                <div style={{ padding: 20 }}>
                  <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 12, padding: 16, marginBottom: 16 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{ width: 40, height: 40, background: "#dbeafe", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}><Database size={20} color="#3b82f6" /></div>
                        <div>
                          <div style={{ fontWeight: 600, color: "#0f172a" }}>Customer Data Retention</div>
                          <div style={{ fontSize: 13, color: "#64748b" }}>How long to keep customer information after service ends</div>
                        </div>
                      </div>
                      <select value={dataRetention} onChange={e => setDataRetention(e.target.value)} style={{ background: "#fff", border: "1px solid #e2e8f0", color: "#0f172a", padding: "10px 14px", borderRadius: 8, fontSize: 14, cursor: "pointer" }}>
                        <option value="1">1 Year</option>
                        <option value="2">2 Years</option>
                        <option value="3">3 Years</option>
                        <option value="5">5 Years</option>
                        <option value="indefinite">Indefinite</option>
                      </select>
                    </div>
                  </div>
                  <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 12, padding: 16 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{ width: 40, height: 40, background: "#fef3c7", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}><Clock size={20} color="#f59e0b" /></div>
                        <div>
                          <div style={{ fontWeight: 600, color: "#0f172a" }}>Auto-Delete Inactive Records</div>
                          <div style={{ fontSize: 13, color: "#64748b" }}>Automatically remove data after retention period</div>
                        </div>
                      </div>
                      <Toggle on={autoDelete} onToggle={() => setAutoDelete(!autoDelete)} color="#7c3aed" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Fleet Data Management */}
              <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, marginBottom: 20, overflow: "hidden" }}>
                <div style={{ padding: "16px 20px", borderBottom: "1px solid #e2e8f0" }}>
                  <h3 style={{ fontSize: 11, color: "#64748b", textTransform: "uppercase", letterSpacing: 1, margin: 0 }}>Fleet Data Management</h3>
                </div>
                <div style={{ padding: 20 }}>
                  <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 12, padding: 16, marginBottom: 16 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{ width: 40, height: 40, background: "#dcfce7", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}><MapPin size={20} color="#16a34a" /></div>
                        <div>
                          <div style={{ fontWeight: 600, color: "#0f172a" }}>GPS History Retention</div>
                          <div style={{ fontSize: 13, color: "#64748b" }}>How long to store fleet GPS location history</div>
                        </div>
                      </div>
                      <select value={gpsRetention} onChange={e => setGpsRetention(e.target.value)} style={{ background: "#fff", border: "1px solid #e2e8f0", color: "#0f172a", padding: "10px 14px", borderRadius: 8, fontSize: 14, cursor: "pointer" }}>
                        <option value="30d">30 Days</option>
                        <option value="90d">90 Days</option>
                        <option value="6mo">6 Months</option>
                        <option value="1yr">1 Year</option>
                      </select>
                    </div>
                  </div>
                  <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 12, padding: 16, marginBottom: 16 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{ width: 40, height: 40, background: "#e0e7ff", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}><Activity size={20} color="#6366f1" /></div>
                        <div>
                          <div style={{ fontWeight: 600, color: "#0f172a" }}>Usage Analytics Retention</div>
                          <div style={{ fontSize: 13, color: "#64748b" }}>How long to keep fleet usage statistics</div>
                        </div>
                      </div>
                      <select value={usageAnalytics} onChange={e => setUsageAnalytics(e.target.value)} style={{ background: "#fff", border: "1px solid #e2e8f0", color: "#0f172a", padding: "10px 14px", borderRadius: 8, fontSize: 14, cursor: "pointer" }}>
                        <option value="6months">6 Months</option>
                        <option value="1year">1 Year</option>
                        <option value="2years">2 Years</option>
                        <option value="indefinite">Indefinite</option>
                      </select>
                    </div>
                  </div>
                  <button onClick={() => alert("Delete All Fleet History?\n\nThis will permanently delete all GPS history and usage data for your fleet. This action cannot be undone.")} style={{ background: "#fef2f2", border: "1px solid #fecaca", color: "#dc2626", padding: "12px 20px", borderRadius: 8, cursor: "pointer", fontSize: 13, fontWeight: 500, width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                    <Trash2 size={16} />
                    Delete All Fleet History Data
                  </button>
                </div>
              </div>

              {/* Communication Preferences */}
              <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, marginBottom: 20, overflow: "hidden" }}>
                <div style={{ padding: "16px 20px", borderBottom: "1px solid #e2e8f0" }}>
                  <h3 style={{ fontSize: 11, color: "#64748b", textTransform: "uppercase", letterSpacing: 1, margin: 0 }}>Communication Preferences</h3>
                </div>
                <div style={{ padding: 20 }}>
                  <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 12, padding: 16, marginBottom: 12 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{ width: 40, height: 40, background: "#dbeafe", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}><Mail size={20} color="#3b82f6" /></div>
                        <div>
                          <div style={{ fontWeight: 600, color: "#0f172a" }}>Marketing Emails</div>
                          <div style={{ fontSize: 13, color: "#64748b" }}>Receive promotions and special offers</div>
                        </div>
                      </div>
                      <Toggle on={communication.marketing} onToggle={() => setCommunication(p => ({ ...p, marketing: !p.marketing }))} color="#7c3aed" />
                    </div>
                  </div>
                  <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 12, padding: 16, marginBottom: 12 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{ width: 40, height: 40, background: "#e0e7ff", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}><Megaphone size={20} color="#6366f1" /></div>
                        <div>
                          <div style={{ fontWeight: 600, color: "#0f172a" }}>Product Updates</div>
                          <div style={{ fontSize: 13, color: "#64748b" }}>New features and platform updates</div>
                        </div>
                      </div>
                      <Toggle on={communication.product} onToggle={() => setCommunication(p => ({ ...p, product: !p.product }))} color="#7c3aed" />
                    </div>
                  </div>
                  <div style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 12, padding: 16 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{ width: 40, height: 40, background: "#dcfce7", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}><BookOpen size={20} color="#16a34a" /></div>
                        <div>
                          <div style={{ fontWeight: 600, color: "#0f172a" }}>Dealer Newsletter</div>
                          <div style={{ fontSize: 13, color: "#64748b" }}>Industry news and dealer tips</div>
                        </div>
                      </div>
                      <Toggle on={communication.newsletter} onToggle={() => setCommunication(p => ({ ...p, newsletter: !p.newsletter }))} color="#7c3aed" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Legal & Compliance */}
              <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, marginBottom: 20, overflow: "hidden" }}>
                <div style={{ padding: "16px 20px", borderBottom: "1px solid #e2e8f0" }}>
                  <h3 style={{ fontSize: 11, color: "#64748b", textTransform: "uppercase", letterSpacing: 1, margin: 0 }}>Legal & Compliance</h3>
                </div>
                <div style={{ padding: 20 }}>
                  <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    <div onClick={() => alert("Opening Dealer Privacy Policy...")} style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 12, padding: 16, display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", transition: "all 0.15s" }} onMouseOver={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "#a855f7"; (e.currentTarget as HTMLDivElement).style.background = "#faf5ff"; }} onMouseOut={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "#e2e8f0"; (e.currentTarget as HTMLDivElement).style.background = "#f8fafc"; }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{ width: 40, height: 40, background: "#f3e8ff", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}><FileText size={20} color="#a855f7" /></div>
                        <div>
                          <div style={{ fontWeight: 600, color: "#0f172a" }}>Dealer Privacy Policy</div>
                          <div style={{ fontSize: 13, color: "#64748b" }}>Review how we handle your business data</div>
                        </div>
                      </div>
                      <ExternalLink size={18} color="#94a3b8" />
                    </div>
                    <div onClick={() => alert("Opening Data Processing Agreement...")} style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 12, padding: 16, display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", transition: "all 0.15s" }} onMouseOver={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "#a855f7"; (e.currentTarget as HTMLDivElement).style.background = "#faf5ff"; }} onMouseOut={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "#e2e8f0"; (e.currentTarget as HTMLDivElement).style.background = "#f8fafc"; }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{ width: 40, height: 40, background: "#f3e8ff", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}><ShieldCheck size={20} color="#a855f7" /></div>
                        <div>
                          <div style={{ fontWeight: 600, color: "#0f172a" }}>Data Processing Agreement</div>
                          <div style={{ fontSize: 13, color: "#64748b" }}>GDPR/CCPA compliance documentation</div>
                        </div>
                      </div>
                      <ExternalLink size={18} color="#94a3b8" />
                    </div>
                    <div onClick={() => alert("Generating data export request...\n\nYour business data export will be ready within 24 hours. You will receive an email notification.")} style={{ background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 12, padding: 16, display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", transition: "all 0.15s" }} onMouseOver={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "#a855f7"; (e.currentTarget as HTMLDivElement).style.background = "#faf5ff"; }} onMouseOut={e => { (e.currentTarget as HTMLDivElement).style.borderColor = "#e2e8f0"; (e.currentTarget as HTMLDivElement).style.background = "#f8fafc"; }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                        <div style={{ width: 40, height: 40, background: "#f3e8ff", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}><Download size={20} color="#a855f7" /></div>
                        <div>
                          <div style={{ fontWeight: 600, color: "#0f172a" }}>Download My Business Data</div>
                          <div style={{ fontSize: 13, color: "#64748b" }}>Export all your dealership data</div>
                        </div>
                      </div>
                      <ChevronRight size={18} color="#94a3b8" />
                    </div>
                  </div>
                </div>
              </div>

              <div style={{ marginTop: 20 }}>
                <button onClick={handleSave} style={{ width: "100%", padding: 16, background: "linear-gradient(135deg, #a855f7, #7c3aed)", border: "none", borderRadius: 12, color: "#fff", fontSize: 15, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                  <Save size={18} /> {saved ? "✓ Saved!" : "Save Privacy Settings"}
                </button>
              </div>
            </div>
          )}

        </div>
      </div>

      {/* ══ INVOICE MODAL ══ */}
      {invoiceModal.open && (() => {
        const inv = INVOICE_DATA[invoiceModal.id];
        if (!inv) return null;
        return (
          <div onClick={() => setInvoiceModal({ open: false, id: "" })} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
            <div onClick={e => e.stopPropagation()} style={{ maxWidth: 550, width: "100%", borderRadius: 12, overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.5)" }}>
              {/* PDF Header Bar */}
              <div style={{ background: "#374151", padding: "12px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <FileText size={18} color="#9ca3af" />
                  <span style={{ fontSize: 13, color: "#e5e7eb" }}>{inv.filename}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <button onClick={() => alert(`Downloading ${inv.filename}...`)} style={{ background: "#6366f1", border: "none", color: "#fff", padding: "6px 14px", borderRadius: 6, fontSize: 12, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}><Download size={14} /> Download</button>
                  <button onClick={() => setInvoiceModal({ open: false, id: "" })} style={{ background: "transparent", border: "none", color: "#9ca3af", cursor: "pointer", padding: 4 }}><X size={20} /></button>
                </div>
              </div>
              {/* PDF Content */}
              <div style={{ background: "#525252", padding: 24 }}>
                <div style={{ background: "#fff", borderRadius: 4, boxShadow: "0 4px 20px rgba(0,0,0,0.3)", maxHeight: "70vh", overflowY: "auto" }}>
                  {/* Indigo Banner */}
                  <div style={{ background: "linear-gradient(135deg, #6366f1 0%, #4f46e5 100%)", padding: "32px 40px", position: "relative", overflow: "hidden" }}>
                    <div style={{ position: "absolute", top: -30, right: -30, width: 120, height: 120, background: "rgba(255,255,255,0.1)", borderRadius: "50%" }} />
                    <div style={{ position: "absolute", bottom: -40, right: 60, width: 80, height: 80, background: "rgba(255,255,255,0.08)", borderRadius: "50%" }} />
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", position: "relative", zIndex: 1 }}>
                      <div>
                        <div style={{ fontSize: 26, fontWeight: 700, color: "#fff", letterSpacing: -0.5 }}>Cart<span style={{ color: "#c7d2fe" }}>Hawk</span></div>
                        <div style={{ fontSize: 11, color: "rgba(255,255,255,0.8)", marginTop: 2 }}>Dealer Invoice</div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ fontSize: 12, color: "rgba(255,255,255,0.7)", textTransform: "uppercase", letterSpacing: 2 }}>Invoice</div>
                        <div style={{ fontSize: 14, color: "#fff", fontWeight: 600, marginTop: 4 }}>{inv.number}</div>
                      </div>
                    </div>
                  </div>
                  {/* Body */}
                  <div style={{ padding: "32px 40px" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 28 }}>
                      <div>
                        <div style={{ fontSize: 10, color: "#6366f1", textTransform: "uppercase", letterSpacing: 1.5, fontWeight: 600, marginBottom: 8 }}>Billed To</div>
                        <div style={{ fontSize: 15, fontWeight: 600, color: "#111827" }}>Palm Beach Golf Carts</div>
                        <div style={{ fontSize: 13, color: "#6b7280", lineHeight: 1.6, marginTop: 4 }}>456 Dealer Boulevard<br />West Palm Beach, FL 33401<br />dealer@palmbeachgolfcarts.com</div>
                      </div>
                      <div style={{ textAlign: "right" }}>
                        <div style={{ fontSize: 10, color: "#6366f1", textTransform: "uppercase", letterSpacing: 1.5, fontWeight: 600, marginBottom: 8 }}>Invoice Details</div>
                        <div style={{ fontSize: 13, color: "#4b5563", lineHeight: 1.8 }}>
                          <div><span style={{ color: "#9ca3af" }}>Date:</span> <span style={{ fontWeight: 500, color: "#111827" }}>{inv.date}</span></div>
                          <div><span style={{ color: "#9ca3af" }}>Payment:</span> <span style={{ fontWeight: 500, color: "#111827" }}>Visa •••• 4821</span></div>
                          <div><span style={{ color: "#9ca3af" }}>Status:</span> <span style={{ fontWeight: 600, color: "#16a34a" }}>Paid</span></div>
                        </div>
                      </div>
                    </div>
                    {/* Line Items */}
                    <div style={{ fontSize: 10, color: "#6366f1", textTransform: "uppercase", letterSpacing: 1.5, fontWeight: 600, marginBottom: 12 }}>Charges</div>
                    <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 20, fontSize: 13 }}>
                      <thead>
                        <tr style={{ borderBottom: "2px solid #e5e7eb" }}>
                          <th style={{ textAlign: "left", padding: "12px 0", color: "#9ca3af", fontWeight: 500, fontSize: 11, textTransform: "uppercase" }}>Description</th>
                          <th style={{ textAlign: "center", padding: "12px 0", color: "#9ca3af", fontWeight: 500, fontSize: 11, textTransform: "uppercase" }}>Qty</th>
                          <th style={{ textAlign: "right", padding: "12px 0", color: "#9ca3af", fontWeight: 500, fontSize: 11, textTransform: "uppercase" }}>Amount</th>
                        </tr>
                      </thead>
                      <tbody>
                        {inv.items.map((item, i) => (
                          <tr key={i} style={{ borderBottom: "1px solid #f3f4f6" }}>
                            <td style={{ padding: "16px 0", color: "#111827" }}>
                              <div style={{ fontWeight: 600 }}>{item.desc}</div>
                              <div style={{ fontSize: 12, color: "#6b7280", marginTop: 2 }}>{item.sub}</div>
                            </td>
                            <td style={{ textAlign: "center", padding: "16px 0", color: "#6b7280" }}>{item.qty}</td>
                            <td style={{ textAlign: "right", padding: "16px 0", color: "#111827", fontWeight: 600 }}>{item.amt}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    {/* Totals */}
                    <div style={{ background: "#f8fafc", borderRadius: 12, padding: 20 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10, fontSize: 14 }}>
                        <span style={{ color: "#6b7280" }}>Subtotal</span><span style={{ color: "#111827" }}>{inv.amount}</span>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14, fontSize: 14 }}>
                        <span style={{ color: "#6b7280" }}>Tax</span><span style={{ color: "#111827" }}>$0.00</span>
                      </div>
                      <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 14, borderTop: "2px solid #e5e7eb" }}>
                        <span style={{ fontSize: 16, fontWeight: 700, color: "#111827" }}>Total Charged</span>
                        <span style={{ fontSize: 22, fontWeight: 700, color: "#6366f1" }}>{inv.amount}</span>
                      </div>
                    </div>
                  </div>
                  {/* Footer */}
                  <div style={{ background: "#f8fafc", padding: "24px 40px", borderTop: "1px solid #e5e7eb" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <div style={{ fontSize: 11, color: "#9ca3af", lineHeight: 1.5 }}>CartHawk GPS Tracking Solutions<br />billing@carthawk.com • 1-800-CARTHAWK</div>
                      <div style={{ textAlign: "right", fontSize: 10, color: "#9ca3af" }}>Questions about your bill?<br /><span style={{ color: "#6366f1", fontWeight: 500 }}>Contact Dealer Support</span></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* ══ STAFF DETAIL MODAL ══ */}
      {staffModal?.open && (
        <div onClick={() => setStaffModal(null)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
          <div onClick={e => e.stopPropagation()} style={{ background: "#fff", borderRadius: 16, width: "100%", maxWidth: 440, overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }}>
            {/* Header */}
            <div style={{ padding: "20px 20px 16px", borderBottom: "1px solid #e2e8f0", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 52, height: 52, background: staffModal.color, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 18, color: staffModal.avatarColor || "#fff" }}>{staffModal.initials}</div>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: "#0f172a" }}>{staffModal.name}</div>
                  <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>{staffModal.email}</div>
                </div>
              </div>
              <button onClick={() => setStaffModal(null)} style={{ background: "none", border: "none", cursor: "pointer", color: "#64748b", fontSize: 22, lineHeight: 1 }}>×</button>
            </div>
            {/* Body */}
            <div style={{ padding: 20 }}>
              {/* Role */}
              <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 12, marginBottom: 16, overflow: "hidden" }}>
                <div style={{ padding: "12px 16px", borderBottom: "1px solid #e2e8f0", fontSize: 13, fontWeight: 600, color: "#0f172a" }}>Role</div>
                <div style={{ padding: 14 }}>
                  <select value={staffModalRole} onChange={e => setStaffModalRole(e.target.value)} style={{ width: "100%", padding: 14, background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 10, color: "#0f172a", fontSize: 14, cursor: "pointer" }}>
                    <option value="admin">Admin</option>
                    <option value="manager">Manager</option>
                    <option value="technician">Technician</option>
                    <option value="viewonly">View Only</option>
                  </select>
                  <div style={{ marginTop: 10, fontSize: 12, color: "#64748b" }}>
                    {{ admin: "Full access except billing & staff management", manager: "Manage fleet, customers & service requests", technician: "Install devices & handle service requests", viewonly: "Can only view dashboard & fleet status" }[staffModalRole]}
                  </div>
                </div>
              </div>
              {/* Activity */}
              <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 12, marginBottom: 16, overflow: "hidden" }}>
                <div style={{ padding: "12px 16px", borderBottom: "1px solid #e2e8f0", fontSize: 13, fontWeight: 600, color: "#0f172a" }}>Activity</div>
                {[["Joined", "Nov 15, 2024"], ["Last Active", "Today, 2:34 PM"], ["Installs This Month", "23"], ["Total Installs", "156"]].map(([label, val], i) => (
                  <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "12px 16px", borderBottom: i < 3 ? "1px solid #e2e8f0" : "none" }}>
                    <span style={{ fontSize: 13, color: "#64748b" }}>{label}</span>
                    <span style={{ fontSize: 13, fontWeight: 500, color: label === "Last Active" ? "#16a34a" : "#0f172a" }}>{val}</span>
                  </div>
                ))}
              </div>
              {/* Actions */}
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <button onClick={() => { setStaffModal(null); alert("Changes Saved!\n\nRole updated successfully."); }} style={{ width: "100%", padding: 14, background: "linear-gradient(135deg, #4ade80, #22c55e)", border: "none", borderRadius: 12, color: "#000", fontSize: 15, fontWeight: 600, cursor: "pointer" }}>Save Changes</button>
                <button onClick={() => { if (window.confirm(`Remove ${staffModal.name} from your team?\n\nThey will immediately lose access to your dealership account.`)) { setStaffModal(null); alert(`${staffModal.name} has been removed from your team.`); } }} style={{ width: "100%", padding: 14, background: "rgba(239,68,68,0.1)", border: "1px solid #ef4444", borderRadius: 12, color: "#dc2626", fontSize: 15, fontWeight: 600, cursor: "pointer" }}>Remove from Team</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ══ INVITE STAFF MODAL ══ */}
      {inviteOpen && (
        <div onClick={() => setInviteOpen(false)} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 }}>
          <div onClick={e => e.stopPropagation()} style={{ background: "#fff", borderRadius: 16, width: "100%", maxWidth: 440, overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.3)" }}>
            {/* Header */}
            <div style={{ padding: "20px 20px 16px", borderBottom: "1px solid #e2e8f0", display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 44, height: 44, background: "linear-gradient(135deg, #3b82f6, #1d4ed8)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}><UserPlus size={20} color="#fff" /></div>
                <div>
                  <div style={{ fontSize: 16, fontWeight: 700, color: "#0f172a" }}>Invite Staff</div>
                  <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>Add a team member to your dealership</div>
                </div>
              </div>
              <button onClick={() => setInviteOpen(false)} style={{ background: "none", border: "none", cursor: "pointer", color: "#64748b", fontSize: 22, lineHeight: 1 }}>×</button>
            </div>
            {/* Body */}
            <div style={{ padding: 20 }}>
              <div style={{ marginBottom: 20 }}>
                <label style={{ fontSize: 13, color: "#64748b", display: "block", marginBottom: 8 }}>Email Address</label>
                <input type="email" value={inviteEmail} onChange={e => setInviteEmail(e.target.value)} placeholder="colleague@email.com" style={{ width: "100%", padding: 14, background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 10, color: "#0f172a", fontSize: 14, boxSizing: "border-box" }} />
              </div>
              <div style={{ marginBottom: 20 }}>
                <label style={{ fontSize: 13, color: "#64748b", display: "block", marginBottom: 10 }}>Select Role</label>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {[
                    { value: "admin", label: "Admin", sub: "Full access except billing & staff", bg: "#3b82f6", icon: <Shield size={18} color="#fff" /> },
                    { value: "manager", label: "Manager", sub: "Manage fleet, customers & service", bg: "#8b5cf6", icon: <Users size={18} color="#fff" /> },
                    { value: "technician", label: "Technician", sub: "Install devices & handle service", bg: "#f59e0b", icon: <Wrench size={18} color="#000" /> },
                    { value: "viewonly", label: "View Only", sub: "Can only view dashboard & fleet", bg: "#64748b", icon: <Globe size={18} color="#fff" /> },
                  ].map(r => (
                    <div key={r.value} onClick={() => setInviteRole(r.value)} style={{ display: "flex", alignItems: "center", padding: 14, background: inviteRole === r.value ? `${r.bg}15` : "#f8fafc", border: `2px solid ${inviteRole === r.value ? r.bg : "#e2e8f0"}`, borderRadius: 12, cursor: "pointer" }}>
                      <div style={{ width: 40, height: 40, background: r.bg, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", marginRight: 12, flexShrink: 0 }}>{r.icon}</div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: 600, fontSize: 14, color: "#0f172a" }}>{r.label}</div>
                        <div style={{ fontSize: 12, color: "#64748b" }}>{r.sub}</div>
                      </div>
                      <div style={{ width: 22, height: 22, borderRadius: "50%", background: inviteRole === r.value ? r.bg : "transparent", border: `2px solid ${inviteRole === r.value ? r.bg : "#cbd5e1"}`, display: "flex", alignItems: "center", justifyContent: "center", color: r.value === "technician" ? "#000" : "#fff", fontSize: 12 }}>{inviteRole === r.value ? "✓" : ""}</div>
                    </div>
                  ))}
                </div>
              </div>
              <button onClick={() => { if (!inviteEmail) { alert("Please enter an email address"); return; } setInviteOpen(false); alert(`Invitation Sent!\n\n${inviteEmail} will receive an email with instructions to join your team as ${inviteRole.charAt(0).toUpperCase() + inviteRole.slice(1)}.`); }} style={{ width: "100%", padding: 14, background: "linear-gradient(135deg, #3b82f6, #1d4ed8)", border: "none", borderRadius: 12, color: "#fff", fontSize: 15, fontWeight: 600, cursor: "pointer" }}>Send Invitation</button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
