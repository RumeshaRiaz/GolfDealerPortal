"use client";
import { useState } from "react";
import {
  AlertTriangle, Siren, AlertCircle, Info, CheckCircle, Download,
  Building2, User, Calendar, Phone, Eye
} from "lucide-react";
import { useDealer } from "@/context/DealerContext";
import { DealerSection } from "@/context/DealerContext";

interface FaultRow {
  type: "fleet" | "customer";
  typeLabel: string;
  avatar: string;
  avatarBg: string;
  name: string;
  subtitle: string;
  code: string;
  codeBg: string;
  codeColor: string;
  description: string;
  detail: string;
  severity: "critical" | "warning";
  severityLabel: string;
  severityIcon: string;
  severityColor: string;
  detected: string;
  actions: { label: string; onClick: () => void }[];
}

const TABS = [
  { key: "all", label: "All (12)" },
  { key: "critical", label: "Critical (3)" },
  { key: "warning", label: "Warnings (9)" },
];

const TYPE_FILTERS = [
  { key: "all", label: "All Types" },
  { key: "fleet", label: "Fleet (2)", icon: "fleet" as const },
  { key: "customer", label: "Customer (3)", icon: "customer" as const },
];

export default function FaultsSection() {
  const { setSection } = useDealer();
  const [severityTab, setSeverityTab] = useState("all");
  const [typeFilter, setTypeFilter] = useState("all");

  const FAULTS: FaultRow[] = [
    {
      type: "fleet", typeLabel: "Fleet",
      avatar: "R1", avatarBg: "linear-gradient(135deg, #3b82f6, #2563eb)",
      name: "Rental Cart #1", subtitle: "Club Car Tempo 2024",
      code: "E-23", codeBg: "#ef4444", codeColor: "#fff",
      description: "Motor Controller Overheat", detail: "Temperature exceeded 180F",
      severity: "critical", severityLabel: "\u{1F6A8} Critical", severityIcon: "🚨", severityColor: "#ef4444",
      detected: "2 hours ago",
      actions: [
        { label: "View", onClick: () => alert("Opening Rental Cart #1 settings...") },
        { label: "Schedule", onClick: () => setSection("service" as DealerSection) },
      ],
    },
    {
      type: "customer", typeLabel: "Customer",
      avatar: "LP", avatarBg: "#ef4444",
      name: "Lisa Parker", subtitle: "Star EV Sirius 2024",
      code: "E-15", codeBg: "#ef4444", codeColor: "#fff",
      description: "Battery Cell Imbalance", detail: "Cell voltage deviation > 0.5V",
      severity: "critical", severityLabel: "\u{1F6A8} Critical", severityIcon: "🚨", severityColor: "#ef4444",
      detected: "5 hours ago",
      actions: [
        { label: "Contact", onClick: () => alert("Contacting Lisa Parker...") },
        { label: "Schedule", onClick: () => setSection("service" as DealerSection) },
      ],
    },
    {
      type: "customer", typeLabel: "Customer",
      avatar: "RB", avatarBg: "#ef4444",
      name: "Robert Brown", subtitle: "E-Z-GO RXV Elite 2024",
      code: "E-31", codeBg: "#ef4444", codeColor: "#fff",
      description: "Brake System Fault", detail: "Regenerative brake malfunction",
      severity: "critical", severityLabel: "\u{1F6A8} Critical", severityIcon: "🚨", severityColor: "#ef4444",
      detected: "1 day ago",
      actions: [
        { label: "In Shop", onClick: () => alert("Already in shop for repair.") },
      ],
    },
    {
      type: "fleet", typeLabel: "Fleet",
      avatar: "D1", avatarBg: "linear-gradient(135deg, #3b82f6, #2563eb)",
      name: "Demo Cart #1", subtitle: "E-Z-GO RXV 2023",
      code: "W-07", codeBg: "#fbbf24", codeColor: "#000",
      description: "Low Tire Pressure", detail: "Front left: 18 PSI (recommended 22)",
      severity: "warning", severityLabel: "\u26A0 Warning", severityIcon: "⚠", severityColor: "#fbbf24",
      detected: "3 hours ago",
      actions: [
        { label: "View", onClick: () => alert("Opening Demo Cart #1 settings...") },
      ],
    },
    {
      type: "customer", typeLabel: "Customer",
      avatar: "TW", avatarBg: "#fbbf24",
      name: "Tom Wilson", subtitle: "Club Car Onward 2024",
      code: "W-12", codeBg: "#fbbf24", codeColor: "#000",
      description: "Battery Low Voltage", detail: "Resting voltage below threshold",
      severity: "warning", severityLabel: "\u26A0 Warning", severityIcon: "⚠", severityColor: "#fbbf24",
      detected: "6 hours ago",
      actions: [
        { label: "Notify", onClick: () => alert("Sending battery notification to Tom Wilson...") },
      ],
    },
  ];

  const filtered = FAULTS.filter(f => {
    if (severityTab !== "all" && f.severity !== severityTab) return false;
    if (typeFilter !== "all" && f.type !== typeFilter) return false;
    return true;
  });

  return (
    <div>
      {/* ── Page Header ── */}
      <div className="page-header">
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.5, marginBottom: 6, color: "var(--text-primary)" }}>Active Faults</h1>
          <p style={{ fontSize: 14, color: "var(--text-muted)" }}>Monitor and resolve cart fault codes</p>
        </div>
        <button className="btn btn-secondary" style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <Download size={15} /> Export Report
        </button>
      </div>

      {/* ── Fault Stats ── */}
      <div className="metrics-grid">
        {/* Total Active Faults */}
        <div className="metric-card card-orange">
          <div className="card-top">
            <div className="card-info">
              <div className="metric-label">Total Active Faults</div>
              <div className="metric-row">
                <div className="metric-value">12</div>
                <div className="trend down">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: 14, height: 14 }}><path d="M6 9l6 6 6-6"/></svg>
                  +3
                </div>
              </div>
            </div>
            <div className="donut-mini"><div className="donut-center-mini"><AlertTriangle /></div></div>
          </div>
          <div className="card-bottom"><div className="legend-compact"><div className="legend-item-compact">Since yesterday</div></div></div>
        </div>

        {/* Critical */}
        <div className="metric-card" style={{ borderTopColor: "var(--error)" }}>
          <div className="card-top">
            <div className="card-info">
              <div className="metric-label">Critical</div>
              <div className="metric-row">
                <div className="metric-value" style={{ color: "var(--error)" }}>3</div>
                <div className="trend down" style={{ color: "var(--error)" }}><AlertCircle size={14} /> Urgent</div>
              </div>
            </div>
            <div className="donut-mini"><div className="donut-center-mini" style={{ color: "var(--error)" }}><Siren /></div></div>
          </div>
          <div className="card-bottom"><div className="legend-compact"><div className="legend-item-compact">Requires immediate attention</div></div></div>
        </div>

        {/* Warnings */}
        <div className="metric-card card-purple">
          <div className="card-top">
            <div className="card-info">
              <div className="metric-label">Warnings</div>
              <div className="metric-row">
                <div className="metric-value">9</div>
                <div className="trend neutral"><Info size={14} /> Monitor</div>
              </div>
            </div>
            <div className="donut-mini"><div className="donut-center-mini"><AlertTriangle /></div></div>
          </div>
          <div className="card-bottom"><div className="legend-compact"><div className="legend-item-compact">Should be addressed soon</div></div></div>
        </div>

        {/* Resolved This Month */}
        <div className="metric-card card-green">
          <div className="card-top">
            <div className="card-info">
              <div className="metric-label">Resolved This Month</div>
              <div className="metric-row">
                <div className="metric-value">156</div>
                <div className="trend up">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: 14, height: 14 }}><path d="M18 15l-6-6-6 6"/></svg>
                  +23
                </div>
              </div>
            </div>
            <div className="donut-mini"><div className="donut-center-mini"><CheckCircle /></div></div>
          </div>
          <div className="card-bottom"><div className="legend-compact"><div className="legend-item-compact">Avg resolution: 2.3 days</div></div></div>
        </div>
      </div>

      {/* ── Faults Table ── */}
      <div className="section theme-orange">
        <div className="section-head">
          <h2 className="section-title">Active Fault Codes</h2>
          <div className="section-controls" style={{ display: "flex", gap: 16, alignItems: "center" }}>
            {/* Severity Filter */}
            <div className="tabs">
              {TABS.map(t => (
                <button key={t.key} className={`tab${severityTab === t.key ? " active" : ""}`} onClick={() => setSeverityTab(t.key)}>
                  {t.label}
                </button>
              ))}
            </div>
            {/* Type Filter */}
            <div style={{ display: "flex", gap: 6, paddingLeft: 16, borderLeft: "1px solid var(--border)" }}>
              {/* All Types */}
              <button
                onClick={() => setTypeFilter("all")}
                style={{
                  background: typeFilter === "all" ? "#0f172a" : "var(--bg-elevated)",
                  color: typeFilter === "all" ? "#fff" : "#64748b",
                  border: typeFilter === "all" ? "none" : "1px solid var(--border)",
                  padding: "6px 12px", borderRadius: 6,
                  fontSize: 12, fontWeight: 500,
                  cursor: "pointer", fontFamily: "var(--font-main)",
                }}
              >
                All Types
              </button>
              {/* Fleet */}
              <button
                onClick={() => setTypeFilter("fleet")}
                style={{
                  background: typeFilter === "fleet" ? "#1e40af" : "linear-gradient(135deg, #dbeafe, #bfdbfe)",
                  color: typeFilter === "fleet" ? "#fff" : "#1e40af",
                  border: typeFilter === "fleet" ? "none" : "1px solid #93c5fd",
                  padding: "6px 12px", borderRadius: 6,
                  fontSize: 12, fontWeight: 500,
                  cursor: "pointer", fontFamily: "var(--font-main)",
                  display: "flex", alignItems: "center", gap: 4,
                }}
              >
                <Building2 size={12} /> Fleet (2)
              </button>
              {/* Customer */}
              <button
                onClick={() => setTypeFilter("customer")}
                style={{
                  background: typeFilter === "customer" ? "#166534" : "linear-gradient(135deg, #dcfce7, #bbf7d0)",
                  color: typeFilter === "customer" ? "#fff" : "#166534",
                  border: typeFilter === "customer" ? "none" : "1px solid #86efac",
                  padding: "6px 12px", borderRadius: 6,
                  fontSize: 12, fontWeight: 500,
                  cursor: "pointer", fontFamily: "var(--font-main)",
                  display: "flex", alignItems: "center", gap: 4,
                }}
              >
                <User size={12} /> Customer (3)
              </button>
            </div>
          </div>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>Type</th>
              <th>Cart / Owner</th>
              <th>Fault Code</th>
              <th>Description</th>
              <th>Severity</th>
              <th>Detected</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((f, i) => (
              <tr key={i} style={f.severity === "critical" ? { background: "rgba(239, 68, 68, 0.1)" } : undefined}>
                <td>
                  <span style={{
                    background: f.type === "fleet"
                      ? "linear-gradient(135deg, #dbeafe, #bfdbfe)"
                      : "linear-gradient(135deg, #dcfce7, #bbf7d0)",
                    color: f.type === "fleet" ? "#1e40af" : "#166534",
                    padding: "4px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600, whiteSpace: "nowrap",
                    display: "inline-flex", alignItems: "center", gap: 4,
                  }}>
                    {f.type === "fleet" ? <Building2 size={12} style={{ display: "inline", verticalAlign: -2 }} /> : <User size={12} style={{ display: "inline", verticalAlign: -2 }} />}
                    {f.typeLabel}
                  </span>
                </td>
                <td>
                  <div className="customer-cell">
                    <div className="customer-avatar" style={{ background: f.avatarBg }}>{f.avatar}</div>
                    <div>
                      <div className="customer-name">{f.name}</div>
                      <div className="customer-email">{f.subtitle}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <code style={{ background: f.codeBg, color: f.codeColor, padding: "4px 8px", borderRadius: 4, fontWeight: 600 }}>{f.code}</code>
                </td>
                <td>
                  <div style={{ fontWeight: 500 }}>{f.description}</div>
                  <div style={{ fontSize: 11, color: "#64748b" }}>{f.detail}</div>
                </td>
                <td>
                  <span style={{ color: f.severityColor, fontWeight: 600 }}>{f.severityLabel}</span>
                </td>
                <td>{f.detected}</td>
                <td className="action-cell">
                  {f.actions.map((a, ai) => (
                    <button key={ai} onClick={a.onClick}>{a.label}</button>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div style={{ padding: 16, textAlign: "center", color: "#64748b", fontSize: 13 }}>
          Showing {filtered.length} of 12 active faults. <a href="#" style={{ color: "#4ade80" }} onClick={e => { e.preventDefault(); alert("Loading all 12 faults..."); }}>View all</a>
        </div>
      </div>
    </div>
  );
}
