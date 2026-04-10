"use client";
import { useState } from "react";
import {
  Wrench, Truck, Settings, CheckCircle, Download, Clock,
  Calendar, Phone, Eye, Check, FileText, AlertCircle
} from "lucide-react";
import { DealerModalType, DealerModalData } from "../DealerModal";

interface ServiceSectionProps {
  openModal?: (type: DealerModalType, data?: DealerModalData) => void;
}

/* ── (stats rendered inline using CSS classes) ── */

/* ── Service requests data ── */
interface ServiceRequest {
  avatar: string;
  avatarColor?: string;
  name: string;
  phone: string;
  cartModel: string;
  cartVin: string;
  issueTitle: string;
  issueDetail: string;
  submitted: string;
  submittedAgo: string;
  status: "pending" | "in-progress" | "scheduled" | "new" | "completed";
  statusLabel: string;
  statusIcon: React.ReactNode;
  actions: { icon: React.ReactNode; label: string; alert: string }[];
  highlight?: boolean;
}

const REQUESTS: ServiceRequest[] = [
  {
    avatar: "JD", name: "John Davidson", phone: "(555) 123-4567",
    cartModel: "Club Car Tempo 2024", cartVin: "S/N: PQ2418-567890 • VIN: 1CC567890",
    issueTitle: "Clicking noise when turning", issueDetail: "Also has E-23 fault code",
    submitted: "Dec 18, 2024", submittedAgo: "3 days ago",
    status: "pending", statusLabel: "Pending Pickup", statusIcon: <Clock size={14} />,
    actions: [
      { icon: <Calendar size={14} />, label: "Schedule", alert: "Scheduling pickup for John Davidson..." },
      { icon: <Phone size={14} />, label: "Call", alert: "Calling (555) 123-4567..." },
    ],
    highlight: true,
  },
  {
    avatar: "RJ", avatarColor: "orange", name: "Robert Johnson", phone: "(555) 234-5678",
    cartModel: "Yamaha Drive2 2024", cartVin: "S/N: YM2418-123456 • VIN: YAM123456",
    issueTitle: "Won't hold charge", issueDetail: "Battery drains overnight",
    submitted: "Dec 19, 2024", submittedAgo: "2 days ago",
    status: "pending", statusLabel: "Pending Pickup", statusIcon: <Clock size={14} />,
    actions: [
      { icon: <Calendar size={14} />, label: "Schedule", alert: "Scheduling pickup for Robert Johnson..." },
      { icon: <Phone size={14} />, label: "Call", alert: "Calling (555) 234-5678..." },
    ],
    highlight: true,
  },
  {
    avatar: "MK", avatarColor: "blue", name: "Mike Kennedy", phone: "(555) 345-6789",
    cartModel: "E-Z-GO TXT 2023", cartVin: "S/N: EZ2318-789012 • VIN: EZG789012",
    issueTitle: "Brake adjustment needed", issueDetail: "Brakes feel spongy",
    submitted: "Dec 17, 2024", submittedAgo: "4 days ago",
    status: "in-progress", statusLabel: "In Progress", statusIcon: <Settings size={14} />,
    actions: [
      { icon: <Eye size={14} />, label: "View", alert: "Cart is currently in shop..." },
      { icon: <Check size={14} />, label: "Complete", alert: "Marking as complete..." },
    ],
  },
  {
    avatar: "TW", avatarColor: "green", name: "Tom Wilson", phone: "(555) 456-7890",
    cartModel: "Club Car Onward 2024", cartVin: "S/N: CC2418-345678 • VIN: 1CC345678",
    issueTitle: "Annual maintenance", issueDetail: "Preventative service",
    submitted: "Dec 20, 2024", submittedAgo: "1 day ago",
    status: "scheduled", statusLabel: "Scheduled Dec 28", statusIcon: <Calendar size={14} />,
    actions: [
      { icon: <Eye size={14} />, label: "View", alert: "Appointment Details..." },
      { icon: <Phone size={14} />, label: "Call", alert: "Calling (555) 456-7890..." },
    ],
  },
  {
    avatar: "LP", avatarColor: "purple", name: "Lisa Parker", phone: "(555) 567-8901",
    cartModel: "Star EV Sirius 2024", cartVin: "S/N: SE2418-901234 • VIN: SEV901234",
    issueTitle: "Check engine light on", issueDetail: "Fault code E-15",
    submitted: "Dec 21, 2024", submittedAgo: "Today",
    status: "new", statusLabel: "New Request", statusIcon: <AlertCircle size={14} />,
    actions: [
      { icon: <FileText size={14} />, label: "Review", alert: "Reviewing fault code E-15..." },
      { icon: <Phone size={14} />, label: "Call", alert: "Calling (555) 567-8901..." },
    ],
  },
];

const TABS = [
  { key: "all", label: "All Open (5)" },
  { key: "pending", label: "Pending (2)" },
  { key: "in-progress", label: "In Progress (1)" },
  { key: "completed", label: "Completed" },
];

export default function ServiceSection({ openModal }: ServiceSectionProps) {
  const [activeTab, setActiveTab] = useState("all");

  const filtered = activeTab === "all"
    ? REQUESTS
    : REQUESTS.filter(r => r.status === activeTab);

  return (
    <div>
      {/* ── Page Header ── */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.5, marginBottom: 6, color: "var(--text-primary)" }}>Service Requests</h1>
          <p style={{ fontSize: 14, color: "var(--text-muted)" }}>Customer service requests requiring attention</p>
        </div>
        <button className="btn btn-secondary" style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <Download size={15} /> Export
        </button>
      </div>

      {/* ── Service Stats ── */}
      <div className="metrics-grid">
        {/* Open Requests */}
        <div className="metric-card card-orange">
          <div className="card-top">
            <div className="card-info">
              <div className="metric-label">Open Requests</div>
              <div className="metric-row">
                <div className="metric-value">5</div>
                <div className="trend up">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: 14, height: 14 }}><path d="M18 15l-6-6-6 6"/></svg>
                  +2
                </div>
              </div>
            </div>
            <div className="donut-mini"><div className="donut-center-mini"><Wrench /></div></div>
          </div>
          <div className="card-bottom"><div className="legend-compact"><div className="legend-item-compact">2 new today</div></div></div>
        </div>

        {/* Pending Pickup */}
        <div className="metric-card card-purple">
          <div className="card-top">
            <div className="card-info">
              <div className="metric-label">Pending Pickup</div>
              <div className="metric-row">
                <div className="metric-value">2</div>
                <div className="trend neutral"><Clock size={14} /> Waiting</div>
              </div>
            </div>
            <div className="donut-mini"><div className="donut-center-mini"><Truck /></div></div>
          </div>
          <div className="card-bottom"><div className="legend-compact"><div className="legend-item-compact">Awaiting schedule</div></div></div>
        </div>

        {/* In Progress */}
        <div className="metric-card card-blue">
          <div className="card-top">
            <div className="card-info">
              <div className="metric-label">In Progress</div>
              <div className="metric-row">
                <div className="metric-value">1</div>
                <div className="trend neutral"><Wrench size={14} /> Active</div>
              </div>
            </div>
            <div className="donut-mini"><div className="donut-center-mini"><Settings /></div></div>
          </div>
          <div className="card-bottom"><div className="legend-compact"><div className="legend-item-compact">Being repaired</div></div></div>
        </div>

        {/* Completed */}
        <div className="metric-card card-green">
          <div className="card-top">
            <div className="card-info">
              <div className="metric-label">Completed</div>
              <div className="metric-row">
                <div className="metric-value">23</div>
                <div className="trend up">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: 14, height: 14 }}><path d="M18 15l-6-6-6 6"/></svg>
                  +5
                </div>
              </div>
            </div>
            <div className="donut-mini"><div className="donut-center-mini"><CheckCircle /></div></div>
          </div>
          <div className="card-bottom"><div className="legend-compact"><div className="legend-item-compact">This month</div></div></div>
        </div>
      </div>

      {/* ── Service Requests Table ── */}
      <div className="section theme-orange">
        <div className="section-head">
          <h2 className="section-title">Open Service Requests</h2>
          <div className="section-controls">
          <div className="tabs">
            {TABS.map(t => (
              <button key={t.key} className={`tab${activeTab === t.key ? " active" : ""}`} onClick={() => setActiveTab(t.key)}>
                {t.label}
              </button>
            ))}
          </div>
          </div>
        </div>
        <table className="table">
          <thead>
            <tr>
              <th>Customer</th>
              <th>Cart</th>
              <th>Issue</th>
              <th>Submitted</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((r, i) => (
              <tr key={i} className={r.highlight ? "highlight-row" : ""}>
                <td>
                  <div className="user-cell">
                    <div className={`avatar${r.avatarColor ? ` ${r.avatarColor}` : ""}`}>{r.avatar}</div>
                    <div>
                      <div className="name">{r.name}</div>
                      <div className="email">{r.phone}</div>
                    </div>
                  </div>
                </td>
                <td>
                  <div className="cart-model">{r.cartModel}</div>
                  <div className="cart-vin">{r.cartVin}</div>
                </td>
                <td style={{ maxWidth: 200 }}>
                  <div className="issue-title">{r.issueTitle}</div>
                  <div className="issue-detail">{r.issueDetail}</div>
                </td>
                <td>
                  {r.submitted}<br />
                  <span className="muted">{r.submittedAgo}</span>
                </td>
                <td>
                  <span className={`service-status ${r.status}`}>
                    {r.statusIcon} {r.statusLabel}
                  </span>
                </td>
                <td>
                  <div className="actions">
                    {r.actions.map((a, ai) => (
                      <button key={ai} className="action" onClick={() => alert(a.alert)}>
                        {a.icon}{a.label}
                      </button>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
