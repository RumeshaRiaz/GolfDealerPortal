"use client";
import { useDealer } from "@/context/DealerContext";
import { DealerModalType, DealerModalData } from "../DealerModal";
import {
  Moon, Lock, Bell, Settings, Car, Wifi, AlertTriangle, Wrench,
  Activity, Shield, MapPin, Eye, MessageCircle, Calendar, Check,
  Truck, List, Building2, Plus, History, MapPinOff, UserPlus,
  User, Navigation, ArrowRightLeft, ShieldCheck, Volume2, Cpu,
  Gauge, Camera, Image
} from "lucide-react";

interface Props {
  openModal?: (type: DealerModalType, data?: DealerModalData) => void;
  onAddCart?: () => void;
}

export default function DashboardSection({ openModal, onAddCart }: Props) {
  const { setSection, setSettingsTab } = useDealer();

  return (
    <div id="dealer-dashboard-wrap">
    <div id="dealer-dashboard">

      {/* After Hours Active Banner */}
      <div style={{ background: "linear-gradient(135deg,#1e1b4b 0%,#312e81 100%)", borderRadius: 12, padding: "16px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20, border: "1px solid rgba(139,92,246,0.3)", boxShadow: "0 4px 16px rgba(99,102,241,0.15)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 48, height: 48, background: "rgba(139,92,246,0.2)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Moon size={24} color="#a78bfa" />
          </div>
          <div>
            <div style={{ fontSize: 16, fontWeight: 600, color: "#fff", display: "flex", alignItems: "center", gap: 8 }}>
              After Hours Protection Active
              <span style={{ width: 8, height: 8, background: "#22c55e", borderRadius: "50%", display: "inline-block", boxShadow: "0 0 8px rgba(34,197,94,0.5)", animation: "pulse 2s infinite" }} />
            </div>
            <div style={{ fontSize: 13, color: "#a5b4fc", marginTop: 2 }}>Monitoring 245 of 247 carts &bull; Window: 6:00 PM - 7:00 AM</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 11, color: "#a5b4fc", textTransform: "uppercase", marginBottom: 2 }}>Response Actions</div>
            <div style={{ display: "flex", gap: 6 }}>
              <span style={{ fontSize: 11, color: "#fff", background: "rgba(239,68,68,0.3)", padding: "4px 8px", borderRadius: 6, display: "inline-flex", alignItems: "center", gap: 4 }}>
                <Lock size={10} /> Immobilize
              </span>
              <span style={{ fontSize: 11, color: "#fff", background: "rgba(59,130,246,0.3)", padding: "4px 8px", borderRadius: 6, display: "inline-flex", alignItems: "center", gap: 4 }}>
                <Bell size={10} /> Alert
              </span>
            </div>
          </div>
          <div style={{ width: 1, height: 40, background: "rgba(139,92,246,0.3)" }} />
          <div style={{ textAlign: "center" }}>
            <div style={{ fontSize: 20, fontWeight: 700, color: "#fff" }}>2</div>
            <div style={{ fontSize: 10, color: "#a5b4fc", textTransform: "uppercase" }}>Exempt</div>
          </div>
          <button onClick={() => { setSettingsTab("fleet"); setSection("settings"); }} style={{ background: "rgba(139,92,246,0.2)", border: "1px solid rgba(139,92,246,0.4)", color: "#c7d2fe", padding: "8px 14px", borderRadius: 8, fontSize: 12, fontWeight: 500, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 6, fontFamily: "var(--font-main)" }}>
            <Settings size={14} /> Configure
          </button>
        </div>
      </div>

      {/* Welcome Banner */}
      <div className="welcome-banner">
        <div className="welcome-content">
          <h2>Thanks for being a valued partner!</h2>
          <p>You&apos;ve been with us for 2 years and helped 247 customers protect their carts with CartHawk tracking.</p>
        </div>
        <div className="welcome-stat">
          <div className="value">$24,850</div>
          <div className="label">Lifetime earnings</div>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="metrics-grid">
        <div className="metric-card card-blue" style={{ cursor: "pointer" }} onClick={() => setSection("fleet")}>
          <div className="card-top">
            <div className="card-info">
              <div className="metric-label">Total Carts</div>
              <div className="metric-row">
                <div className="metric-value">247</div>
                <div className="trend up"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: 12, height: 12 }}><path d="M18 15l-6-6-6 6" /></svg>+12</div>
              </div>
            </div>
            <div className="donut-mini">
              <svg width="60" height="60" viewBox="0 0 60 60"><circle className="donut-segment" cx="30" cy="30" r="24" stroke="var(--accent)" strokeDasharray="141 151" /><circle className="donut-segment" cx="30" cy="30" r="24" stroke="var(--text-muted)" strokeDasharray="10 151" strokeDashoffset="-141" /></svg>
              <div className="donut-center-mini"><Car size={18} color="var(--accent)" /></div>
            </div>
          </div>
          <div className="card-bottom">
            <div className="legend-compact">
              <div className="legend-item-compact"><span className="legend-dot-sm" style={{ background: "var(--accent)" }} /><strong>231</strong> online</div>
              <div className="legend-item-compact"><span className="legend-dot-sm" style={{ background: "var(--text-muted)" }} /><strong>16</strong> offline</div>
            </div>
            <div className="sparkline-mini"><svg viewBox="0 0 80 28" preserveAspectRatio="none"><path d="M0 24 L10 20 L20 22 L30 16 L40 18 L50 12 L60 14 L70 8 L80 4" fill="none" stroke="var(--accent)" strokeWidth="2" strokeLinecap="round" /></svg></div>
          </div>
        </div>

        <div className="metric-card card-green" style={{ cursor: "pointer" }} onClick={() => setSection("fleet")}>
          <div className="card-top">
            <div className="card-info">
              <div className="metric-label">Online Now</div>
              <div className="metric-row">
                <div className="metric-value">231</div>
                <div className="trend up"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: 12, height: 12 }}><path d="M18 15l-6-6-6 6" /></svg>93.5%</div>
              </div>
            </div>
            <div className="donut-mini">
              <svg width="60" height="60" viewBox="0 0 60 60"><circle className="donut-segment" cx="30" cy="30" r="24" stroke="var(--success)" strokeDasharray="135 151" /><circle className="donut-segment" cx="30" cy="30" r="24" stroke="var(--warning)" strokeDasharray="12 151" strokeDashoffset="-135" /><circle className="donut-segment" cx="30" cy="30" r="24" stroke="#ef4444" strokeDasharray="4 151" strokeDashoffset="-147" /></svg>
              <div className="donut-center-mini"><Wifi size={18} color="var(--success)" /></div>
            </div>
          </div>
          <div className="card-bottom">
            <div className="legend-compact">
              <div className="legend-item-compact"><span className="legend-dot-sm" style={{ background: "var(--success)" }} /><strong>219</strong> healthy</div>
              <div className="legend-item-compact"><span className="legend-dot-sm" style={{ background: "var(--warning)" }} /><strong>8</strong> warn</div>
              <div className="legend-item-compact"><span className="legend-dot-sm" style={{ background: "#ef4444" }} /><strong>4</strong> crit</div>
            </div>
            <div className="sparkline-mini"><svg viewBox="0 0 80 28" preserveAspectRatio="none"><path d="M0 14 L10 18 L20 10 L30 16 L40 12 L50 6 L60 14 L70 4 L80 6" fill="none" stroke="var(--success)" strokeWidth="2" strokeLinecap="round" /></svg></div>
          </div>
        </div>

        <div className="metric-card card-orange" style={{ cursor: "pointer" }} onClick={() => setSection("faults")}>
          <div className="card-top">
            <div className="card-info">
              <div className="metric-label">Active Faults</div>
              <div className="metric-row">
                <div className="metric-value">12</div>
                <div className="trend down"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: 12, height: 12 }}><path d="M6 9l6 6 6-6" /></svg>-3</div>
              </div>
            </div>
            <div className="donut-mini">
              <svg width="60" height="60" viewBox="0 0 60 60"><circle className="donut-segment" cx="30" cy="30" r="24" stroke="#ef4444" strokeDasharray="38 151" /><circle className="donut-segment" cx="30" cy="30" r="24" stroke="var(--warning)" strokeDasharray="113 151" strokeDashoffset="-38" /></svg>
              <div className="donut-center-mini"><AlertTriangle size={18} color="var(--warning)" /></div>
            </div>
          </div>
          <div className="card-bottom">
            <div className="legend-compact">
              <div className="legend-item-compact"><span className="legend-dot-sm" style={{ background: "#ef4444" }} /><strong>3</strong> critical</div>
              <div className="legend-item-compact"><span className="legend-dot-sm" style={{ background: "var(--warning)" }} /><strong>9</strong> warnings</div>
            </div>
            <div className="sparkline-mini"><svg viewBox="0 0 80 28" preserveAspectRatio="none"><path d="M0 6 L10 10 L20 8 L30 14 L40 12 L50 18 L60 16 L70 22 L80 20" fill="none" stroke="var(--warning)" strokeWidth="2" strokeLinecap="round" /></svg></div>
          </div>
        </div>

        <div className="metric-card card-purple" style={{ cursor: "pointer" }} onClick={() => setSection("service")}>
          <div className="card-top">
            <div className="card-info">
              <div className="metric-label">Service Requests</div>
              <div className="metric-row">
                <div className="metric-value">5</div>
                <div className="trend up"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: 12, height: 12 }}><path d="M18 15l-6-6-6 6" /></svg>+2</div>
              </div>
            </div>
            <div className="donut-mini">
              <svg width="60" height="60" viewBox="0 0 60 60"><circle className="donut-segment" cx="30" cy="30" r="24" stroke="var(--purple)" strokeDasharray="60 151" /><circle className="donut-segment" cx="30" cy="30" r="24" stroke="#C4B5FD" strokeDasharray="91 151" strokeDashoffset="-60" /></svg>
              <div className="donut-center-mini"><Wrench size={18} color="var(--purple)" /></div>
            </div>
          </div>
          <div className="card-bottom">
            <div className="legend-compact">
              <div className="legend-item-compact"><span className="legend-dot-sm" style={{ background: "var(--purple)" }} /><strong>2</strong> pending</div>
              <div className="legend-item-compact"><span className="legend-dot-sm" style={{ background: "#C4B5FD" }} /><strong>3</strong> in progress</div>
            </div>
            <div className="sparkline-mini"><svg viewBox="0 0 80 28" preserveAspectRatio="none"><path d="M0 20 L10 18 L20 22 L30 16 L40 20 L50 14 L60 18 L70 10 L80 8" fill="none" stroke="var(--purple)" strokeWidth="2" strokeLinecap="round" /></svg></div>
          </div>
        </div>
      </div>

      {/* Fleet Maintenance Alert */}
      <div style={{ background: "linear-gradient(135deg,#fef3c7 0%,#fde68a 100%)", borderRadius: 12, padding: "14px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20, border: "1px solid rgba(217,119,6,0.3)", boxShadow: "0 2px 8px rgba(217,119,6,0.1)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ width: 42, height: 42, background: "rgba(217,119,6,0.15)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Wrench size={22} color="#b45309" />
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: "#92400e", display: "flex", alignItems: "center", gap: 8 }}>
              Fleet Maintenance Due
              <span style={{ background: "#dc2626", color: "#fff", fontSize: 11, padding: "2px 8px", borderRadius: 10, fontWeight: 700 }}>4</span>
            </div>
            <div style={{ fontSize: 12, color: "#a16207", marginTop: 2 }}>4 rental/demo carts need scheduled service</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ display: "flex", gap: 6 }}>
            <span style={{ fontSize: 11, color: "#92400e", background: "rgba(217,119,6,0.15)", padding: "5px 10px", borderRadius: 6, display: "inline-flex", alignItems: "center", gap: 4 }}>
              <Gauge size={12} /> 2 mileage
            </span>
            <span style={{ fontSize: 11, color: "#92400e", background: "rgba(217,119,6,0.15)", padding: "5px 10px", borderRadius: 6, display: "inline-flex", alignItems: "center", gap: 4 }}>
              <Calendar size={12} /> 2 time-based
            </span>
          </div>
          <button onClick={() => setSection("fleet")} style={{ background: "#b45309", border: "none", color: "#fff", padding: "8px 16px", borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: "var(--font-main)", display: "inline-flex", alignItems: "center", gap: 6 }}>
            <Eye size={14} /> View Fleet
          </button>
        </div>
      </div>

      {/* Activity + Security Row */}
      <div style={{ display: "grid", gridTemplateColumns: "3fr 2fr", gap: 20, marginBottom: 20 }}>
        {/* Live Activity */}
        <div className="section" style={{ overflow: "hidden", marginBottom: 0 }}>
          <div className="section-head" style={{ borderBottom: "1px solid var(--border)" }}>
            <h2 className="section-title" style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 38, height: 38, background: "linear-gradient(135deg,var(--accent),#1d4ed8)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Activity size={16} color="#fff" />
              </div>
              Live Activity
            </h2>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <span style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--success)" }}>
                <span style={{ width: 6, height: 6, background: "var(--success)", borderRadius: "50%", display: "inline-block", animation: "pulse 2s infinite" }} />Real-time
              </span>
              <button className="btn btn-secondary" style={{ fontSize: 11, padding: "5px 10px" }} onClick={() => setSection("activity-log")}>View All</button>
            </div>
          </div>
          {[
            { Icon: Moon, iconColor: "#b45309", bg: "linear-gradient(135deg,#fef3c7,#fde68a)", shadow: "0 2px 8px rgba(217,119,6,0.2)", title: "After Hours Movement Detected", sub: "Rental Cart #3 moved outside business hours", time: "2:47 AM", timeColor: "#b45309", timeBg: "#fef3c7", code: "CC24-55891", TagIcon: ShieldCheck, tag: "Auto-immobilized", tagColor: "var(--success)" },
            { Icon: Lock, iconColor: "#dc2626", bg: "linear-gradient(135deg,#fee2e2,#fecaca)", shadow: "0 2px 8px rgba(220,38,38,0.15)", title: "Cart Immobilized", sub: "Demo - Onward locked remotely", time: "9:15 AM", timeColor: "var(--text-muted)", timeBg: "var(--bg-page)", code: "CC24-91205", TagIcon: User, tag: "Dave M.", tagColor: "var(--text-muted)" },
            { Icon: MapPinOff, iconColor: "#db2777", bg: "linear-gradient(135deg,#fce7f3,#fbcfe8)", shadow: "0 2px 8px rgba(219,39,119,0.15)", title: "Left Safe Zone", sub: 'Rental Cart #2 exited "Dealership Lot"', time: "1:45 PM", timeColor: "var(--text-muted)", timeBg: "var(--bg-page)", code: "EZ24-55891", TagIcon: Navigation, tag: "0.3 mi outside", tagColor: "#db2777" },
            { Icon: UserPlus, iconColor: "#2563eb", bg: "linear-gradient(135deg,#dbeafe,#bfdbfe)", shadow: "0 2px 8px rgba(37,99,235,0.15)", title: "New Customer Install", sub: "John Davidson - Club Car Tempo 2024", time: "3:20 PM", timeColor: "var(--text-muted)", timeBg: "var(--bg-page)", code: "CC24-78501", TagIcon: ArrowRightLeft, tag: "Transferred", tagColor: "var(--accent)" },
          ].map((e, i, arr) => (
            <div key={i} style={{ display: "flex", gap: 14, padding: "16px 18px", borderBottom: i < arr.length - 1 ? "1px solid var(--border)" : "none", transition: "background 0.15s", cursor: "pointer" }} onMouseEnter={ev => (ev.currentTarget.style.background = "var(--bg-hover)")} onMouseLeave={ev => (ev.currentTarget.style.background = "transparent")}>
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4 }}>
                <div style={{ width: 40, height: 40, background: e.bg, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: e.shadow }}>
                  <e.Icon size={18} color={e.iconColor} />
                </div>
                {i < arr.length - 1 && <div style={{ width: 2, flex: 1, background: "linear-gradient(to bottom,var(--border),transparent)", minHeight: 20 }} />}
              </div>
              <div style={{ flex: 1, paddingTop: 2 }}>
                <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 12 }}>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)" }}>{e.title}</div>
                    <div style={{ fontSize: 13, color: "var(--text-muted)", marginTop: 3 }}>{e.sub}</div>
                  </div>
                  <span style={{ fontSize: 11, color: e.timeColor, background: e.timeBg, padding: "4px 10px", borderRadius: 6, fontWeight: 600, whiteSpace: "nowrap" }}>{e.time}</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginTop: 10 }}>
                  <span style={{ fontSize: 12, color: "var(--text-muted)", fontFamily: "monospace", background: "var(--bg-page)", padding: "4px 8px", borderRadius: 4 }}>{e.code}</span>
                  <span style={{ fontSize: 11, color: e.tagColor, display: "flex", alignItems: "center", gap: 4 }}>
                    <e.TagIcon size={12} /> {e.tag}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Security */}
        <div className="section" style={{ overflow: "hidden", marginBottom: 0 }}>
          <div className="section-head" style={{ borderBottom: "1px solid var(--border)" }}>
            <h2 className="section-title" style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 38, height: 38, background: "linear-gradient(135deg,#7c3aed,#5b21b6)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Shield size={16} color="#fff" />
              </div>
              Security
            </h2>
            <span style={{ fontSize: 11, color: "var(--text-muted)", background: "var(--bg-page)", padding: "4px 10px", borderRadius: 20 }}>Last 7 days</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 1, background: "var(--border)" }}>
            {[
              { Icon: Lock, val: 8, label: "Locks", bg: "rgba(239,68,68,0.1)", color: "#dc2626" },
              { Icon: Volume2, val: 3, label: "Sirens", bg: "rgba(245,158,11,0.1)", color: "#d97706" },
              { Icon: MapPin, val: 5, label: "Zones", bg: "rgba(219,39,119,0.1)", color: "#db2777" },
              { Icon: Moon, val: 2, label: "After Hrs", bg: "rgba(124,58,237,0.1)", color: "#7c3aed" },
            ].map((s, i) => (
              <div key={i} style={{ background: "var(--bg-card)", padding: "16px 12px", textAlign: "center" }}>
                <div style={{ width: 36, height: 36, background: s.bg, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 8px" }}>
                  <s.Icon size={18} color={s.color} />
                </div>
                <div style={{ fontSize: 22, fontWeight: 700, color: "var(--text-primary)" }}>{s.val}</div>
                <div style={{ fontSize: 10, color: "var(--text-muted)", marginTop: 2, textTransform: "uppercase", letterSpacing: "0.3px" }}>{s.label}</div>
              </div>
            ))}
          </div>
          <div style={{ padding: 16 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
              <span style={{ fontSize: 12, fontWeight: 600, color: "var(--text-primary)" }}>Team Activity</span>
              <span style={{ fontSize: 11, color: "var(--text-muted)" }}>24 total actions</span>
            </div>
            {[
              { init: "DM", name: "Dave Mitchell", val: 14, pct: "58%", barGrad: "linear-gradient(90deg,#3b82f6,#60a5fa)", avatarBg: "linear-gradient(135deg,#3b82f6,#1d4ed8)", isSystem: false },
              { init: "JS", name: "Jake Stevens", val: 6, pct: "25%", barGrad: "linear-gradient(90deg,#10b981,#34d399)", avatarBg: "linear-gradient(135deg,#10b981,#059669)", isSystem: false },
              { init: "", name: "System (Auto)", val: 4, pct: "17%", barGrad: "linear-gradient(90deg,#f59e0b,#fbbf24)", avatarBg: "linear-gradient(135deg,#f59e0b,#d97706)", isSystem: true },
            ].map((u, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: i < 2 ? 10 : 0 }}>
                <div style={{ width: 28, height: 28, background: u.avatarBg, borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 10, fontWeight: 600, flexShrink: 0 }}>
                  {u.isSystem ? <Cpu size={14} /> : u.init}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
                    <span style={{ fontSize: 12, fontWeight: 500, color: "var(--text-primary)" }}>{u.name}</span>
                    <span style={{ fontSize: 11, color: "var(--text-muted)" }}>{u.val}</span>
                  </div>
                  <div style={{ height: 6, background: "var(--bg-page)", borderRadius: 3, overflow: "hidden" }}>
                    <div style={{ width: u.pct, height: "100%", background: u.barGrad, borderRadius: 3 }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* My Fleet */}
      <div className="section theme-purple">
        <div className="section-head">
          <h2 className="section-title">My Fleet</h2>
          <div className="section-controls">
            <div className="tabs">
              <button className="tab active">All (15)</button>
              <button className="tab">Rentals (8)</button>
              <button className="tab">Demos (3)</button>
              <button className="tab">Inventory (2)</button>
              <button className="tab">Pending (1)</button>
            </div>
          </div>
        </div>
        <div className="section-info">
          <Building2 size={18} />
          <span>Your rentals, demos, inventory &amp; shop carts. Full control and diagnostics.</span>
          <button className="btn btn-primary btn-sm" style={{ display: "inline-flex", alignItems: "center", gap: 4 }} onClick={onAddCart}>
            <Plus size={14} /> Add Fleet Cart
          </button>
        </div>
        <table className="table">
          <thead><tr><th>Cart Name</th><th>Photo</th><th>Type</th><th>Status</th><th>Modes</th><th>Battery</th><th>Location</th><th>Actions</th></tr></thead>
          <tbody>
            <tr>
              <td><div className="user-cell"><div className="avatar" style={{ background: "#3b82f6" }}>R1</div><div><div className="name">Rental Cart #1</div><div className="email">Club Car Tempo 2024</div></div></div></td>
              <td>
                <div onClick={() => openModal?.("photo", { cartModel: "Club Car Tempo 2024", hasPhoto: true, owner: "My Fleet" })} style={{ width: 48, height: 36, background: "linear-gradient(135deg,#1e3a5f,#0f172a)", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid #334155", cursor: "pointer" }}>
                  <Image size={14} color="#4ade80" />
                </div>
              </td>
              <td><span className="type-badge rental">Rental</span></td>
              <td><div className="status"><span className="status-dot" />Available</div></td>
              <td><span style={{ color: "#64748b", fontSize: 11 }}>&mdash;</span></td>
              <td><div className="battery-cell"><div className="battery-track"><div className="battery-bar" style={{ width: "85%" }} /></div><span className="battery-text">85%</span></div></td>
              <td className="location-text">Showroom Bay 3</td>
              <td><div className="actions">
                <button className="action" onClick={() => openModal?.("tracking", { cartName: "Rental Cart #1" })}><MapPin size={12} /> Track</button>
                <button className="action" onClick={() => openModal?.("settings", { cartName: "Rental Cart #1", cartModel: "Club Car Tempo 2024", cartType: "Rental" })}><Settings size={12} /> Settings</button>
                <button className="action" onClick={() => openModal?.("diagnostics", { cartName: "Rental Cart #1" })}><Activity size={12} /> Diagnostics</button>
                <button className="action" onClick={() => openModal?.("history", { cartName: "Rental Cart #1" })}><History size={12} /> History</button>
              </div></td>
            </tr>
            <tr>
              <td><div className="user-cell">
                <div className="avatar" style={{ background: "#3b82f6", position: "relative" }}>R2
                  <div style={{ position: "absolute", top: -3, right: -3, width: 10, height: 10, background: "#ef4444", borderRadius: "50%", border: "2px solid var(--bg-card)" }} />
                </div>
                <div><div className="name">Rental Cart #2</div><div className="email">E-Z-GO RXV 2024</div></div>
              </div></td>
              <td>
                <div onClick={() => openModal?.("photo", { cartModel: "E-Z-GO RXV 2024", hasPhoto: false, owner: "My Fleet" })} style={{ width: 48, height: 36, background: "var(--bg-elevated)", borderRadius: 6, display: "flex", alignItems: "center", justifyContent: "center", border: "2px dashed var(--border)", cursor: "pointer" }}>
                  <Camera size={14} color="var(--text-muted)" />
                </div>
              </td>
              <td><span className="type-badge rental">Rental</span></td>
              <td><div className="status"><span className="status-dot" style={{ background: "var(--accent)" }} />Rented Out</div></td>
              <td>
                <span style={{ background: "#fee2e2", color: "#dc2626", fontSize: 9, padding: "2px 6px", borderRadius: 4, fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 3 }}>
                  <Lock size={9} /> LOCKED
                </span>
              </td>
              <td><div className="battery-cell"><div className="battery-track"><div className="battery-bar" style={{ width: "62%" }} /></div><span className="battery-text">62%</span></div></td>
              <td className="location-text">Fairway 7</td>
              <td><div className="actions">
                <button className="action" onClick={() => openModal?.("tracking", { cartName: "Rental Cart #2" })}><MapPin size={12} /> Track</button>
                <button className="action" onClick={() => openModal?.("settings", { cartName: "Rental Cart #2", cartModel: "E-Z-GO RXV 2024", cartType: "Rental" })}><Settings size={12} /> Settings</button>
                <button className="action" onClick={() => openModal?.("diagnostics", { cartName: "Rental Cart #2" })}><Activity size={12} /> Diagnostics</button>
                <button className="action" onClick={() => openModal?.("history", { cartName: "Rental Cart #2" })}><History size={12} /> History</button>
              </div></td>
            </tr>
          </tbody>
        </table>
        <div className="section-foot">15 fleet trackers &bull; <a href="#" onClick={e => { e.preventDefault(); setSection("fleet"); }}>View Full Fleet</a></div>
      </div>

      {/* Customer Carts */}
      <div className="section theme-blue">
        <div className="section-head">
          <h2 className="section-title">Customer Carts</h2>
          <div className="section-controls">
            <div className="tabs">
              <button className="tab active">All (247)</button>
              <button className="tab">Online</button>
              <button className="tab">Faults</button>
              <button className="tab">Low Battery</button>
            </div>
          </div>
        </div>
        <div className="section-info">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
          Carts you installed for customers. Limited visibility based on sharing preferences.
        </div>
        <table className="table">
          <thead><tr><th>Customer</th><th>Cart</th><th>Status</th><th>Battery</th><th>Faults</th><th>Last Seen</th><th>Actions</th></tr></thead>
          <tbody>
            {[
              { init: "JD", cls: "", name: "John Davidson", email: "john.d@email.com", phone: "(555) 123-4567", cart: "Club Car Tempo 2024", vin: "S/N: CC24-78432 \u2022 VIN: 1CC234567", dotCls: "", status: "Online", bat: 73, fault: "E-23: Motor Temp", fCls: "fault", last: "2 min ago" },
              { init: "SM", cls: "purple", name: "Sarah Mitchell", email: "sarah.m@email.com", phone: "(555) 234-5678", cart: "E-Z-GO RXV 2023", vin: "S/N: EZ23-45678 \u2022 VIN: EZG789012", dotCls: "", status: "Online", bat: 92, fault: "None", fCls: "fault none", last: "Just now" },
              { init: "RJ", cls: "orange", name: "Robert Johnson", email: "rob.j@email.com", phone: "(555) 345-6789", cart: "Yamaha Drive2 2024", vin: "S/N: YM24-12345 \u2022 VIN: YAM456789", dotCls: "warning", status: "Low Battery", bat: 15, fault: "None", fCls: "fault none", last: "15 min ago" },
              { init: "AW", cls: "red", name: "Amanda White", email: "amanda.w@email.com", phone: "(555) 456-7890", cart: "Club Car Onward 2023", vin: "S/N: CC23-98765 \u2022 VIN: 1CC987654", dotCls: "offline", status: "Offline", bat: 0, fault: "Unknown", fCls: "fault none", last: "3 days ago" },
            ].map((c, i) => (
              <tr key={i}>
                <td><div className="user-cell"><div className={`avatar ${c.cls}`}>{c.init}</div><div><div className="name">{c.name}</div><div className="email">{c.email}</div></div></div></td>
                <td><div className="cart-model">{c.cart}</div><div className="cart-vin">{c.vin}</div></td>
                <td><div className="status"><span className={`status-dot${c.dotCls ? " " + c.dotCls : ""}`} />{c.status}</div></td>
                <td><div className="battery-cell"><div className="battery-track"><div className={`battery-bar${c.bat < 20 ? " low" : ""}`} style={{ width: `${c.bat}%` }} /></div><span className="battery-text">{c.bat > 0 ? `${c.bat}%` : "--"}</span></div></td>
                <td className={c.fCls}>{c.fault}</td>
                <td>{c.last}</td>
                <td><div className="actions">
                  <button className="action" onClick={() => openModal?.("customer-view", { customerName: c.name, email: c.email, initials: c.init, cart: c.cart, battery: c.bat > 0 ? `${c.bat}%` : "--" })}><Eye size={12} /> View</button>
                  <button className="action" onClick={() => openModal?.("contact", { customerName: c.name, email: c.email, phone: c.phone, initials: c.init })}><MessageCircle size={12} /> Contact</button>
                </div></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="section-foot">Showing 4 of 247 &bull; <a href="#" onClick={e => { e.preventDefault(); setSection("earnings"); }}>View Earnings</a></div>
      </div>

      {/* Recent Service Requests */}
      <div className="section theme-orange">
        <div className="section-head">
          <h2 className="section-title">Recent Service Requests</h2>
          <div className="section-controls">
            <button className="btn btn-secondary" onClick={() => setSection("service")} style={{ display: "inline-flex", alignItems: "center", gap: 4 }}><List size={14} /> View All</button>
          </div>
        </div>
        <div className="requests-list">
          <div className="request-item">
            <div className="request-icon"><Wrench size={18} /></div>
            <div className="request-content">
              <div className="request-header">
                <span className="request-type">Service Request</span>
                <span className="request-time">2 hours ago</span>
              </div>
              <div className="request-customer">John Davidson - Club Car Tempo 2024</div>
              <div className="request-details">Motor temperature warning (E-23). Customer reports reduced power on hills.</div>
              <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                <button className="btn btn-primary btn-sm" style={{ display: "inline-flex", alignItems: "center", gap: 4 }} onClick={() => openModal?.("schedule", { customerName: "John Davidson", cart: "Club Car Tempo 2024" })}><Calendar size={14} /> Schedule Service</button>
                <button className="btn btn-secondary btn-sm" style={{ display: "inline-flex", alignItems: "center", gap: 4 }} onClick={() => openModal?.("contact", { customerName: "John Davidson", email: "john.d@email.com", phone: "(555) 123-4567", initials: "JD" })}><MessageCircle size={14} /> Contact Customer</button>
              </div>
            </div>
          </div>
          <div className="request-item">
            <div className="request-icon pickup"><Truck size={18} /></div>
            <div className="request-content">
              <div className="request-header">
                <span className="request-type">Pickup Request</span>
                <span className="request-time">5 hours ago</span>
              </div>
              <div className="request-customer">Mike Thompson - E-Z-GO TXT 2022</div>
              <div className="request-details">Annual service + brake inspection. Available for pickup weekday mornings.</div>
              <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                <button className="btn btn-primary btn-sm" style={{ display: "inline-flex", alignItems: "center", gap: 4 }} onClick={() => openModal?.("schedule", { customerName: "Mike Thompson", cart: "E-Z-GO TXT 2022" })}><Check size={14} /> Confirm Pickup</button>
                <button className="btn btn-secondary btn-sm" style={{ display: "inline-flex", alignItems: "center", gap: 4 }} onClick={() => openModal?.("tracking", { cartName: "E-Z-GO TXT 2022" })}><MapPin size={14} /> View Location</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}
