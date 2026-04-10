"use client";
import { useState } from "react";
import { useDealer } from "@/context/DealerContext";
import {
  Users, PackagePlus, Shield, Zap, TrendingUp, Download,
  Lock, Volume2, ChevronDown, Activity, ArrowRight
} from "lucide-react";

/* ── Key Metric Cards ── */
const METRICS = [
  {
    label: "Team Members", value: "4", gradTop: "linear-gradient(90deg, #3b82f6, #60a5fa)",
    iconBg: "linear-gradient(135deg, #3b82f6, #1d4ed8)", iconShadow: "0 8px 16px rgba(59,130,246,0.3)",
    icon: <Users size={26} color="#fff" />,
    sub: <span style={{ display: "flex", alignItems: "center", gap: 4, fontSize: 12, color: "#16a34a" }}>
      <span style={{ width: 6, height: 6, background: "#22c55e", borderRadius: "50%", display: "inline-block" }} /> 4 active today
    </span>,
  },
  {
    label: "Installs This Month", value: "47", gradTop: "linear-gradient(90deg, #22c55e, #4ade80)",
    iconBg: "linear-gradient(135deg, #22c55e, #16a34a)", iconShadow: "0 8px 16px rgba(34,197,94,0.3)",
    icon: <PackagePlus size={26} color="#fff" />,
    sub: <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 8 }}>
      <span style={{ background: "rgba(34,197,94,0.15)", color: "#16a34a", padding: "2px 8px", borderRadius: 10, fontSize: 11, fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 3 }}>
        <TrendingUp size={10} /> +12%
      </span>
      <span style={{ fontSize: 11, color: "var(--text-muted)" }}>vs last month</span>
    </div>,
  },
  {
    label: "Security Actions", value: "24", gradTop: "linear-gradient(90deg, #ef4444, #f87171)",
    iconBg: "linear-gradient(135deg, #ef4444, #dc2626)", iconShadow: "0 8px 16px rgba(239,68,68,0.3)",
    icon: <Shield size={26} color="#fff" />,
    sub: <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 8, flexWrap: "wrap" }}>
      <span style={{ background: "rgba(239,68,68,0.1)", color: "#dc2626", padding: "2px 6px", borderRadius: 4, fontSize: 10, fontWeight: 500 }}>18 locks</span>
      <span style={{ background: "rgba(245,158,11,0.1)", color: "#d97706", padding: "2px 6px", borderRadius: 4, fontSize: 10, fontWeight: 500 }}>6 sirens</span>
    </div>,
  },
  {
    label: "Avg Response Time", value: "2.4", valueSuffix: "min", gradTop: "linear-gradient(90deg, #8b5cf6, #a78bfa)",
    iconBg: "linear-gradient(135deg, #8b5cf6, #7c3aed)", iconShadow: "0 8px 16px rgba(139,92,246,0.3)",
    icon: <Zap size={26} color="#fff" />,
    sub: <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 8 }}>
      <span style={{ background: "rgba(139,92,246,0.15)", color: "#7c3aed", padding: "2px 8px", borderRadius: 10, fontSize: 11, fontWeight: 600 }}>Excellent</span>
    </div>,
  },
];

/* ── Actions by Type data ── */
const ACTION_TYPES = [
  {
    icon: <PackagePlus size={18} color="#3b82f6" />,
    iconBg: "linear-gradient(135deg, rgba(59,130,246,0.2), rgba(59,130,246,0.1))",
    title: "Installs", sub: "New device installations", count: 47, color: "#3b82f6",
    barWidth: "100%", barGrad: "linear-gradient(90deg, #3b82f6, #60a5fa)",
    breakdown: [{ name: "Dave M.", count: 23, color: "#3b82f6" }, { name: "Jake S.", count: 15, color: "#10b981" }, { name: "Mike T.", count: 9, color: "#f59e0b" }],
  },
  {
    icon: <Lock size={18} color="#ef4444" />,
    iconBg: "linear-gradient(135deg, rgba(239,68,68,0.2), rgba(239,68,68,0.1))",
    title: "Immobilizations", sub: "Remote cart locks", count: 18, color: "#ef4444",
    barWidth: "38%", barGrad: "linear-gradient(90deg, #ef4444, #f87171)",
    breakdown: [{ name: "Dave M.", count: 8, color: "#3b82f6" }, { name: "Jake S.", count: 7, color: "#10b981" }, { name: "Mike T.", count: 3, color: "#f59e0b" }],
  },
  {
    icon: <Volume2 size={18} color="#f59e0b" />,
    iconBg: "linear-gradient(135deg, rgba(245,158,11,0.2), rgba(245,158,11,0.1))",
    title: "Siren Activations", sub: "Audio alerts triggered", count: 6, color: "#f59e0b",
    barWidth: "13%", barGrad: "linear-gradient(90deg, #f59e0b, #fbbf24)",
    breakdown: [{ name: "Dave M.", count: 4, color: "#3b82f6" }, { name: "Jake S.", count: 1, color: "#10b981" }, { name: "Mike T.", count: 1, color: "#f59e0b" }],
  },
];

/* ── Heatmap data ── */
const HEATMAP = [
  { label: "8-10",  vals: [0.15, 0.35, 0.2, 0.15, 0.25, 0.1] },
  { label: "10-12", vals: [0.4, 0.6, 0.5, 0.35, 0.45, 0.2] },
  { label: "12-2",  vals: [0.25, 0.3, 0.2, 0.25, 0.3, 0.15] },
  { label: "2-4",   vals: [0.5, 0.85, 0.6, 0.55, 0.7, 0.35] },
  { label: "4-6",   vals: [0.4, 0.55, 0.5, 0.45, 0.5, 0.25] },
];
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

/* ── Donut leaderboard ── */
const LEADERS = [
  { initials: "DM", name: "Dave M.", pct: "49%", count: 23, color: "#3b82f6", grad: "linear-gradient(135deg, #3b82f6, #1d4ed8)", border: "#fbbf24", bg: "linear-gradient(90deg, rgba(251,191,36,0.15), transparent)" },
  { initials: "JS", name: "Jake S.", pct: "32%", count: 15, color: "#10b981", grad: "linear-gradient(135deg, #10b981, #059669)", border: "#9ca3af", bg: "linear-gradient(90deg, rgba(156,163,175,0.1), transparent)" },
  { initials: "MT", name: "Mike T.", pct: "19%", count: 9, color: "#f59e0b", grad: "linear-gradient(135deg, #f59e0b, #d97706)", border: "#b45309", bg: "linear-gradient(90deg, rgba(180,83,9,0.08), transparent)" },
];

export default function TeamAnalyticsSection() {
  const { setSection } = useDealer();
  const [expandedActions, setExpandedActions] = useState<Record<number, boolean>>({});

  const toggleAction = (i: number) => setExpandedActions(prev => ({ ...prev, [i]: !prev[i] }));

  return (
    <div>
      {/* CSS */}
      <style>{`
        @keyframes ta-fadeSlideIn { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes ta-barGrow { from { transform: scaleX(0); } to { transform: scaleX(1); } }
        @keyframes ta-drawLine { from { stroke-dashoffset: 1000; } to { stroke-dashoffset: 0; } }
        @keyframes ta-pulseGlow { 0%, 100% { box-shadow: 0 0 0 0 rgba(34,197,94,0.4); } 50% { box-shadow: 0 0 20px 4px rgba(34,197,94,0.2); } }
        .ta-metric-card { animation: ta-fadeSlideIn 0.5s ease-out forwards; opacity: 0; }
        .ta-metric-card:nth-child(1) { animation-delay: 0.1s; }
        .ta-metric-card:nth-child(2) { animation-delay: 0.2s; }
        .ta-metric-card:nth-child(3) { animation-delay: 0.3s; }
        .ta-metric-card:nth-child(4) { animation-delay: 0.4s; }
        .ta-animated-bar { transform-origin: left; animation: ta-barGrow 1s ease-out forwards; }
        .ta-chart-line { stroke-dasharray: 1000; stroke-dashoffset: 1000; animation: ta-drawLine 2s ease-out forwards; }
        .ta-action-row { cursor: pointer; transition: all 0.2s; border-radius: 10px; margin: 0 -8px; padding: 12px 8px; }
        .ta-action-row:hover { background: var(--bg-elevated); }
      `}</style>

      {/* ── Page Header ── */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.5, marginBottom: 6, color: "var(--text-primary)", display: "flex", alignItems: "center", gap: 12 }}>
            Team Analytics
            <span style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "linear-gradient(135deg, rgba(34,197,94,0.15), rgba(22,163,74,0.1))", padding: "6px 12px", borderRadius: 20, fontSize: 12, fontWeight: 600, color: "#16a34a" }}>
              <span style={{ width: 8, height: 8, background: "#22c55e", borderRadius: "50%", animation: "pulse 2s infinite", display: "inline-block" }} />
              Live
            </span>
          </h1>
          <p style={{ fontSize: 14, color: "var(--text-muted)" }}>Real-time performance metrics and activity insights for your team</p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <select style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", color: "var(--text-primary)", padding: "10px 14px", borderRadius: 8, fontSize: 13, fontFamily: "var(--font-main)" }}>
            <option>Last 7 days</option>
            <option value="30">Last 30 days</option>
            <option>This quarter</option>
            <option>This year</option>
          </select>
          <button className="btn btn-secondary" style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <Download size={15} /> Export Report
          </button>
        </div>
      </div>

      {/* ── Key Metrics ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
        {METRICS.map((m, i) => (
          <div key={i} className="section-card ta-metric-card" style={{ padding: 0, overflow: "hidden", position: "relative" }}>
            <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 3, background: m.gradTop }} />
            <div style={{ padding: 20 }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
                <div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 8 }}>{m.label}</div>
                  <div style={{ fontSize: 40, fontWeight: 800, color: "var(--text-primary)", lineHeight: 1 }}>
                    {m.value}
                    {m.valueSuffix && <span style={{ fontSize: 20, fontWeight: 600, color: "var(--text-muted)" }}>{m.valueSuffix}</span>}
                  </div>
                  {m.sub}
                </div>
                <div style={{ width: 52, height: 52, background: m.iconBg, borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: m.iconShadow }}>
                  {m.icon}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ── Main Charts Row ── */}
      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 20, marginBottom: 20 }}>
        {/* Performance Trend Chart */}
        <div className="section-card" style={{ padding: 0, overflow: "hidden" }}>
          <div style={{ padding: "20px 20px 0" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
              <div>
                <h2 style={{ fontSize: 16, fontWeight: 700, color: "var(--text-primary)", margin: "0 0 4px" }}>Performance Trend</h2>
                <p style={{ fontSize: 12, color: "var(--text-muted)", margin: 0 }}>Installs per team member over time</p>
              </div>
              <div style={{ display: "flex", gap: 12, fontSize: 11 }}>
                {[
                  { name: "Dave M.", color: "#3b82f6", bg: "rgba(59,130,246,0.1)" },
                  { name: "Jake S.", color: "#10b981", bg: "rgba(16,185,129,0.1)" },
                  { name: "Mike T.", color: "#f59e0b", bg: "rgba(245,158,11,0.1)" },
                ].map(l => (
                  <span key={l.name} style={{ display: "flex", alignItems: "center", gap: 6, cursor: "pointer", padding: "4px 8px", background: l.bg, borderRadius: 6 }}>
                    <span style={{ width: 10, height: 10, background: l.color, borderRadius: "50%", display: "inline-block" }} /> {l.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div style={{ padding: "0 20px 20px", position: "relative" }}>
            <svg viewBox="0 0 600 220" style={{ width: "100%", height: 200 }}>
              <defs>
                <linearGradient id="ta-blueGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4"/>
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0"/>
                </linearGradient>
                <linearGradient id="ta-greenGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#10b981" stopOpacity="0.3"/>
                  <stop offset="100%" stopColor="#10b981" stopOpacity="0"/>
                </linearGradient>
                <linearGradient id="ta-orangeGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.3"/>
                  <stop offset="100%" stopColor="#f59e0b" stopOpacity="0"/>
                </linearGradient>
                <filter id="ta-glow">
                  <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                  <feMerge><feMergeNode in="coloredBlur"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
              </defs>
              {/* Grid */}
              <line x1="50" y1="180" x2="580" y2="180" stroke="var(--border)" strokeWidth="1"/>
              {[140,100,60,20].map(y => <line key={y} x1="50" y1={y} x2="580" y2={y} stroke="var(--border)" strokeWidth="1" opacity="0.5" strokeDasharray="4"/>)}
              {/* Y labels */}
              {[{y:183,t:"0"},{y:143,t:"5"},{y:103,t:"10"},{y:63,t:"15"},{y:23,t:"20"}].map(l => <text key={l.t} x="40" y={l.y} fill="var(--text-muted)" fontSize="10" textAnchor="end">{l.t}</text>)}
              {/* X labels */}
              {[{x:100,t:"Week 1"},{x:230,t:"Week 2"},{x:360,t:"Week 3"},{x:490,t:"Week 4"}].map(l => <text key={l.t} x={l.x} y="198" fill="var(--text-muted)" fontSize="11" textAnchor="middle">{l.t}</text>)}
              {/* Dave blue area */}
              <path d="M100,100 Q165,90 230,75 T360,55 T490,45 L490,180 L100,180 Z" fill="url(#ta-blueGrad)"/>
              <path className="ta-chart-line" d="M100,100 Q165,90 230,75 T360,55 T490,45" fill="none" stroke="#3b82f6" strokeWidth="3" strokeLinecap="round" filter="url(#ta-glow)"/>
              {[{cx:100,cy:100},{cx:230,cy:75},{cx:360,cy:55},{cx:490,cy:45}].map(p => <circle key={`b${p.cx}`} cx={p.cx} cy={p.cy} r="6" fill="var(--bg-card)" stroke="#3b82f6" strokeWidth="3"/>)}
              {/* Jake green area */}
              <path d="M100,140 Q165,130 230,115 T360,95 T490,85 L490,180 L100,180 Z" fill="url(#ta-greenGrad)"/>
              <path className="ta-chart-line" d="M100,140 Q165,130 230,115 T360,95 T490,85" fill="none" stroke="#10b981" strokeWidth="3" strokeLinecap="round" style={{ animationDelay: "0.3s" }}/>
              {[{cx:100,cy:140},{cx:230,cy:115},{cx:360,cy:95},{cx:490,cy:85}].map(p => <circle key={`g${p.cx}`} cx={p.cx} cy={p.cy} r="5" fill="var(--bg-card)" stroke="#10b981" strokeWidth="3"/>)}
              {/* Mike orange area */}
              <path d="M100,160 Q165,155 230,145 T360,130 T490,120 L490,180 L100,180 Z" fill="url(#ta-orangeGrad)"/>
              <path className="ta-chart-line" d="M100,160 Q165,155 230,145 T360,130 T490,120" fill="none" stroke="#f59e0b" strokeWidth="3" strokeLinecap="round" style={{ animationDelay: "0.6s" }}/>
              {[{cx:100,cy:160},{cx:230,cy:145},{cx:360,cy:130},{cx:490,cy:120}].map(p => <circle key={`o${p.cx}`} cx={p.cx} cy={p.cy} r="4" fill="var(--bg-card)" stroke="#f59e0b" strokeWidth="3"/>)}
            </svg>
          </div>
        </div>

        {/* Donut + Leaderboard */}
        <div className="section-card" style={{ padding: 0, overflow: "hidden" }}>
          <div style={{ padding: "20px 20px 0" }}>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: "var(--text-primary)", margin: "0 0 4px" }}>Team Distribution</h2>
            <p style={{ fontSize: 12, color: "var(--text-muted)", margin: 0 }}>Install contribution by team member</p>
          </div>
          <div style={{ padding: 20, display: "flex", alignItems: "center", gap: 24 }}>
            {/* Donut */}
            <div style={{ position: "relative", width: 140, height: 140, flexShrink: 0 }}>
              <svg viewBox="0 0 100 100" style={{ transform: "rotate(-90deg)", width: "100%", height: "100%" }}>
                <circle cx="50" cy="50" r="40" fill="none" stroke="var(--border)" strokeWidth="12"/>
                <circle cx="50" cy="50" r="40" fill="none" stroke="#3b82f6" strokeWidth="12" strokeDasharray="123 251" strokeDashoffset="0"/>
                <circle cx="50" cy="50" r="40" fill="none" stroke="#10b981" strokeWidth="12" strokeDasharray="80 251" strokeDashoffset="-123"/>
                <circle cx="50" cy="50" r="40" fill="none" stroke="#f59e0b" strokeWidth="12" strokeDasharray="48 251" strokeDashoffset="-203"/>
              </svg>
              <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", textAlign: "center" }}>
                <div style={{ fontSize: 28, fontWeight: 800, color: "var(--text-primary)" }}>47</div>
                <div style={{ fontSize: 10, color: "var(--text-muted)" }}>Total</div>
              </div>
            </div>
            {/* Legend */}
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {LEADERS.map(l => (
                  <div key={l.initials} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", background: l.bg, borderRadius: 10, borderLeft: `3px solid ${l.border}` }}>
                    <div style={{ width: 38, height: 38, background: l.grad, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 11, fontWeight: 700 }}>{l.initials}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 600 }}>{l.name}</div>
                      <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{l.pct} of installs</div>
                    </div>
                    <div style={{ fontSize: 18, fontWeight: 800, color: l.color }}>{l.count}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Actions & Heatmap Row ── */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
        {/* Actions by Type */}
        <div className="section-card" style={{ padding: 0, overflow: "hidden" }}>
          <div style={{ padding: "20px 20px 0" }}>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: "var(--text-primary)", margin: "0 0 4px" }}>Actions by Type</h2>
            <p style={{ fontSize: 12, color: "var(--text-muted)", margin: 0 }}>Click any action to see team breakdown</p>
          </div>
          <div style={{ padding: "16px 20px 20px" }}>
            {ACTION_TYPES.map((a, i) => (
              <div key={i} className="ta-action-row" onClick={() => toggleAction(i)} style={{ marginTop: i > 0 ? 8 : 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{ width: 36, height: 36, background: a.iconBg, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>{a.icon}</div>
                    <div>
                      <span style={{ fontSize: 14, fontWeight: 600 }}>{a.title}</span>
                      <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{a.sub}</div>
                    </div>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                    <span style={{ fontSize: 20, fontWeight: 800, color: a.color }}>{a.count}</span>
                    <ChevronDown size={16} color="var(--text-muted)" style={{ transition: "transform 0.2s", transform: expandedActions[i] ? "rotate(180deg)" : "rotate(0)" }} />
                  </div>
                </div>
                <div style={{ height: 10, background: "var(--bg-elevated)", borderRadius: 6, overflow: "hidden" }}>
                  <div className="ta-animated-bar" style={{ width: a.barWidth, height: "100%", background: a.barGrad, borderRadius: 6, animationDelay: `${i * 0.2}s` }} />
                </div>
                {/* Breakdown Panel */}
                <div style={{ maxHeight: expandedActions[i] ? 200 : 0, overflow: "hidden", opacity: expandedActions[i] ? 1 : 0, transition: "max-height 0.3s ease-out, opacity 0.3s" }}>
                  <div style={{ marginTop: 12, paddingTop: 12, borderTop: "1px dashed var(--border)" }}>
                    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
                      {a.breakdown.map(b => (
                        <div key={b.name} style={{ background: "var(--bg-elevated)", padding: 10, borderRadius: 8, textAlign: "center" }}>
                          <div style={{ fontSize: 18, fontWeight: 700, color: b.color }}>{b.count}</div>
                          <div style={{ fontSize: 10, color: "var(--text-muted)" }}>{b.name}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Peak Activity Times - Heatmap */}
        <div className="section-card" style={{ padding: 0, overflow: "hidden" }}>
          <div style={{ padding: "20px 20px 0" }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
              <div>
                <h2 style={{ fontSize: 16, fontWeight: 700, color: "var(--text-primary)", margin: "0 0 4px" }}>Peak Activity Times</h2>
                <p style={{ fontSize: 12, color: "var(--text-muted)", margin: 0 }}>When your team is most active</p>
              </div>
              <select style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", color: "var(--text-primary)", padding: "6px 10px", borderRadius: 6, fontSize: 12, fontFamily: "var(--font-main)" }}>
                <option>This Week</option>
                <option value="30">Last 30 Days</option>
                <option>Last 90 Days</option>
                <option>This Year</option>
              </select>
            </div>
          </div>
          <div style={{ padding: "0 20px 20px" }}>
            {/* Heatmap Grid */}
            <div style={{ display: "grid", gridTemplateColumns: "40px repeat(6, 1fr)", gap: 3, marginBottom: 16 }}>
              {/* Header */}
              <div />
              {DAYS.map(d => <div key={d} style={{ fontSize: 9, color: "var(--text-muted)", textAlign: "center", padding: "4px 0" }}>{d}</div>)}
              {/* Rows */}
              {HEATMAP.map(row => (
                <>
                  <div key={`l-${row.label}`} style={{ fontSize: 9, color: "var(--text-muted)", display: "flex", alignItems: "center" }}>{row.label}</div>
                  {row.vals.map((v, ci) => (
                    <div key={`${row.label}-${ci}`} style={{
                      height: 28, background: `rgba(34,197,94,${v})`, borderRadius: 4,
                      ...(v >= 0.85 ? { boxShadow: "0 0 8px rgba(34,197,94,0.4)", animation: "ta-pulseGlow 2s infinite" } : {}),
                    }} />
                  ))}
                </>
              ))}
            </div>
            {/* Legend */}
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 8, marginBottom: 16 }}>
              <span style={{ fontSize: 10, color: "var(--text-muted)" }}>Less</span>
              <div style={{ display: "flex", gap: 3 }}>
                {[0.1, 0.3, 0.5, 0.7, 0.9].map(o => (
                  <div key={o} style={{ width: 14, height: 14, background: `rgba(34,197,94,${o})`, borderRadius: 3 }} />
                ))}
              </div>
              <span style={{ fontSize: 10, color: "var(--text-muted)" }}>More</span>
            </div>
            {/* Peak Summary */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              <div style={{ background: "linear-gradient(135deg, rgba(34,197,94,0.15), rgba(34,197,94,0.05))", borderRadius: 12, padding: 16, textAlign: "center", border: "1px solid rgba(34,197,94,0.2)" }}>
                <div style={{ fontSize: 10, fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 6 }}>Peak Time</div>
                <div style={{ fontSize: 22, fontWeight: 800, color: "#16a34a" }}>Tue 2-4 PM</div>
              </div>
              <div style={{ background: "var(--bg-elevated)", borderRadius: 12, padding: 16, textAlign: "center" }}>
                <div style={{ fontSize: 10, fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 0.5, marginBottom: 6 }}>Busiest Day</div>
                <div style={{ fontSize: 22, fontWeight: 800, color: "var(--text-primary)" }}>Tuesday</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── View Full Activity Log Link ── */}
      <div className="section-card" style={{ padding: "16px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer", transition: "all 0.2s" }}
        onClick={() => setSection("activity-log")}
        onMouseOver={e => (e.currentTarget.style.background = "var(--bg-elevated)")}
        onMouseOut={e => (e.currentTarget.style.background = "")}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ width: 48, height: 48, background: "linear-gradient(135deg, var(--accent), #1d4ed8)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Activity size={20} color="#fff" />
          </div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)" }}>View Full Activity Log</div>
            <div style={{ fontSize: 12, color: "var(--text-muted)" }}>See all team actions, search by serial #, filter by event type</div>
          </div>
        </div>
        <ArrowRight size={20} color="var(--text-muted)" />
      </div>
    </div>
  );
}
