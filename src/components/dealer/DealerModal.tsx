"use client";
import { useState } from "react";
import {
  X, MapPin, Settings, Activity, History, Eye, MessageCircle,
  Calendar, CalendarPlus, Lock, Volume2, Bell as BellIcon, Battery,
  Wifi, Navigation, Send, Phone, Mail, CheckCircle,
  AlertTriangle, Gauge, Thermometer, Shield, Camera, Image,
  MessageSquare, Zap, Wrench, Gift, BatteryLow
} from "lucide-react";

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

  if (!type) return null;

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => { setToast(""); onClose(); }, 1500);
  };

  return (
    <div className="dealer-modal-overlay active" onClick={onClose}>
      <div className={`dealer-modal${type === "schedule" ? " wide" : type === "contact" ? " narrow" : ""}`} onClick={e => e.stopPropagation()}>
        {/* Header */}
        <div className="dealer-modal-header">
          <h2>
            {type === "tracking" && <><MapPin size={20} color="var(--accent)" /> Live Tracking — {data.cartName}</>}
            {type === "settings" && <><Settings size={20} color="var(--accent)" /> Cart Settings — {data.cartName}</>}
            {type === "diagnostics" && <><Activity size={20} color="var(--accent)" /> Diagnostics — {data.cartName}</>}
            {type === "history" && <><History size={20} color="var(--accent)" /> Trip History — {data.cartName}</>}
            {type === "customer-view" && <><Eye size={20} color="var(--accent)" /> Customer Details</>}
            {type === "contact" && <><MessageCircle size={20} /> Contact</>}
            {type === "schedule" && <><CalendarPlus size={20} /> Schedule Service</>}
            {type === "photo" && <><Camera size={20} color="var(--accent)" /> Cart Photo — {data.cartModel}</>}
          </h2>
          <button className="dealer-modal-close" onClick={onClose}>&times;</button>
        </div>

        {/* Body */}
        <div className="dealer-modal-body" style={type === "schedule" ? { display: "grid", gridTemplateColumns: "220px 1fr", gap: 20 } : undefined}>
          {/* TRACKING MODAL */}
          {type === "tracking" && (
            <div>
              <div style={{ background: "var(--bg-elevated)", borderRadius: 12, height: 280, display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid var(--border)", marginBottom: 20, position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", inset: 0, background: "linear-gradient(135deg, rgba(22,163,74,0.05) 0%, rgba(59,130,246,0.05) 100%)" }} />
                <div style={{ textAlign: "center", zIndex: 1 }}>
                  <Navigation size={40} color="var(--accent)" />
                  <div style={{ fontSize: 14, color: "var(--text-secondary)", marginTop: 8 }}>Live map view</div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 4 }}>Pine Valley Golf Club Area</div>
                  <div style={{ fontSize: 11, fontFamily: "monospace", color: "var(--accent)", marginTop: 8, background: "var(--accent-dim)", padding: "4px 12px", borderRadius: 6 }}>39.7867° N, 74.9573° W</div>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 20 }}>
                <div style={{ background: "var(--bg-elevated)", padding: 14, borderRadius: 10, textAlign: "center", border: "1px solid var(--border)" }}>
                  <Battery size={18} color="var(--success)" />
                  <div style={{ fontSize: 18, fontWeight: 700, marginTop: 6 }}>85%</div>
                  <div style={{ fontSize: 10, color: "var(--text-muted)", textTransform: "uppercase" }}>Battery</div>
                </div>
                <div style={{ background: "var(--bg-elevated)", padding: 14, borderRadius: 10, textAlign: "center", border: "1px solid var(--border)" }}>
                  <Wifi size={18} color="var(--info)" />
                  <div style={{ fontSize: 18, fontWeight: 700, marginTop: 6 }}>Strong</div>
                  <div style={{ fontSize: 10, color: "var(--text-muted)", textTransform: "uppercase" }}>Signal</div>
                </div>
                <div style={{ background: "var(--bg-elevated)", padding: 14, borderRadius: 10, textAlign: "center", border: "1px solid var(--border)" }}>
                  <Gauge size={18} color="var(--warning)" />
                  <div style={{ fontSize: 18, fontWeight: 700, marginTop: 6 }}>0 mph</div>
                  <div style={{ fontSize: 10, color: "var(--text-muted)", textTransform: "uppercase" }}>Speed</div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => showToast("Cart immobilized successfully")}><Lock size={14} /> Immobilize</button>
                <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => showToast("Siren activated")}><Volume2 size={14} /> Sound Siren</button>
                <button className="btn btn-secondary" style={{ flex: 1 }} onClick={() => showToast("Alert sent to customer")}><BellIcon size={14} /> Send Alert</button>
              </div>
            </div>
          )}

          {/* SETTINGS MODAL */}
          {type === "settings" && (
            <div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
                <div>
                  <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 6 }}>Display Name</label>
                  <input type="text" defaultValue={data.cartName} style={{ width: "100%", padding: "10px 12px", background: "var(--bg-input)", border: "1px solid var(--border)", borderRadius: 8, color: "var(--text-primary)", fontSize: 13, fontFamily: "var(--font-main)" }} />
                </div>
                <div>
                  <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 6 }}>Cart Type</label>
                  <select defaultValue={data.cartType?.toLowerCase() || "rental"} style={{ width: "100%", padding: "10px 12px", background: "var(--bg-input)", border: "1px solid var(--border)", borderRadius: 8, color: "var(--text-primary)", fontSize: 13, fontFamily: "var(--font-main)" }}>
                    <option value="rental">Rental</option>
                    <option value="demo">Demo</option>
                    <option value="inventory">Inventory</option>
                    <option value="customer">Customer</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 6 }}>Brand</label>
                  <select style={{ width: "100%", padding: "10px 12px", background: "var(--bg-input)", border: "1px solid var(--border)", borderRadius: 8, color: "var(--text-primary)", fontSize: 13, fontFamily: "var(--font-main)" }}>
                    <option>Club Car</option>
                    <option>E-Z-GO</option>
                    <option>Yamaha</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 6 }}>Model</label>
                  <input type="text" defaultValue={data.cartModel || "Tempo"} style={{ width: "100%", padding: "10px 12px", background: "var(--bg-input)", border: "1px solid var(--border)", borderRadius: 8, color: "var(--text-primary)", fontSize: 13, fontFamily: "var(--font-main)" }} />
                </div>
              </div>
              <div style={{ marginTop: 20, padding: 16, background: "var(--bg-elevated)", borderRadius: 10, border: "1px solid var(--border)" }}>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}><Shield size={14} color="var(--accent)" /> Security Settings</div>
                <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                  {["After Hours Protection", "Geofence Alerts", "Speed Alerts", "Low Battery Alerts"].map(s => (
                    <label key={s} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 13, color: "var(--text-primary)" }}>
                      {s}
                      <input type="checkbox" defaultChecked style={{ accentColor: "var(--accent)" }} />
                    </label>
                  ))}
                </div>
              </div>
              <div style={{ display: "flex", gap: 10, marginTop: 20 }}>
                <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => showToast("Settings saved successfully")}><CheckCircle size={14} /> Save Settings</button>
                <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
              </div>
            </div>
          )}

          {/* DIAGNOSTICS MODAL */}
          {type === "diagnostics" && (
            <div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
                {[
                  { icon: <Battery size={18} color="#22c55e" />, label: "Battery", value: "85%", status: "Healthy", color: "#22c55e" },
                  { icon: <Thermometer size={18} color="#3b82f6" />, label: "Motor Temp", value: "142°F", status: "Normal", color: "#3b82f6" },
                  { icon: <Wifi size={18} color="#8b5cf6" />, label: "Signal", value: "-67 dBm", status: "Strong", color: "#8b5cf6" },
                  { icon: <Gauge size={18} color="#f59e0b" />, label: "Odometer", value: "1,247 mi", status: "Active", color: "#f59e0b" },
                ].map((d, i) => (
                  <div key={i} style={{ background: "var(--bg-elevated)", padding: 16, borderRadius: 10, border: "1px solid var(--border)" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>{d.icon}<span style={{ fontSize: 12, fontWeight: 600, color: "var(--text-secondary)" }}>{d.label}</span></div>
                    <div style={{ fontSize: 22, fontWeight: 700 }}>{d.value}</div>
                    <div style={{ fontSize: 11, color: d.color, marginTop: 4, display: "flex", alignItems: "center", gap: 4 }}><CheckCircle size={10} /> {d.status}</div>
                  </div>
                ))}
              </div>
              <div style={{ background: "var(--bg-elevated)", padding: 16, borderRadius: 10, border: "1px solid var(--border)" }}>
                <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}><AlertTriangle size={14} color="var(--warning)" /> Active Fault Codes</div>
                <div style={{ padding: 12, background: "var(--warning-bg)", borderRadius: 8, display: "flex", alignItems: "center", gap: 10 }}>
                  <AlertTriangle size={16} color="var(--warning)" />
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-primary)" }}>E-23: Motor Temperature Warning</div>
                    <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>Motor temp above normal range. Monitor closely.</div>
                  </div>
                </div>
              </div>
              <button className="btn btn-primary" style={{ width: "100%", marginTop: 16 }} onClick={() => showToast("Diagnostics report exported")}>
                Export Full Report
              </button>
            </div>
          )}

          {/* HISTORY MODAL */}
          {type === "history" && (
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 12 }}>Recent Trips</div>
              {[
                { date: "Today", from: "Showroom Bay 3", to: "Demo Area", dist: "2.3 mi", dur: "18 min", time: "9:15 AM - 9:33 AM" },
                { date: "Today", from: "Front Lot", to: "Showroom Bay 3", dist: "0.4 mi", dur: "3 min", time: "8:45 AM - 8:48 AM" },
                { date: "Yesterday", from: "Dealership", to: "Pine Valley Country Club", dist: "8.7 mi", dur: "32 min", time: "2:00 PM - 2:32 PM" },
                { date: "Yesterday", from: "Charging Station", to: "Dealership", dist: "0.2 mi", dur: "2 min", time: "7:30 AM - 7:32 AM" },
              ].map((t, i) => (
                <div key={i} style={{ padding: "14px 0", borderBottom: i < 3 ? "1px solid var(--border)" : "none", display: "flex", alignItems: "center", gap: 14 }}>
                  <div style={{ width: 36, height: 36, background: "var(--accent-dim)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Navigation size={16} color="var(--accent)" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", justifyContent: "space-between" }}>
                      <span style={{ fontSize: 13, fontWeight: 600 }}>{t.from} → {t.to}</span>
                      <span style={{ fontSize: 11, color: "var(--text-muted)" }}>{t.date}</span>
                    </div>
                    <div style={{ display: "flex", gap: 12, marginTop: 4, fontSize: 11, color: "var(--text-muted)" }}>
                      <span>{t.dist}</span>
                      <span>{t.dur}</span>
                      <span>{t.time}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* CUSTOMER VIEW MODAL */}
          {type === "customer-view" && (
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
                <div style={{ width: 56, height: 56, background: "linear-gradient(135deg, #3b82f6, #1d4ed8)", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 20 }}>{data.initials}</div>
                <div>
                  <div style={{ fontSize: 18, fontWeight: 700 }}>{data.customerName}</div>
                  <div style={{ fontSize: 13, color: "var(--text-muted)", display: "flex", alignItems: "center", gap: 6, marginTop: 2 }}><Mail size={12} /> {data.email}</div>
                  <div style={{ fontSize: 13, color: "var(--text-muted)", display: "flex", alignItems: "center", gap: 6, marginTop: 2 }}><Phone size={12} /> {data.phone || "(555) 123-4567"}</div>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 20 }}>
                <div style={{ background: "var(--bg-elevated)", padding: 16, borderRadius: 10, border: "1px solid var(--border)" }}>
                  <div style={{ fontSize: 11, color: "var(--text-muted)", textTransform: "uppercase", marginBottom: 4 }}>Cart</div>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{data.cart || "Club Car Tempo 2024"}</div>
                </div>
                <div style={{ background: "var(--bg-elevated)", padding: 16, borderRadius: 10, border: "1px solid var(--border)" }}>
                  <div style={{ fontSize: 11, color: "var(--text-muted)", textTransform: "uppercase", marginBottom: 4 }}>Battery</div>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>{data.battery || "85%"}</div>
                </div>
                <div style={{ background: "var(--bg-elevated)", padding: 16, borderRadius: 10, border: "1px solid var(--border)" }}>
                  <div style={{ fontSize: 11, color: "var(--text-muted)", textTransform: "uppercase", marginBottom: 4 }}>Status</div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: "var(--success)", display: "flex", alignItems: "center", gap: 6 }}><span style={{ width: 6, height: 6, background: "var(--success)", borderRadius: "50%" }} /> Online</div>
                </div>
                <div style={{ background: "var(--bg-elevated)", padding: 16, borderRadius: 10, border: "1px solid var(--border)" }}>
                  <div style={{ fontSize: 11, color: "var(--text-muted)", textTransform: "uppercase", marginBottom: 4 }}>Member Since</div>
                  <div style={{ fontSize: 14, fontWeight: 600 }}>Jan 2024</div>
                </div>
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <button className="btn btn-primary" style={{ flex: 1 }} onClick={() => showToast("Navigating to tracking...")}><MapPin size={14} /> Track Cart</button>
                <button className="btn btn-secondary" style={{ flex: 1 }}><MessageCircle size={14} /> Message</button>
              </div>
            </div>
          )}

          {/* CONTACT MODAL */}
          {type === "contact" && (
            <div>
              {/* Customer Info */}
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16, paddingBottom: 16, borderBottom: "1px solid var(--border)" }}>
                <div className="modal-customer-avatar" style={{ width: 44, height: 44, fontSize: 16 }}>{data.initials}</div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600 }}>{data.customerName}</div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{data.email}</div>
                  {data.phone && <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{data.phone}</div>}
                </div>
              </div>

              {/* Email / Call / SMS buttons */}
              <div style={{ display: "flex", gap: 8, marginBottom: 16 }}>
                <button className="modal-card" style={{ flex: 1, margin: 0, padding: 16, textAlign: "center", cursor: "pointer", border: "none" }} onClick={() => showToast("Opening email to " + data.customerName + "...")}>
                  <Mail size={24} style={{ stroke: "var(--success)", marginBottom: 6, display: "block", margin: "0 auto 6px" }} />
                  <div style={{ fontSize: 13, fontWeight: 600 }}>Email</div>
                </button>
                <button className="modal-card" style={{ flex: 1, margin: 0, padding: 16, textAlign: "center", cursor: "pointer", border: "none" }} onClick={() => showToast("Calling " + data.customerName + "...")}>
                  <Phone size={24} style={{ stroke: "var(--accent)", marginBottom: 6, display: "block", margin: "0 auto 6px" }} />
                  <div style={{ fontSize: 13, fontWeight: 600 }}>Call</div>
                </button>
                <button className="modal-card" style={{ flex: 1, margin: 0, padding: 16, textAlign: "center", cursor: "pointer", border: "none" }} onClick={() => showToast("SMS sent to " + data.customerName + "...")}>
                  <MessageSquare size={24} style={{ stroke: "var(--purple)", marginBottom: 6, display: "block", margin: "0 auto 6px" }} />
                  <div style={{ fontSize: 13, fontWeight: 600 }}>SMS</div>
                </button>
              </div>

              {/* Quick Send */}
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

          {/* SCHEDULE SERVICE MODAL */}
          {type === "schedule" && (
            <>
              {/* Left: Customer & Fault */}
              <div>
                <div className="modal-card" style={{ margin: "0 0 12px 0", textAlign: "center", padding: 16 }}>
                  <div className="modal-customer-avatar" style={{ margin: "0 auto 10px", width: 56, height: 56, fontSize: 20 }}>{data.initials || (data.customerName || "JD").split(" ").map((n: string) => n[0]).join("").slice(0,2)}</div>
                  <div style={{ fontSize: 15, fontWeight: 600 }}>{data.customerName}</div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{data.cart || "Club Car Tempo 2024"}</div>
                </div>
                <div className="modal-card" style={{ margin: 0, background: "var(--danger-bg)", borderColor: "var(--danger)" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <AlertTriangle size={24} style={{ stroke: "var(--danger)" }} />
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: "var(--danger)" }}>E-23</div>
                      <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Motor Temp</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right: Time Slots */}
              <div>
                <div className="modal-card" style={{ margin: 0 }}>
                  <div className="modal-card-header"><Calendar size={14} /> Available Slots</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                    {[
                      { day: "Tomorrow", date: "Dec 24", times: ["9 AM", "2 PM"] },
                      { day: "Thursday", date: "Dec 26", times: ["10 AM", "1 PM", "3 PM"] },
                      { day: "Friday",   date: "Dec 27", times: ["9 AM", "11 AM"] },
                    ].map((slot, i) => (
                      <div key={i} onClick={() => setSelectedSlot(i)} style={{ display: "flex", alignItems: "center", gap: 12, padding: 10, background: "var(--bg-elevated)", borderRadius: "var(--radius-md)", cursor: "pointer", border: selectedSlot === i ? "2px solid var(--success)" : "2px solid transparent" }}>
                        <div style={{ minWidth: 80 }}>
                          <div style={{ fontWeight: 600, fontSize: 13 }}>{slot.day}</div>
                          <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{slot.date}</div>
                        </div>
                        <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                          {slot.times.map(t => (
                            <span key={t} style={{ padding: "4px 10px", background: "var(--bg-card)", borderRadius: "var(--radius-sm)", fontSize: 12 }}>{t}</span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* PHOTO MODAL */}
          {type === "photo" && (
            <div style={{ textAlign: "center" }}>
              {data.hasPhoto ? (
                <div style={{ background: "linear-gradient(135deg, #1e3a5f, #0f172a)", borderRadius: 12, height: 300, display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid var(--border)" }}>
                  <div>
                    <Image size={48} color="var(--accent)" />
                    <div style={{ color: "var(--text-secondary)", marginTop: 8 }}>Photo of {data.cartModel}</div>
                  </div>
                </div>
              ) : (
                <div style={{ background: "var(--bg-elevated)", borderRadius: 12, height: 300, display: "flex", alignItems: "center", justifyContent: "center", border: "2px dashed var(--border)" }}>
                  <div>
                    <Camera size={48} color="var(--text-muted)" />
                    <div style={{ color: "var(--text-muted)", marginTop: 8 }}>No photo uploaded</div>
                    <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => showToast("Upload feature coming soon")}>Upload Photo</button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="dealer-modal-footer" style={type === "schedule" ? { justifyContent: "space-between" } : undefined}>
          {type === "contact" && (
            <button className="btn btn-secondary" onClick={onClose}>Done</button>
          )}
          {type === "schedule" && (
            <>
              <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
              <button className="btn btn-primary" onClick={() => showToast("Service scheduled for " + data.customerName)}>
                <CheckCircle size={14} /> Confirm
              </button>
            </>
          )}
          {type !== "contact" && type !== "schedule" && (
            <button className="btn btn-secondary" onClick={onClose}>Close</button>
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
  );
}
