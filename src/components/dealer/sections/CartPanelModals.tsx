"use client";
import { useState } from "react";
import {
  Tag, CalendarClock, Car, Bell, Target, MapPin, Gauge, BatteryLow, Moon,
  Lock, Unlock, Volume2, Radar, Route, Send, XCircle, Activity, BatteryCharging,
  Cpu, Signal, Navigation, CheckCircle, Info, History, Download, AlertTriangle,
  UserCheck, Settings,
} from "lucide-react";
import type { CartPin } from "./FleetSection";

type ModalType = "settings" | "diagnostics" | "history" | null;

interface Props {
  cart: CartPin | null;
  modal: ModalType;
  onClose: () => void;
  onToast: (msg: string, kind: "info" | "warning" | "success") => void;
}

function Toggle({ on, onChange }: { on: boolean; onChange: () => void }) {
  return (
    <div onClick={onChange} className={`modal-toggle${on ? " active" : ""}`} style={{ cursor: "pointer", flexShrink: 0 }} />
  );
}

/* ─────────────────────────────────────────────
   SETTINGS MODAL
───────────────────────────────────────────── */
function SettingsModal({ cart, onClose, onToast }: Omit<Props, "modal">) {
  const [cartType, setCartType] = useState(cart?.type.toLowerCase() ?? "rental");
  const [rentalStatus, setRentalStatus] = useState("rented");
  const [alerts, setAlerts] = useState({ geofence: true, speed: true, battery: true, afterhours: false });
  const [perms, setPerms]   = useState({ immobilizer: true, siren: false, geofence: true, trips: false });
  const [radius, setRadius] = useState(500);

  const S: React.CSSProperties = { background: "var(--bg-elevated)", border: "1px solid var(--border)", color: "var(--text-primary)", padding: "8px 12px", borderRadius: 8, fontSize: 13 };

  const CardSection = ({ icon, label, iconBg, iconColor }: { icon: React.ReactNode; label: string; iconBg: string; iconColor: string }) => (
    <div style={{ padding: "14px 16px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 10 }}>
      <div style={{ width: 36, height: 36, background: iconBg, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", color: iconColor }}>
        {icon}
      </div>
      <span style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)" }}>{label}</span>
    </div>
  );

  const Row = ({ label, children }: { label: string; children: React.ReactNode }) => (
    <div style={{ padding: "12px 16px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <span style={{ fontSize: 13, color: "var(--text-muted)" }}>{label}</span>
      {children}
    </div>
  );

  const showRenterFields = rentalStatus === "rented" || rentalStatus === "reserved";

  return (
    <div className="dealer-modal-overlay active" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="dealer-modal wide" style={{ maxWidth: 880 }}>
        <div className="dealer-modal-header">
          <h2>
            <Settings size={20} />
            Cart Settings
            <span className="cart-badge">{cart?.type ?? "Rental"}</span>
          </h2>
          <button className="dealer-modal-close" onClick={onClose}>&times;</button>
        </div>

        <div className="dealer-modal-body" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, maxHeight: "75vh", overflowY: "auto" }}>

          {/* ── Left column ── */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

            {/* Assignment */}
            <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, overflow: "hidden" }}>
              <CardSection icon={<Tag size={16} />} label="Assignment" iconBg="linear-gradient(135deg,#dbeafe,#bfdbfe)" iconColor="#2563eb" />
              <Row label="Display Name">
                <input defaultValue={cart?.name ?? "Rental Cart #1"} style={{ ...S, width: 140, textAlign: "right" }} />
              </Row>
              <div style={{ padding: "12px 16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 13, color: "var(--text-muted)" }}>Cart Type</span>
                  <select value={cartType} onChange={e => setCartType(e.target.value)} style={S}>
                    <option value="rental">Rental</option>
                    <option value="demo">Demo / Showroom</option>
                    <option value="shop">Shop Cart</option>
                    <option value="inventory">Unassigned</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Rental Management */}
            {cartType === "rental" && (
              <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, overflow: "hidden" }}>
                <CardSection icon={<CalendarClock size={16} />} label="Rental Management" iconBg="linear-gradient(135deg,#fef3c7,#fde68a)" iconColor="#d97706" />
                <Row label="Rental Status">
                  <select value={rentalStatus} onChange={e => setRentalStatus(e.target.value)} style={S}>
                    <option value="available">Available</option>
                    <option value="rented">Currently Rented</option>
                    <option value="reserved">Reserved</option>
                    <option value="maintenance">In Maintenance</option>
                  </select>
                </Row>

                {showRenterFields && (
                  <>
                    <div style={{ padding: "10px 16px", background: "linear-gradient(135deg,rgba(251,191,36,0.1),rgba(245,158,11,0.05))", borderBottom: "1px solid var(--border)" }}>
                      <span style={{ fontSize: 11, fontWeight: 600, color: "#d97706", textTransform: "uppercase", letterSpacing: "0.5px" }}>Renter Information</span>
                    </div>
                    <Row label="Renter Name">
                      <input defaultValue={cart?.renter ?? ""} placeholder="Full name" style={{ ...S, width: 150, textAlign: "right" }} />
                    </Row>
                    <Row label="Phone">
                      <input type="tel" defaultValue="(813) 555-0147" style={{ ...S, width: 150, textAlign: "right" }} />
                    </Row>
                    <Row label="Email">
                      <input type="email" defaultValue="renter@email.com" style={{ ...S, width: 170, textAlign: "right" }} />
                    </Row>

                    <div style={{ padding: "10px 16px", background: "linear-gradient(135deg,rgba(59,130,246,0.1),rgba(37,99,235,0.05))", borderBottom: "1px solid var(--border)" }}>
                      <span style={{ fontSize: 11, fontWeight: 600, color: "#2563eb", textTransform: "uppercase", letterSpacing: "0.5px" }}>Rental Period</span>
                    </div>
                    <Row label="Start Date"><input type="date" defaultValue="2025-12-24" style={S} /></Row>
                    <Row label="End Date"><input type="date" defaultValue="2025-12-31" style={S} /></Row>

                    {/* App Access */}
                    <div style={{ padding: "10px 16px", background: "linear-gradient(135deg,rgba(139,92,246,0.1),rgba(124,58,237,0.05))", borderBottom: "1px solid var(--border)" }}>
                      <span style={{ fontSize: 11, fontWeight: 600, color: "#7c3aed", textTransform: "uppercase", letterSpacing: "0.5px" }}>Renter App Access</span>
                    </div>
                    <div style={{ padding: 16 }}>
                      <div style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", borderRadius: 10, padding: 12, marginBottom: 14 }}>
                        <div style={{ fontSize: 11, fontWeight: 600, color: "var(--text-muted)", marginBottom: 10, textTransform: "uppercase", letterSpacing: "0.5px" }}>Renter Permissions</div>
                        {[
                          { key: "immobilizer" as const, icon: <Lock size={14} color="#d97706" />, bg: "linear-gradient(135deg,#fef3c7,#fde68a)", label: "Immobilizer", desc: "Lock/unlock cart remotely" },
                          { key: "siren"       as const, icon: <Volume2 size={14} color="#dc2626" />, bg: "linear-gradient(135deg,#fee2e2,#fecaca)", label: "Siren", desc: "Sound alarm to locate cart" },
                          { key: "geofence"    as const, icon: <Radar size={14} color="#16a34a" />, bg: "linear-gradient(135deg,#dcfce7,#bbf7d0)", label: "Geofence Alerts", desc: "Notify if cart leaves zone" },
                          { key: "trips"       as const, icon: <Route size={14} color="#4f46e5" />, bg: "linear-gradient(135deg,#e0e7ff,#c7d2fe)", label: "Trip History", desc: "View past routes and trips" },
                        ].map((p, i, arr) => (
                          <div key={p.key} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 0", borderBottom: i < arr.length - 1 ? "1px solid var(--border)" : "none" }}>
                            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                              <div style={{ width: 28, height: 28, background: p.bg, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center" }}>{p.icon}</div>
                              <div>
                                <div style={{ fontSize: 12, fontWeight: 500, color: "var(--text-primary)" }}>{p.label}</div>
                                <div style={{ fontSize: 10, color: "var(--text-muted)" }}>{p.desc}</div>
                              </div>
                            </div>
                            <Toggle on={perms[p.key]} onChange={() => setPerms(v => ({ ...v, [p.key]: !v[p.key] }))} />
                          </div>
                        ))}
                      </div>
                      <button onClick={() => onToast("App access sent to renter", "success")}
                        style={{ width: "100%", padding: 12, background: "linear-gradient(135deg,#8b5cf6,#7c3aed)", border: "none", borderRadius: 10, color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                        <Send size={14} /> Send App Access to Renter
                      </button>
                      <p style={{ fontSize: 10, color: "var(--text-muted)", margin: "10px 0 0", textAlign: "center" }}>Access automatically expires on rental end date</p>
                    </div>
                    <div style={{ padding: "12px 16px", borderTop: "1px solid var(--border)" }}>
                      <button onClick={() => onToast("Rental cleared", "info")}
                        style={{ width: "100%", padding: 10, background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 8, color: "#dc2626", fontSize: 12, fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
                        <XCircle size={14} /> End Rental &amp; Clear Info
                      </button>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Cart Details */}
            <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, overflow: "hidden" }}>
              <CardSection icon={<Car size={16} />} label="Cart Details" iconBg="linear-gradient(135deg,#ddd6fe,#c4b5fd)" iconColor="#7c3aed" />
              {[
                { label: "Brand",      val: "Club Car",           mono: false, w: 130 },
                { label: "Model",      val: "Tempo",              mono: false, w: 130 },
                { label: "Year",       val: "2024",               mono: false, w: 90  },
                { label: "Serial #",   val: cart?.serial ?? "",   mono: true,  w: 130 },
                { label: "VIN",        val: cart?.vin ?? "",      mono: true,  w: 130 },
                { label: "Powertrain", val: "Lithium",            mono: false, w: 110, last: true },
              ].map((r, i, arr) => (
                <div key={r.label} style={{ padding: "12px 16px", borderBottom: i < arr.length - 1 ? "1px solid var(--border)" : "none" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: 13, color: "var(--text-muted)" }}>{r.label}</span>
                    <input defaultValue={r.val} style={{ ...S, fontFamily: r.mono ? "monospace" : "inherit", width: r.w, textAlign: "right" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* ── Right column ── */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

            {/* Alert Settings */}
            <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, overflow: "hidden" }}>
              <CardSection icon={<Bell size={16} />} label="Alert Settings" iconBg="linear-gradient(135deg,#fef3c7,#fde68a)" iconColor="#d97706" />
              {[
                { key: "geofence"  as const, icon: <MapPin size={14} color="#d97706" />,   bg: "linear-gradient(135deg,#fef3c7,#fde68a)", label: "Geofence Alerts", desc: "Cart leaves boundary" },
                { key: "speed"     as const, icon: <Gauge size={14} color="#ea580c" />,    bg: "linear-gradient(135deg,#ffedd5,#fed7aa)", label: "Speed Alerts",    desc: "Exceeds 15 mph" },
                { key: "battery"   as const, icon: <BatteryLow size={14} color="#dc2626" />, bg: "linear-gradient(135deg,#fee2e2,#fecaca)", label: "Low Battery",  desc: "Below 20%" },
                { key: "afterhours"as const, icon: <Moon size={14} color="#4f46e5" />,     bg: "linear-gradient(135deg,#e0e7ff,#c7d2fe)", label: "After-Hours",   desc: "Movement 10PM–6AM" },
              ].map((a, i, arr) => (
                <div key={a.key} style={{ padding: "12px 16px", borderBottom: i < arr.length - 1 ? "1px solid var(--border)" : "none", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 32, height: 32, background: a.bg, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>{a.icon}</div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 500, color: "var(--text-primary)" }}>{a.label}</div>
                      <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{a.desc}</div>
                    </div>
                  </div>
                  <Toggle on={alerts[a.key]} onChange={() => setAlerts(v => ({ ...v, [a.key]: !v[a.key] }))} />
                </div>
              ))}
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
              {/* Mini map */}
              <div style={{ height: 100, background: "linear-gradient(135deg,#1a4a3a,#0f2e25)", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(74,222,128,0.1) 1px,transparent 1px),linear-gradient(90deg,rgba(74,222,128,0.1) 1px,transparent 1px)", backgroundSize: "20px 20px" }} />
                <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 60, height: 60, border: "2px dashed #4ade80", borderRadius: "50%", opacity: 0.6 }} />
                <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 8, height: 8, background: "#3b82f6", borderRadius: "50%" }} />
              </div>
              <Row label="Zone Name">
                <input defaultValue="Dealership Lot" style={{ ...S, width: 130, textAlign: "right" }} />
              </Row>
              <div style={{ padding: "12px 16px" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 13, color: "var(--text-muted)" }}>Radius</span>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <input type="range" min={100} max={2000} value={radius} onChange={e => setRadius(Number(e.target.value))} style={{ width: 80, accentColor: "var(--success)" }} />
                    <span style={{ fontSize: 13, fontWeight: 600, color: "var(--success)", minWidth: 50 }}>{radius} ft</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="dealer-modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={() => { onToast("Settings saved successfully", "success"); onClose(); }}>
            💾 Save Changes
          </button>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   DIAGNOSTICS MODAL
───────────────────────────────────────────── */
function DiagnosticsModal({ cart, onClose, onToast }: Omit<Props, "modal">) {
  const battery = cart?.battery ?? 85;
  const isOnline = cart?.status === "online";
  const statusColor = isOnline ? "var(--success)" : cart?.status === "warning" ? "#f59e0b" : "#ef4444";

  return (
    <div className="dealer-modal-overlay active" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="dealer-modal wide">
        <div className="dealer-modal-header">
          <h2>
            <Activity size={20} />
            Diagnostics
            <span className="cart-badge">{cart?.name ?? "Cart"}</span>
          </h2>
          <button className="dealer-modal-close" onClick={onClose}>&times;</button>
        </div>

        <div className="dealer-modal-body">
          {/* Status pills */}
          <div style={{ display: "flex", gap: 12, marginBottom: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 12px", background: isOnline ? "var(--success-bg)" : "var(--bg-elevated)", borderRadius: 20, fontSize: 13, color: statusColor }}>
              <span style={{ width: 8, height: 8, background: statusColor, borderRadius: "50%", display: "inline-block" }} />
              {isOnline ? "Online" : cart?.status === "warning" ? "Warning" : "Offline"}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 12px", background: "var(--bg-elevated)", borderRadius: 20, fontSize: 13, color: "var(--text-secondary)" }}>
              <Info size={12} /> {cart?.lastSeen ?? "Just now"}
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 6, padding: "6px 12px", background: "var(--bg-elevated)", borderRadius: 20, fontSize: 13, color: "var(--text-secondary)" }}>
              <Activity size={12} /> 47 days uptime
            </div>
          </div>

          {/* 4-card grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 16 }}>
            {[
              { icon: <BatteryCharging size={28} color="var(--success)" />, val: battery !== null ? `${battery}%` : "--", label: "Cart Battery", bar: battery, barColor: "var(--success)" },
              { icon: <Cpu size={28} color="var(--success)" />,             val: "98%", label: "Tracker Battery", bar: 98,  barColor: "var(--success)" },
              { icon: <Signal size={28} color="var(--success)" />,          val: "4",   label: "Signal Bars",     bar: null, sub: "LTE" },
              { icon: <Navigation size={28} color="var(--success)" />,      val: "3m",  label: "GPS Accuracy",    bar: null, sub: "8 satellites" },
            ].map(c => (
              <div key={c.label} className="modal-card" style={{ textAlign: "center", margin: 0 }}>
                <div style={{ marginBottom: 8 }}>{c.icon}</div>
                <div style={{ fontSize: 28, fontWeight: 700, color: "var(--text-primary)" }}>{c.val}</div>
                <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{c.label}</div>
                {c.bar !== null
                  ? <div style={{ marginTop: 8, height: 4, background: "var(--bg-elevated)", borderRadius: 2 }}>
                      <div style={{ width: `${c.bar}%`, height: "100%", background: c.barColor, borderRadius: 2 }} />
                    </div>
                  : <div style={{ marginTop: 8, fontSize: 11, color: "var(--success)" }}>{c.sub}</div>
                }
              </div>
            ))}
          </div>

          {/* Status row */}
          <div style={{ display: "flex", gap: 16, marginBottom: 16 }}>
            <div className="modal-card" style={{ flex: 1, margin: 0, background: "var(--success-bg)", border: "1px solid var(--success)" }}>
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
                { label: "Tracker Model", val: "CartHawk Pro v2",   mono: false },
                { label: "IMEI",          val: "356938035643809",   mono: true  },
                { label: "Install Date",  val: "Nov 1, 2024",       mono: false },
                { label: "Tracker ID",    val: "CT-2024-00890",     mono: true  },
              ].map(r => (
                <div key={r.label}>
                  <div style={{ fontSize: 11, color: "var(--text-muted)", marginBottom: 2 }}>{r.label}</div>
                  <div style={{ fontSize: 13, color: "var(--text-primary)", fontWeight: 500, fontFamily: r.mono ? "monospace" : "inherit" }}>{r.val}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="dealer-modal-footer">
          <button className="btn btn-secondary" onClick={() => onToast("Running diagnostic test...", "info")} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <Activity size={14} /> Run Test
          </button>
          <button className="btn btn-primary" onClick={onClose}>Done</button>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   HISTORY MODAL
───────────────────────────────────────────── */
type HistFilter = "all" | "security" | "alerts" | "geofence";

const HIST = [
  { type: "security", dot: "#dc2626", icon: <Lock size={16} color="#dc2626" />,          iconBg: "linear-gradient(135deg,#fee2e2,#fecaca)", title: "Cart Immobilized",      desc: "Remotely locked by Dave M.",         time: "2:15 PM", section: "Today"     },
  { type: "security", dot: "#16a34a", icon: <Unlock size={16} color="#16a34a" />,         iconBg: "linear-gradient(135deg,#dcfce7,#bbf7d0)", title: "Cart Unlocked",          desc: "Remotely unlocked by Dave M.",       time: "3:42 PM", section: "Today"     },
  { type: "alerts",   dot: "#3b82f6", icon: <MapPin size={16} color="#2563eb" />,          iconBg: "linear-gradient(135deg,#dbeafe,#bfdbfe)", title: "Location Update",        desc: "Hyde Park, Tampa – 1.2 mi away",    time: "4:18 PM", section: "Today"     },
  { type: "security", dot: "#f59e0b", icon: <Volume2 size={16} color="#d97706" />,         iconBg: "linear-gradient(135deg,#fef3c7,#fde68a)", title: "Siren Triggered",        desc: "30 second alarm by Dave M.",         time: "4:55 PM", section: "Yesterday" },
  { type: "geofence", dot: "#16a34a", icon: <CheckCircle size={16} color="#16a34a" />,     iconBg: "linear-gradient(135deg,#dcfce7,#bbf7d0)", title: "Entered Safe Zone",      desc: '"Dealership Lot" – back on property',time: "5:10 PM", section: "Yesterday" },
  { type: "alerts",   dot: "#f59e0b", icon: <Moon size={16} color="#d97706" />,            iconBg: "linear-gradient(135deg,#fef3c7,#fde68a)", title: "After Hours Movement",   desc: "Moved at 2:47 AM – auto-immobilized",time: "Mon",    section: "This Week" },
  { type: "geofence", dot: "#dc2626", icon: <AlertTriangle size={16} color="#dc2626" />,   iconBg: "linear-gradient(135deg,#fee2e2,#fecaca)", title: "Left Safe Zone",         desc: '"Dealership Lot" – cart left property',time: "Mon", section: "This Week" },
  { type: "security", dot: "#3b82f6", icon: <UserCheck size={16} color="#2563eb" />,       iconBg: "linear-gradient(135deg,#dbeafe,#bfdbfe)", title: "Rental Started",         desc: "Marcus Thompson – 7 day rental",     time: "Dec 24", section: "This Week" },
];

function HistoryModal({ cart, onClose, onToast }: Omit<Props, "modal">) {
  const [filter, setFilter] = useState<HistFilter>("all");

  const sections = ["Today", "Yesterday", "This Week"];
  const visible  = HIST.filter(i => filter === "all" || i.type === filter);

  return (
    <div className="dealer-modal-overlay active" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="dealer-modal" style={{ maxWidth: 560 }}>

        <div className="dealer-modal-header" style={{ borderBottom: "none", paddingBottom: 0 }}>
          <h2 style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, background: "linear-gradient(135deg,var(--accent),#6366f1)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <History size={18} color="#fff" />
            </div>
            <div>
              <div style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)" }}>Activity History</div>
              <div style={{ fontSize: 12, fontWeight: 500, color: "var(--text-secondary)" }}>{cart?.name ?? "Cart"}</div>
            </div>
          </h2>
          <button className="dealer-modal-close" onClick={onClose}>&times;</button>
        </div>

        <div className="dealer-modal-body" style={{ paddingTop: 12 }}>
          {/* Stats */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 10, marginBottom: 16 }}>
            {[
              { n: 12, label: "EVENTS",   color: "var(--text-primary)" },
              { n: 4,  label: "SECURITY", color: "#dc2626" },
              { n: 3,  label: "GEOFENCE", color: "#16a34a" },
              { n: 2,  label: "ALERTS",   color: "#f59e0b" },
            ].map(s => (
              <div key={s.label} style={{ background: "var(--bg-elevated)", borderRadius: 10, padding: 12, textAlign: "center" }}>
                <div style={{ fontSize: 20, fontWeight: 700, color: s.color }}>{s.n}</div>
                <div style={{ fontSize: 10, color: "var(--text-muted)", textTransform: "uppercase" }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Filter tabs */}
          <div style={{ display: "flex", gap: 6, marginBottom: 16, padding: 4, background: "var(--bg-elevated)", borderRadius: 10 }}>
            {(["all","security","alerts","geofence"] as HistFilter[]).map(f => (
              <button key={f} onClick={() => setFilter(f)}
                style={{ flex: 1, background: filter === f ? "var(--bg-card)" : "transparent", color: filter === f ? "var(--text-primary)" : "var(--text-secondary)", border: "none", padding: "8px 12px", borderRadius: 8, fontSize: 12, fontWeight: filter === f ? 600 : 500, cursor: "pointer", boxShadow: filter === f ? "0 1px 3px rgba(0,0,0,0.1)" : "none", textTransform: "capitalize" }}>
                {f === "all" ? "All" : f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>

          {/* Timeline */}
          <div style={{ maxHeight: 340, overflowY: "auto", paddingRight: 4 }}>
            {sections.map(section => {
              const rows = visible.filter(i => i.section === section);
              if (!rows.length) return null;
              return (
                <div key={section}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                    <div style={{ fontSize: 11, fontWeight: 700, color: "var(--text-primary)", textTransform: "uppercase", letterSpacing: "0.5px" }}>{section}</div>
                    <div style={{ flex: 1, height: 1, background: "var(--border)" }} />
                  </div>
                  <div style={{ position: "relative", paddingLeft: 24, marginBottom: 20 }}>
                    <div style={{ position: "absolute", left: 7, top: 4, bottom: 4, width: 2, background: "linear-gradient(to bottom,var(--border),transparent)", borderRadius: 1 }} />
                    {rows.map((item, idx) => (
                      <div key={idx} style={{ position: "relative", marginBottom: idx < rows.length - 1 ? 16 : 0 }}>
                        <div style={{ position: "absolute", left: -20, top: 4, width: 10, height: 10, background: item.dot, borderRadius: "50%", border: "2px solid var(--bg-card)" }} />
                        <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 10, padding: "12px 14px", display: "flex", alignItems: "center", gap: 12 }}>
                          <div style={{ width: 36, height: 36, background: item.iconBg, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                            {item.icon}
                          </div>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-primary)" }}>{item.title}</div>
                            <div style={{ fontSize: 11, color: "var(--text-secondary)" }}>{item.desc}</div>
                          </div>
                          <div style={{ fontSize: 11, color: "var(--text-muted)", whiteSpace: "nowrap" }}>{item.time}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="dealer-modal-footer" style={{ borderTop: "1px solid var(--border)", paddingTop: 16 }}>
          <button className="btn btn-secondary" onClick={() => onToast("Exporting activity history...", "info")} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <Download size={14} /> Export CSV
          </button>
          <button className="btn btn-primary" onClick={onClose}>Close</button>
        </div>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   MAIN EXPORT
───────────────────────────────────────────── */
export default function CartPanelModals({ cart, modal, onClose, onToast }: Props) {
  if (!modal || !cart) return null;
  if (modal === "settings")    return <SettingsModal    cart={cart} onClose={onClose} onToast={onToast} />;
  if (modal === "diagnostics") return <DiagnosticsModal cart={cart} onClose={onClose} onToast={onToast} />;
  if (modal === "history")     return <HistoryModal     cart={cart} onClose={onClose} onToast={onToast} />;
  return null;
}
