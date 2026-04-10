"use client";
import { useState, useCallback } from "react";
import {
  DollarSign, Bell, Target, Clock, Settings, Plus,
  Gauge, Battery, CircleDot, AlertTriangle, Snowflake,
  Sparkles, FileText, Upload, Send, Check, Calendar, Zap
} from "lucide-react";
import AddScheduleModal from "../AddScheduleModal";

interface ScheduleItem {
  title: string;
  description: string;
  iconBg: string;
  icon: React.ReactNode;
  dueLabel: string;
  dueColor: string;
  enabled: boolean;
  tags: { label: string; bg: string; color: string; icon?: React.ReactNode }[];
}

const SCHEDULES: ScheduleItem[] = [
  {
    title: "500 Mile Service",
    description: "Tire rotation, brake check, belt inspection",
    iconBg: "linear-gradient(135deg, #3b82f6, #1d4ed8)",
    icon: <Gauge size={22} color="#fff" />,
    dueLabel: "12 due", dueColor: "#3b82f6", enabled: true,
    tags: [
      { label: "Every 500 mi", bg: "rgba(59,130,246,0.15)", color: "#3b82f6", icon: <Gauge size={10} /> },
      { label: "All Models", bg: "var(--bg-secondary)", color: "var(--text-muted)" },
    ],
  },
  {
    title: "Battery Health Check",
    description: "Load test, terminal cleaning, water level check",
    iconBg: "linear-gradient(135deg, #10b981, #059669)",
    icon: <Battery size={22} color="#fff" />,
    dueLabel: "8 due", dueColor: "#10b981", enabled: true,
    tags: [
      { label: "Every 24 months", bg: "rgba(16,185,129,0.15)", color: "#10b981", icon: <Calendar size={10} /> },
      { label: "Electric Only", bg: "var(--bg-secondary)", color: "var(--text-muted)" },
    ],
  },
  {
    title: "Tire Replacement",
    description: "Full tire replacement based on wear",
    iconBg: "linear-gradient(135deg, #f59e0b, #d97706)",
    icon: <CircleDot size={22} color="#fff" />,
    dueLabel: "5 due", dueColor: "#f59e0b", enabled: true,
    tags: [
      { label: "Every 2,500 mi", bg: "rgba(245,158,11,0.15)", color: "#f59e0b", icon: <Gauge size={10} /> },
      { label: "All Models", bg: "var(--bg-secondary)", color: "var(--text-muted)" },
    ],
  },
  {
    title: "Fault Code Alert",
    description: "Auto-notify when fault detected",
    iconBg: "linear-gradient(135deg, #ef4444, #dc2626)",
    icon: <AlertTriangle size={22} color="#fff" />,
    dueLabel: "3 active", dueColor: "#ef4444", enabled: true,
    tags: [
      { label: "On Fault", bg: "rgba(239,68,68,0.15)", color: "#ef4444", icon: <Zap size={10} /> },
      { label: "All Models", bg: "var(--bg-secondary)", color: "var(--text-muted)" },
    ],
  },
  {
    title: "Winterization",
    description: "Battery storage prep, fuel stabilizer, cover",
    iconBg: "linear-gradient(135deg, #8b5cf6, #6366f1)",
    icon: <Snowflake size={22} color="#fff" />,
    dueLabel: "Scheduled", dueColor: "#8b5cf6", enabled: true,
    tags: [
      { label: "Nov 1 - Dec 15", bg: "rgba(139,92,246,0.15)", color: "#8b5cf6", icon: <Calendar size={10} /> },
      { label: "All Models", bg: "var(--bg-secondary)", color: "var(--text-muted)" },
    ],
  },
];

interface AlertItem {
  name: string;
  subtitle: string;
  iconBg: string;
  icon: React.ReactNode;
  badgeLabel: string;
  badgeBg: string;
  badgeColor: string;
  message: string;
}

const ALERTS: AlertItem[] = [
  {
    name: "John Davidson", subtitle: "Club Car Tempo 2024 \u2022 487 miles",
    iconBg: "linear-gradient(135deg, #f59e0b, #d97706)", icon: <Gauge size={20} color="#fff" />,
    badgeLabel: "500mi Service", badgeBg: "rgba(245,158,11,0.15)", badgeColor: "#f59e0b",
    message: "\u201cHi John! Your cart is approaching 500 miles. Time for a quick tire rotation and brake check. Schedule your service today!\u201d",
  },
  {
    name: "Sarah Miller", subtitle: "E-Z-GO RXV 2022 \u2022 Battery age: 23 months",
    iconBg: "linear-gradient(135deg, #10b981, #059669)", icon: <Battery size={20} color="#fff" />,
    badgeLabel: "Battery Check", badgeBg: "rgba(16,185,129,0.15)", badgeColor: "#10b981",
    message: "\u201cHi Sarah! Your cart\u2019s battery is approaching 2 years old. A quick health check can prevent unexpected failures. Book your battery service today!\u201d",
  },
  {
    name: "Mike Thompson", subtitle: "Yamaha Drive2 2023 \u2022 Fault: E-23",
    iconBg: "linear-gradient(135deg, #ef4444, #dc2626)", icon: <AlertTriangle size={20} color="#fff" />,
    badgeLabel: "Fault Repair", badgeBg: "rgba(239,68,68,0.15)", badgeColor: "#ef4444",
    message: "\u201cHi Mike! We detected a motor temperature alert on your cart (E-23). This is usually a quick fix. Schedule a diagnostic and we\u2019ll get you rolling again!\u201d",
  },
];

const CONVERSIONS = [
  { name: "James Wilson booked service", detail: "1,000mi inspection \u2022 $149 revenue", time: "2h ago" },
  { name: "Linda Chen purchased battery", detail: "Battery replacement \u2022 $389 revenue", time: "5h ago" },
  { name: "Robert Brown booked service", detail: "Tire replacement \u2022 $220 revenue", time: "Yesterday" },
];

const SPECS = ["Club Car", "E-Z-GO", "Yamaha", "Star EV"];

export default function AIRevenueSection() {
  const [toggles, setToggles] = useState<boolean[]>(SCHEDULES.map(s => s.enabled));
  const [showAddSchedule, setShowAddSchedule] = useState(false);
  const [dismissedAlerts, setDismissedAlerts] = useState<number[]>([]);
  const [toast, setToast] = useState<{ msg: string; visible: boolean }>({ msg: "", visible: false });

  const handleToggle = (idx: number) => {
    setToggles(prev => prev.map((v, i) => i === idx ? !v : v));
  };

  const showToast = useCallback((msg: string) => {
    setToast({ msg, visible: true });
    setTimeout(() => setToast({ msg: "", visible: false }), 3000);
  }, []);

  const sendAlert = (idx: number, name: string) => {
    setDismissedAlerts(prev => [...prev, idx]);
    showToast(`Alert sent to ${name}`);
  };

  return (
    <>
    <div>
      {/* ── Page Header ── */}
      <div className="page-header">
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.5, marginBottom: 6, display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ background: "linear-gradient(135deg, #8b5cf6, #6366f1)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>AI Revenue Pilot</span>
            <span style={{ fontSize: 12, background: "linear-gradient(135deg, #8b5cf6, #6366f1)", color: "#fff", padding: "4px 10px", borderRadius: 20, fontWeight: 600 }}>BETA</span>
          </h1>
          <p style={{ fontSize: 14, color: "var(--text-muted)" }}>AI-powered + manual service schedules to drive revenue</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-secondary" style={{ display: "flex", alignItems: "center", gap: 6 }} onClick={() => alert("Settings panel coming soon")}>
            <Settings size={15} /> Settings
          </button>
          <button className="btn btn-primary" style={{ background: "linear-gradient(135deg, #8b5cf6, #6366f1)", display: "flex", alignItems: "center", gap: 6 }} onClick={() => setShowAddSchedule(true)}>
            <Plus size={15} /> New Schedule
          </button>
        </div>
      </div>

      {/* ── AI Revenue Stats ── */}
      <div className="metrics-grid" style={{ marginBottom: 24 }}>
        <div className="metric-card" style={{ background: "linear-gradient(135deg, rgba(139,92,246,0.15), rgba(99,102,241,0.05))", border: "1px solid rgba(139,92,246,0.3)" }}>
          <div className="card-top">
            <div className="card-info">
              <div className="metric-label">Revenue Generated</div>
              <div className="metric-row">
                <div className="metric-value" style={{ color: "#a78bfa" }}>$4,850</div>
                <div className="trend up">+23% vs last month</div>
              </div>
            </div>
            <div className="card-icon" style={{ background: "linear-gradient(135deg, #8b5cf6, #6366f1)" }}>
              <DollarSign size={22} />
            </div>
          </div>
          <div className="metric-sub">From AI-triggered service appointments</div>
        </div>

        <div className="metric-card card-green">
          <div className="card-top">
            <div className="card-info">
              <div className="metric-label">Service Alerts Sent</div>
              <div className="metric-row">
                <div className="metric-value">156</div>
                <div className="trend up">This month</div>
              </div>
            </div>
            <div className="card-icon green">
              <Bell size={22} />
            </div>
          </div>
          <div className="metric-sub">Automated maintenance reminders</div>
        </div>

        <div className="metric-card card-blue">
          <div className="card-top">
            <div className="card-info">
              <div className="metric-label">Conversion Rate</div>
              <div className="metric-row">
                <div className="metric-value">34%</div>
                <div className="trend up">+8% improvement</div>
              </div>
            </div>
            <div className="card-icon blue">
              <Target size={22} />
            </div>
          </div>
          <div className="metric-sub">Alerts that converted to appointments</div>
        </div>

        <div className="metric-card card-amber">
          <div className="card-top">
            <div className="card-info">
              <div className="metric-label">Pending Opportunities</div>
              <div className="metric-row">
                <div className="metric-value">28</div>
                <div className="trend neutral">Ready to send</div>
              </div>
            </div>
            <div className="card-icon amber">
              <Clock size={22} />
            </div>
          </div>
          <div className="metric-sub">Customers due for service</div>
        </div>
      </div>

      {/* ── Two Column Layout ── */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
        {/* Left Column */}
        <div>
          {/* My Service Schedules */}
          <div className="section" style={{ marginBottom: 24 }}>
            <div className="section-head" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2 className="section-title">My Service Schedules</h2>
              <button onClick={() => setShowAddSchedule(true)} style={{ background: "linear-gradient(135deg, #8b5cf6, #6366f1)", border: "none", color: "#fff", padding: "8px 16px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
                <Plus size={14} /> Add Schedule
              </button>
            </div>
            <div style={{ padding: 0 }}>
              {SCHEDULES.map((s, i) => (
                <div key={i} style={{ padding: "16px 20px", borderBottom: i < SCHEDULES.length - 1 ? "1px solid var(--border)" : "none" }}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                    <div style={{ width: 44, height: 44, background: s.iconBg, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      {s.icon}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: 6 }}>
                        <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text)" }}>{s.title}</div>
                        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                          <span style={{ fontSize: 12, fontWeight: 600, color: s.dueColor }}>{s.dueLabel}</span>
                          <label className="toggle-switch" style={{ transform: "scale(0.8)" }}>
                            <input type="checkbox" checked={toggles[i]} onChange={() => handleToggle(i)} />
                            <span className="toggle-slider"></span>
                          </label>
                        </div>
                      </div>
                      <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 8 }}>{s.description}</div>
                      <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                        {s.tags.map((tag, ti) => (
                          <span key={ti} style={{ fontSize: 11, background: tag.bg, color: tag.color, padding: "3px 8px", borderRadius: 4, display: "inline-flex", alignItems: "center", gap: 4 }}>
                            {tag.icon}{tag.label}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Service Intelligence */}
          <div className="section">
            <div className="section-head">
              <h2 className="section-title" style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Sparkles size={18} color="#8b5cf6" />
                AI Service Intelligence
              </h2>
            </div>
            <div style={{ padding: 20 }}>
              <div style={{ background: "linear-gradient(135deg, rgba(139,92,246,0.1), rgba(99,102,241,0.05))", border: "2px dashed rgba(139,92,246,0.4)", borderRadius: 16, padding: 20, textAlign: "center", marginBottom: 16 }}>
                <div style={{ width: 48, height: 48, background: "linear-gradient(135deg, #8b5cf6, #6366f1)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 12px" }}>
                  <FileText size={24} color="#fff" />
                </div>
                <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text)", marginBottom: 6 }}>Upload Service Manual</div>
                <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 14 }}>AI will extract maintenance schedules and auto-create alerts</div>
                <button onClick={() => alert("Opening upload dialog...")} style={{ background: "linear-gradient(135deg, #8b5cf6, #6366f1)", border: "none", color: "#fff", padding: "10px 20px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer", display: "inline-flex", alignItems: "center", gap: 6 }}>
                  <Upload size={14} /> Upload PDF
                </button>
              </div>

              {/* Loaded Specs */}
              <div style={{ fontSize: 12, fontWeight: 600, color: "var(--text)", marginBottom: 10 }}>Loaded Manufacturer Specs</div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                {SPECS.map((spec, i) => (
                  <span key={i} style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 11, background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.3)", color: "#10b981", padding: "5px 10px", borderRadius: 6 }}>
                    <span style={{ width: 6, height: 6, background: "#10b981", borderRadius: "50%" }}></span>
                    {spec}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div>
          {/* Ready to Send */}
          <div className="section" style={{ marginBottom: 24 }}>
            <div className="section-head" style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <h2 className="section-title" style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Send size={18} color="#10b981" />
                Ready to Send
              </h2>
              <button onClick={() => { if (confirm("Send all 28 pending service alerts to customers?")) alert("Sending 28 alerts...\n\nAll alerts sent successfully!"); }} style={{ background: "linear-gradient(135deg, #10b981, #059669)", border: "none", color: "#fff", padding: "8px 16px", borderRadius: 8, fontSize: 13, fontWeight: 600, cursor: "pointer" }}>
                Send All (28)
              </button>
            </div>
            <div style={{ padding: 0, maxHeight: 400, overflowY: "auto" }}>
              {ALERTS.map((a, i) => dismissedAlerts.includes(i) ? null : (
                <div key={i} style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)" }}>
                  <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
                    <div style={{ width: 44, height: 44, background: a.iconBg, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      {a.icon}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", marginBottom: 6 }}>
                        <div>
                          <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text)" }}>{a.name}</div>
                          <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{a.subtitle}</div>
                        </div>
                        <span style={{ fontSize: 11, background: a.badgeBg, color: a.badgeColor, padding: "4px 10px", borderRadius: 6, fontWeight: 600 }}>{a.badgeLabel}</span>
                      </div>
                      <div style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 10, background: "var(--bg-secondary)", padding: "10px 12px", borderRadius: 8, borderLeft: "3px solid #8b5cf6" }}>
                        <Sparkles size={12} style={{ display: "inline", verticalAlign: -2, color: "#8b5cf6", marginRight: 4 }} />
                        {a.message}
                      </div>
                      <div style={{ display: "flex", gap: 8 }}>
                        <button onClick={() => sendAlert(i, a.name)} style={{ flex: 1, background: "linear-gradient(135deg, #10b981, #059669)", border: "none", color: "#fff", padding: "8px 14px", borderRadius: 8, fontSize: 12, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 4 }}>
                          <Send size={12} /> Send
                        </button>
                        <button onClick={() => alert(`Editing message for ${a.name}...`)} style={{ background: "var(--bg-secondary)", border: "1px solid var(--border)", color: "var(--text-muted)", padding: "8px 14px", borderRadius: 8, fontSize: 12, fontWeight: 500, cursor: "pointer" }}>
                          Edit
                        </button>
                        <button onClick={() => { setDismissedAlerts(prev => [...prev, i]); showToast(`Skipped ${a.name}`); }} style={{ background: "var(--bg-secondary)", border: "1px solid var(--border)", color: "var(--text-muted)", padding: "8px 14px", borderRadius: 8, fontSize: 12, fontWeight: 500, cursor: "pointer" }}>
                          Skip
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              {/* Load More */}
              <div style={{ padding: "16px 20px", textAlign: "center" }}>
                <button onClick={() => alert("Loading more alerts...")} style={{ background: "var(--bg-secondary)", border: "1px solid var(--border)", color: "var(--text)", padding: "10px 24px", borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: "pointer" }}>
                  Load More (25 remaining)
                </button>
              </div>
            </div>
          </div>

          {/* Recent Conversions */}
          <div className="section">
            <div className="section-head">
              <h2 className="section-title" style={{ display: "flex", alignItems: "center", gap: 8 }}>
                <Check size={18} color="#10b981" />
                Recent Conversions
              </h2>
            </div>
            <div style={{ padding: 0 }}>
              {CONVERSIONS.map((c, i) => (
                <div key={i} style={{ padding: "14px 20px", borderBottom: i < CONVERSIONS.length - 1 ? "1px solid var(--border)" : "none", display: "flex", alignItems: "center", gap: 12 }}>
                  <div style={{ width: 36, height: 36, background: "rgba(16,185,129,0.15)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Check size={18} color="#10b981" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text)" }}>{c.name}</div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{c.detail}</div>
                  </div>
                  <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{c.time}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>

    {showAddSchedule && <AddScheduleModal onClose={() => setShowAddSchedule(false)} />}

    {/* Toast */}
    {toast.visible && (
      <div style={{
        position: "fixed", top: 20, right: 20, zIndex: 9999,
        background: "#10b981", color: "#fff",
        padding: "12px 18px", borderRadius: 10,
        fontSize: 13, fontWeight: 600,
        boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
        display: "flex", alignItems: "center", gap: 8,
        animation: "fadeInRight 0.25s ease",
      }}>
        <Check size={16} /> {toast.msg}
      </div>
    )}
    </>
  );
}
