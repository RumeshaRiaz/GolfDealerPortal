"use client";
import { useState } from "react";
import {
  Package, Truck, DollarSign, TrendingUp, Plus, Download,
  Link, Eye, Check, Lightbulb, MessageSquare
} from "lucide-react";
import PlaceOrderModal from "../PlaceOrderModal";

const INV_TABS = [
  { key: "all", label: "All" },
  { key: "in-stock", label: "In Stock" },
  { key: "installed", label: "Installed" },
];

interface InventoryRow {
  deviceId: string;
  status: "in-stock" | "installed";
  statusLabel: string;
  statusDotStyle?: React.CSSProperties;
  received: string;
  assignedTo: string;
  assignedMuted: boolean;
  actionLabel: string;
  actionIcon: React.ReactNode;
  actionOnClick: () => void;
}

const INVENTORY: InventoryRow[] = [
  {
    deviceId: "CT-2024-00892", status: "in-stock", statusLabel: "In Stock",
    received: "Dec 15, 2024", assignedTo: "Unassigned", assignedMuted: true,
    actionLabel: "Install", actionIcon: <Link size={14} />,
    actionOnClick: () => alert("Installing CT-2024-00892..."),
  },
  {
    deviceId: "CT-2024-00891", status: "in-stock", statusLabel: "In Stock",
    received: "Dec 15, 2024", assignedTo: "Unassigned", assignedMuted: true,
    actionLabel: "Install", actionIcon: <Link size={14} />,
    actionOnClick: () => alert("Installing CT-2024-00891..."),
  },
  {
    deviceId: "CT-2024-00890", status: "installed", statusLabel: "Installed",
    statusDotStyle: { background: "var(--accent)" },
    received: "Dec 12, 2024", assignedTo: "John Davidson", assignedMuted: false,
    actionLabel: "View", actionIcon: <Eye size={14} />,
    actionOnClick: () => alert("Viewing CT-2024-00890..."),
  },
  {
    deviceId: "CT-2024-00889", status: "installed", statusLabel: "Installed",
    statusDotStyle: { background: "var(--accent)" },
    received: "Dec 10, 2024", assignedTo: "Sarah Mitchell", assignedMuted: false,
    actionLabel: "View", actionIcon: <Eye size={14} />,
    actionOnClick: () => alert("Viewing CT-2024-00889..."),
  },
];

interface OrderRow {
  orderId: string;
  date: string;
  quantity: string;
  total: string;
  status: "transit" | "delivered";
  statusLabel: string;
  statusIcon: React.ReactNode;
}

const ORDERS: OrderRow[] = [
  { orderId: "#ORD-2024-156", date: "Dec 20, 2024", quantity: "15 units", total: "$1,050", status: "transit", statusLabel: "In Transit", statusIcon: <Truck size={14} /> },
  { orderId: "#ORD-2024-142", date: "Dec 10, 2024", quantity: "25 units", total: "$1,750", status: "delivered", statusLabel: "Delivered", statusIcon: <Check size={14} /> },
  { orderId: "#ORD-2024-128", date: "Nov 25, 2024", quantity: "20 units", total: "$1,400", status: "delivered", statusLabel: "Delivered", statusIcon: <Check size={14} /> },
];

export default function InventorySection({ onFeatureRequest }: { onFeatureRequest?: () => void }) {
  const [invTab, setInvTab] = useState("all");
  const [showOrderModal, setShowOrderModal] = useState(false);

  const filteredInv = invTab === "all"
    ? INVENTORY
    : INVENTORY.filter(r => r.status === invTab);

  return (
    <>
    <div>
      {/* ── Page Header ── */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.5, marginBottom: 6, color: "var(--text-primary)" }}>Inventory &amp; Orders</h1>
          <p style={{ fontSize: 14, color: "var(--text-muted)" }}>Manage tracker devices and place orders</p>
        </div>
        <button className="btn btn-primary" style={{ display: "flex", alignItems: "center", gap: 6 }} onClick={() => setShowOrderModal(true)}>
          <Plus size={15} /> Place New Order
        </button>
      </div>

      {/* ── Inventory Stats ── */}
      <div className="metrics-grid">
        {/* In Stock */}
        <div className="metric-card card-blue">
          <div className="card-top">
            <div className="card-info">
              <div className="metric-label">In Stock</div>
              <div className="metric-row">
                <div className="metric-value">23</div>
                <div className="trend up">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: 14, height: 14 }}><path d="M18 15l-6-6-6 6"/></svg>
                  Ready
                </div>
              </div>
            </div>
            <div className="donut-mini">
              <svg width="60" height="60" viewBox="0 0 60 60">
                <circle className="donut-segment" cx="30" cy="30" r="24" stroke="var(--accent)" strokeDasharray="120 151"/>
                <circle className="donut-segment" cx="30" cy="30" r="24" stroke="var(--text-muted)" strokeDasharray="31 151" strokeDashoffset="-120"/>
              </svg>
              <div className="donut-center-mini"><Package /></div>
            </div>
          </div>
          <div className="card-bottom">
            <div className="legend-compact">
              <div className="legend-item-compact">
                <span className="legend-dot-sm" style={{ background: "var(--accent)" }}></span>
                <strong>23</strong> in stock
              </div>
              <div className="legend-item-compact">
                <span className="legend-dot-sm" style={{ background: "var(--text-muted)" }}></span>
                <strong>5</strong> reserved
              </div>
            </div>
          </div>
        </div>

        {/* In Transit */}
        <div className="metric-card card-orange">
          <div className="card-top">
            <div className="card-info">
              <div className="metric-label">In Transit</div>
              <div className="metric-row">
                <div className="metric-value">15</div>
                <div className="trend neutral"><Truck size={14} /> Dec 26</div>
              </div>
            </div>
            <div className="donut-mini">
              <svg width="60" height="60" viewBox="0 0 60 60">
                <circle className="donut-segment" cx="30" cy="30" r="24" stroke="var(--warning)" strokeDasharray="100 151"/>
              </svg>
              <div className="donut-center-mini"><Truck /></div>
            </div>
          </div>
          <div className="card-bottom">
            <div className="legend-compact">
              <div className="legend-item-compact">Arriving in 3 days</div>
            </div>
          </div>
        </div>

        {/* Est. Commission */}
        <div className="metric-card card-green">
          <div className="card-top">
            <div className="card-info">
              <div className="metric-label">Est. Commission</div>
              <div className="metric-row">
                <div className="metric-value">$1,050</div>
                <div className="trend up">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: 14, height: 14 }}><path d="M18 15l-6-6-6 6"/></svg>
                  +15%
                </div>
              </div>
            </div>
            <div className="donut-mini">
              <svg width="60" height="60" viewBox="0 0 60 60">
                <circle className="donut-segment" cx="30" cy="30" r="24" stroke="var(--success)" strokeDasharray="130 151"/>
              </svg>
              <div className="donut-center-mini"><DollarSign /></div>
            </div>
          </div>
          <div className="card-bottom">
            <div className="legend-compact">
              <div className="legend-item-compact">This month&apos;s projected earnings</div>
            </div>
          </div>
        </div>

        {/* Attach Rate */}
        <div className="metric-card card-purple">
          <div className="card-top">
            <div className="card-info">
              <div className="metric-label">Attach Rate</div>
              <div className="metric-row">
                <div className="metric-value">87%</div>
                <div className="trend up">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: 14, height: 14 }}><path d="M18 15l-6-6-6 6"/></svg>
                  +5%
                </div>
              </div>
            </div>
            <div className="donut-mini">
              <svg width="60" height="60" viewBox="0 0 60 60">
                <circle className="donut-segment" cx="30" cy="30" r="24" stroke="var(--purple)" strokeDasharray="131 151"/>
                <circle className="donut-segment" cx="30" cy="30" r="24" stroke="var(--text-muted)" strokeDasharray="20 151" strokeDashoffset="-131"/>
              </svg>
              <div className="donut-center-mini"><TrendingUp /></div>
            </div>
          </div>
          <div className="card-bottom">
            <div className="legend-compact">
              <div className="legend-item-compact">vs 82% last month</div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Current Inventory ── */}
      <div className="section theme-blue">
        <div className="section-head">
          <h2 className="section-title">Current Inventory</h2>
          <div className="section-controls">
            <div className="tabs">
              {INV_TABS.map(t => (
                <button key={t.key} className={`tab${invTab === t.key ? " active" : ""}`} onClick={() => setInvTab(t.key)}>
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>Device ID</th>
              <th>Status</th>
              <th>Received</th>
              <th>Assigned To</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredInv.map((r, i) => (
              <tr key={i}>
                <td className="device-id">{r.deviceId}</td>
                <td>
                  <div className="status">
                    <span className="status-dot" style={r.statusDotStyle}></span>
                    {r.statusLabel}
                  </div>
                </td>
                <td>{r.received}</td>
                <td className={r.assignedMuted ? "muted" : ""}>{r.assignedTo}</td>
                <td>
                  <div className="actions">
                    <button className="action" onClick={r.actionOnClick}>{r.actionIcon}{r.actionLabel}</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ── Order History ── */}
      <div className="section theme-purple">
        <div className="section-head">
          <h2 className="section-title">Order History</h2>
          <div className="section-controls">
            <button className="btn btn-secondary" style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <Download size={14} /> Download Invoices
            </button>
          </div>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>Order #</th>
              <th>Date</th>
              <th>Quantity</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {ORDERS.map((o, i) => (
              <tr key={i}>
                <td className="device-id">{o.orderId}</td>
                <td>{o.date}</td>
                <td>{o.quantity}</td>
                <td>{o.total}</td>
                <td><span className={`order-status ${o.status}`}>{o.statusIcon} {o.statusLabel}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ── Dealer Pricing ── */}
      <div className="section theme-green">
        <div className="section-head">
          <h2 className="section-title">Dealer Pricing</h2>
        </div>
        <div className="pricing-grid">
          <div className="pricing-card">
            <div className="pricing-tier">1-24 Units</div>
            <div className="pricing-value">$70</div>
            <div className="pricing-label">per device</div>
          </div>
          <div className="pricing-card featured">
            <div className="pricing-tier">25-99 Units</div>
            <div className="pricing-value">$60</div>
            <div className="pricing-label">per device (14% off)</div>
          </div>
          <div className="pricing-card">
            <div className="pricing-tier">100+ Units</div>
            <div className="pricing-value">$50</div>
            <div className="pricing-label">per device (29% off)</div>
          </div>
        </div>
        <div className="section-info" style={{ margin: "0 20px 20px" }}>
          <Lightbulb size={16} />
          <strong>Revenue Share:</strong> Earn 10% of monthly subscription revenue for every active tracker you install. Current rate: $2/month per active device.
        </div>
      </div>

      {/* ── Feature Request ── */}
      <div className="section">
        <div className="feature-request-card">
          <Lightbulb size={48} style={{ color: "var(--accent)" }} />
          <h3>Have a feature idea?</h3>
          <p>Help us build the tools you need. Your feedback shapes our roadmap.</p>
          <button className="btn btn-primary" onClick={onFeatureRequest} style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <MessageSquare size={14} /> Submit Feature Request
          </button>
        </div>
      </div>
    </div>

    {showOrderModal && <PlaceOrderModal onClose={() => setShowOrderModal(false)} />}
    </>
  );
}
