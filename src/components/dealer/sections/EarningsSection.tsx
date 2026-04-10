"use client";
import { useState } from "react";
import { DollarSign, Users, Wallet, Calendar, TrendingUp, Download } from "lucide-react";

/* ── Earnings Trend data points ── */
const EARNINGS_POINTS = [
  { x: 60, cy: 92, val: "$320", label: "Jul" },
  { x: 115, cy: 85, val: "$348", label: "Aug" },
  { x: 170, cy: 75, val: "$372", label: "Sep" },
  { x: 225, cy: 64, val: "$398", label: "Oct" },
  { x: 280, cy: 48, val: "$438", label: "Nov" },
  { x: 335, cy: 38, val: "$462", label: "Dec", current: true },
];

/* ── Account Growth points ── */
const GROWTH_POINTS = [
  { x: 40, cy: 130 }, { x: 70, cy: 125 }, { x: 100, cy: 118 }, { x: 130, cy: 112 },
  { x: 160, cy: 105 }, { x: 190, cy: 95 }, { x: 220, cy: 88 }, { x: 250, cy: 78 },
  { x: 280, cy: 68 }, { x: 310, cy: 55 }, { x: 340, cy: 45 }, { x: 370, cy: 30 },
];

/* ── Tenure legend ── */
const TENURE = [
  { label: "0-3 months", color: "#a855f7", count: 42, pct: "18%" },
  { label: "3-6 months", color: "#3b82f6", count: 55, pct: "24%" },
  { label: "6-12 months", color: "#22c55e", count: 81, pct: "35%" },
  { label: "12+ months", color: "#f59e0b", count: 53, pct: "23%" },
];

/* ── Accounts table ── */
const ACCOUNTS = [
  { initials: "JD", name: "John Davidson", installed: "Installed Mar 2024", cart: "Club Car Tempo 2024", age: "9 months", earned: "$18.00", avatarBg: "var(--accent)" },
  { initials: "SM", name: "Sarah Miller", installed: "Installed Jan 2024", cart: "E-Z-GO RXV 2023", age: "11 months", earned: "$22.00", avatarBg: "#f59e0b" },
  { initials: "RJ", name: "Robert Johnson", installed: "Installed Feb 2024", cart: "Yamaha Drive2 2024", age: "10 months", earned: "$20.00", avatarBg: "#3b82f6" },
  { initials: "AP", name: "Amanda Peters", installed: "Installed Oct 2024", cart: "Club Car Onward 2024", age: "2 months", earned: "$4.00", avatarBg: "#8b5cf6" },
  { initials: "LT", name: "Lisa Thompson", installed: "Installed Nov 2024", cart: "E-Z-GO Liberty 2024", age: "1 month", earned: "$2.00", avatarBg: "#ec4899" },
];

export default function EarningsSection() {
  const [accountTab, setAccountTab] = useState<"active" | "ended">("active");
  const [accountSearch, setAccountSearch] = useState("");

  return (
    <div>
      {/* ── Page Header ── */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.5, marginBottom: 6, color: "var(--text-primary)" }}>Earnings</h1>
          <p style={{ fontSize: 14, color: "var(--text-muted)" }}>Track your commission from customer installations</p>
        </div>
        <button className="btn btn-secondary" style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <Download size={15} /> Export Report
        </button>
      </div>

      {/* ── Summary Cards ── */}
      <div className="metrics-grid">
        {/* Monthly Earnings */}
        <div className="metric-card card-green">
          <div className="card-top">
            <div className="card-info">
              <div className="metric-label">Monthly Earnings</div>
              <div className="metric-row">
                <div className="metric-value">$462</div>
                <div className="trend up">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: 14, height: 14 }}><path d="M18 15l-6-6-6 6"/></svg>
                  +$24
                </div>
              </div>
            </div>
            <div className="donut-mini"><div className="donut-center-mini"><DollarSign /></div></div>
          </div>
          <div className="card-bottom"><div className="legend-compact"><div className="legend-item-compact">This month&apos;s commission</div></div></div>
        </div>

        {/* Active Accounts */}
        <div className="metric-card card-blue">
          <div className="card-top">
            <div className="card-info">
              <div className="metric-label">Active Accounts</div>
              <div className="metric-row">
                <div className="metric-value">231</div>
                <div className="trend up">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: 14, height: 14 }}><path d="M18 15l-6-6-6 6"/></svg>
                  +12
                </div>
              </div>
            </div>
            <div className="donut-mini"><div className="donut-center-mini"><Users /></div></div>
          </div>
          <div className="card-bottom"><div className="legend-compact"><div className="legend-item-compact">Earning $2/mo each</div></div></div>
        </div>

        {/* Lifetime Earnings */}
        <div className="metric-card card-purple">
          <div className="card-top">
            <div className="card-info">
              <div className="metric-label">Lifetime Earnings</div>
              <div className="metric-row">
                <div className="metric-value">$4,128</div>
                <div className="trend neutral"><TrendingUp size={14} /> Growing</div>
              </div>
            </div>
            <div className="donut-mini"><div className="donut-center-mini"><Wallet /></div></div>
          </div>
          <div className="card-bottom"><div className="legend-compact"><div className="legend-item-compact">Since Mar 2023</div></div></div>
        </div>

        {/* Avg Account Age */}
        <div className="metric-card card-orange">
          <div className="card-top">
            <div className="card-info">
              <div className="metric-label">Avg Account Age</div>
              <div className="metric-row">
                <div className="metric-value">8.2</div>
                <div className="trend up">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: 14, height: 14 }}><path d="M18 15l-6-6-6 6"/></svg>
                  months
                </div>
              </div>
            </div>
            <div className="donut-mini"><div className="donut-center-mini"><Calendar /></div></div>
          </div>
          <div className="card-bottom"><div className="legend-compact"><div className="legend-item-compact">Strong retention</div></div></div>
        </div>
      </div>

      {/* ── Earnings Trend + Quick Stats ── */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 20, marginBottom: 20 }}>
        {/* Earnings Trend Chart */}
        <div className="section theme-green">
          <div className="section-head">
            <h2 className="section-title">Earnings Trend</h2>
            <select style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", borderRadius: 6, padding: "6px 10px", color: "var(--text-primary)", fontSize: 12, fontFamily: "var(--font-main)" }}>
              <option>Last 6 Months</option>
              <option>Last 12 Months</option>
              <option>This Year</option>
            </select>
          </div>
          <div style={{ padding: 20 }}>
            <svg viewBox="0 0 400 180" style={{ width: "100%", height: 220 }}>
              <defs>
                <linearGradient id="earningsGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#22c55e" />
                  <stop offset="100%" stopColor="#22c55e" stopOpacity="0" />
                </linearGradient>
              </defs>
              {/* Grid */}
              {[20,50,80,110,140].map(y => <line key={y} x1="50" y1={y} x2="380" y2={y} stroke="var(--border)" strokeWidth="1" strokeDasharray="4"/>)}
              {/* Y labels */}
              {[{y:24,t:"$500"},{y:54,t:"$400"},{y:84,t:"$300"},{y:114,t:"$200"},{y:144,t:"$100"}].map(l => <text key={l.t} x="42" y={l.y} fill="var(--text-muted)" fontSize="10" textAnchor="end">{l.t}</text>)}
              {/* Area */}
              <path d="M60,92 L115,85 L170,75 L225,64 L280,48 L335,38 L335,140 L60,140 Z" fill="url(#earningsGrad)" opacity="0.3"/>
              {/* Line */}
              <path d="M60,92 Q87,88 115,85 Q142,80 170,75 Q197,69 225,64 Q252,55 280,48 Q307,42 335,38" fill="none" stroke="#22c55e" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              {/* Points */}
              {EARNINGS_POINTS.map(p => (
                <g key={p.x}>
                  {!p.current && <circle cx={p.x} cy={p.cy} r="5" fill="var(--bg-card)" stroke="#22c55e" strokeWidth="2"/>}
                  {!p.current && <text x={p.x} y={p.cy - 10} fill="var(--text-muted)" fontSize="9" textAnchor="middle">{p.val}</text>}
                  {p.current && (
                    <>
                      <circle cx={p.x} cy={p.cy} r="7" fill="#22c55e" stroke="#4ade80" strokeWidth="2"/>
                      <rect x={p.x - 25} y="12" width="50" height="18" rx="4" fill="#22c55e"/>
                      <text x={p.x} y="24" fill="#fff" fontSize="10" textAnchor="middle" fontWeight="600">{p.val}</text>
                    </>
                  )}
                  <text x={p.x} y="158" fill={p.current ? "#4ade80" : "var(--text-muted)"} fontSize="9" textAnchor="middle" fontWeight={p.current ? "600" : "400"}>{p.label}</text>
                </g>
              ))}
            </svg>
            {/* Bottom stats */}
            <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 12, borderTop: "1px solid var(--border)", marginTop: 8 }}>
              <div>
                <div style={{ fontSize: 11, color: "var(--text-muted)" }}>6-Month Total</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: "#4ade80" }}>$2,338</div>
              </div>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Avg Monthly</div>
                <div style={{ fontSize: 18, fontWeight: 700 }}>$390</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Growth</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: "#4ade80" }}>+44%</div>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="section theme-blue">
          <div className="section-head">
            <h2 className="section-title">Quick Stats</h2>
          </div>
          <div style={{ padding: 16 }}>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ background: "var(--bg-elevated)", borderRadius: 10, padding: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Retention Rate</div>
                    <div style={{ fontSize: 22, fontWeight: 700, color: "#3b82f6" }}>93.5%</div>
                  </div>
                  <div style={{ fontSize: 11, color: "#4ade80" }}>+2.1%</div>
                </div>
              </div>
              <div style={{ background: "var(--bg-elevated)", borderRadius: 10, padding: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)" }}>New This Month</div>
                    <div style={{ fontSize: 22, fontWeight: 700, color: "#4ade80" }}>12</div>
                  </div>
                  <div style={{ fontSize: 11, color: "#4ade80" }}>+$24/mo</div>
                </div>
              </div>
              <div style={{ background: "var(--bg-elevated)", borderRadius: 10, padding: 14 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Churned</div>
                    <div style={{ fontSize: 22, fontWeight: 700 }}>3</div>
                  </div>
                  <div style={{ fontSize: 11, color: "#f87171" }}>-$6/mo</div>
                </div>
              </div>
              <div style={{ background: "linear-gradient(135deg, rgba(6,95,70,0.6) 0%, rgba(2,44,34,0.6) 100%)", borderRadius: 10, padding: 14, border: "1px solid #10b981" }}>
                <div style={{ fontSize: 12, color: "#6ee7b7", marginBottom: 4 }}>Next Payout</div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ fontSize: 18, fontWeight: 700, color: "#4ade80" }}>$462.00</div>
                  <div style={{ fontSize: 11, color: "#6ee7b7" }}>Jan 1, 2025</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Account Growth + Tenure ── */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
        {/* Account Growth */}
        <div className="section theme-blue">
          <div className="section-head">
            <h2 className="section-title">Account Growth</h2>
            <select style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", borderRadius: 6, padding: "6px 10px", color: "var(--text-primary)", fontSize: 12, fontFamily: "var(--font-main)" }}>
              <option>Last 12 Months</option>
              <option>Last 6 Months</option>
              <option>This Year</option>
            </select>
          </div>
          <div style={{ padding: 20 }}>
            <svg viewBox="0 0 400 180" style={{ width: "100%", height: 220 }}>
              <defs>
                <linearGradient id="accountGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[20,60,100,140].map(y => <line key={y} x1="40" y1={y} x2="380" y2={y} stroke="var(--border)" strokeWidth="1" strokeDasharray="4"/>)}
              {[{y:24,t:"250"},{y:64,t:"200"},{y:104,t:"150"},{y:144,t:"100"}].map(l => <text key={l.t} x="30" y={l.y} fill="var(--text-muted)" fontSize="10" textAnchor="end">{l.t}</text>)}
              {/* Area */}
              <path d={`M${GROWTH_POINTS.map(p => `${p.x},${p.cy}`).join(" L")} L370,140 L40,140 Z`} fill="url(#accountGrad)" opacity="0.3"/>
              {/* Line */}
              <path d={`M${GROWTH_POINTS.map(p => `${p.x},${p.cy}`).join(" L")}`} fill="none" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              {/* Select points */}
              {[0,2,4,6,8,10].map(i => <circle key={i} cx={GROWTH_POINTS[i].x} cy={GROWTH_POINTS[i].cy} r="4" fill="var(--bg-card)" stroke="#3b82f6" strokeWidth="2"/>)}
              <circle cx="370" cy="30" r="5" fill="#3b82f6" stroke="#60a5fa" strokeWidth="2"/>
              {/* X labels */}
              {[{x:40,t:"Jan"},{x:100,t:"Mar"},{x:160,t:"May"},{x:220,t:"Jul"},{x:280,t:"Sep"},{x:340,t:"Nov"}].map(l => <text key={l.t} x={l.x} y="158" fill="var(--text-muted)" fontSize="9" textAnchor="middle">{l.t}</text>)}
              <text x="370" y="158" fill="#60a5fa" fontSize="9" textAnchor="middle" fontWeight="600">Dec</text>
              {/* Badge */}
              <rect x="350" y="8" width="36" height="18" rx="4" fill="#3b82f6"/>
              <text x="368" y="20" fill="#fff" fontSize="10" textAnchor="middle" fontWeight="600">231</text>
            </svg>
            <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 12, borderTop: "1px solid var(--border)", marginTop: 12 }}>
              <div>
                <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Started With</div>
                <div style={{ fontSize: 16, fontWeight: 700 }}>112</div>
              </div>
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Net Added</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: "#4ade80" }}>+119</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Current</div>
                <div style={{ fontSize: 16, fontWeight: 700, color: "#3b82f6" }}>231</div>
              </div>
            </div>
          </div>
        </div>

        {/* Account Tenure */}
        <div className="section theme-purple">
          <div className="section-head">
            <h2 className="section-title">Account Tenure</h2>
          </div>
          <div style={{ padding: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
              {/* Donut */}
              <svg viewBox="0 0 120 120" style={{ width: 160, height: 160, flexShrink: 0 }}>
                <circle cx="60" cy="60" r="50" fill="none" stroke="var(--border)" strokeWidth="16"/>
                <circle cx="60" cy="60" r="50" fill="none" stroke="#a855f7" strokeWidth="16" strokeDasharray="56.5 257" strokeDashoffset="0" transform="rotate(-90 60 60)"/>
                <circle cx="60" cy="60" r="50" fill="none" stroke="#3b82f6" strokeWidth="16" strokeDasharray="75.4 237.6" strokeDashoffset="-56.5" transform="rotate(-90 60 60)"/>
                <circle cx="60" cy="60" r="50" fill="none" stroke="#22c55e" strokeWidth="16" strokeDasharray="109.9 203.1" strokeDashoffset="-131.9" transform="rotate(-90 60 60)"/>
                <circle cx="60" cy="60" r="50" fill="none" stroke="#f59e0b" strokeWidth="16" strokeDasharray="72.3 240.7" strokeDashoffset="-241.8" transform="rotate(-90 60 60)"/>
                <text x="60" y="56" fill="var(--text-primary)" fontSize="18" fontWeight="700" textAnchor="middle">231</text>
                <text x="60" y="72" fill="var(--text-muted)" fontSize="10" textAnchor="middle">accounts</text>
              </svg>
              {/* Legend */}
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
                {TENURE.map(t => (
                  <div key={t.label} style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <div style={{ width: 12, height: 12, background: t.color, borderRadius: 3 }} />
                      <span style={{ fontSize: 13, color: "var(--text-muted)" }}>{t.label}</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                      <span style={{ fontSize: 13, fontWeight: 600 }}>{t.count}</span>
                      <span style={{ fontSize: 11, color: "var(--text-muted)" }}>{t.pct}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            {/* Bottom stats */}
            <div style={{ marginTop: 16, paddingTop: 12, borderTop: "1px solid var(--border)", display: "flex", gap: 16 }}>
              {[
                { label: "Avg Tenure", value: "8.2 mo", color: "#8b5cf6" },
                { label: "Longest", value: "24 mo", color: "#f59e0b" },
                { label: "Retention", value: "93.5%", color: "#22c55e" },
              ].map(s => (
                <div key={s.label} style={{ flex: 1, background: "var(--bg-elevated)", borderRadius: 8, padding: 12, textAlign: "center" }}>
                  <div style={{ fontSize: 11, color: "var(--text-muted)" }}>{s.label}</div>
                  <div style={{ fontSize: 18, fontWeight: 700, color: s.color }}>{s.value}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Earnings by Account Table ── */}
      <div className="section theme-green">
        <div className="section-head">
          <h2 className="section-title">Earnings by Account</h2>
          <div className="section-controls">
            <input type="text" placeholder="Search accounts..." value={accountSearch} onChange={e => setAccountSearch(e.target.value)}
              className="search-input" />
            <div className="tabs">
              {(["active", "ended"] as const).map(tab => (
                <button key={tab} className={`tab${accountTab === tab ? " active" : ""}`} onClick={() => setAccountTab(tab)}>
                  {tab === "active" ? "Active" : "Ended"}
                </button>
              ))}
            </div>
          </div>
        </div>
        <table className="table">
          <thead>
            <tr><th>Account</th><th>Cart</th><th>Status</th><th>Monthly Rate</th><th>Account Age</th><th>Total Earned</th></tr>
          </thead>
          <tbody>
            {ACCOUNTS.map(a => (
              <tr key={a.initials}>
                <td>
                  <div className="customer-cell">
                    <div className="customer-avatar" style={{ background: a.avatarBg }}>{a.initials}</div>
                    <div>
                      <div className="customer-name">{a.name}</div>
                      <div className="customer-email">{a.installed}</div>
                    </div>
                  </div>
                </td>
                <td><span style={{ color: "var(--text-muted)" }}>{a.cart}</span></td>
                <td><span className="status-badge online">Active</span></td>
                <td><div style={{ fontWeight: 600, color: "#4ade80" }}>$2.00</div></td>
                <td><div style={{ fontWeight: 500 }}>{a.age}</div></td>
                <td><div style={{ fontWeight: 700, color: "#4ade80" }}>{a.earned}</div></td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="section-foot">
          Showing 5 of 231 active accounts &bull; <a href="#" onClick={e => { e.preventDefault(); alert("View All 231 Accounts..."); }}>View All</a>
        </div>
      </div>
    </div>
  );
}
