"use client";
import {
  LayoutDashboard, Car, Activity, Users, DollarSign, Wrench,
  AlertTriangle, Package, Megaphone, Sparkles, Lightbulb,
  Settings, LogOut
} from "lucide-react";
import { useDealer, DealerSection } from "@/context/DealerContext";

const NAV_ITEMS: { key: DealerSection; label: string; icon: React.ReactNode; badge?: string; badgeType?: string }[] = [
  { key: "dashboard",      label: "Dashboard",         icon: <LayoutDashboard size={16} /> },
  { key: "fleet",          label: "Fleet",             icon: <Car size={16} />,             badge: "247" },
  { key: "activity-log",   label: "Activity Log",      icon: <Activity size={16} /> },
  { key: "team-analytics", label: "Team Analytics",    icon: <Users size={16} /> },
  { key: "earnings",       label: "Earnings",          icon: <DollarSign size={16} /> },
  { key: "service",        label: "Service Requests",  icon: <Wrench size={16} />,          badge: "5" },
  { key: "faults",         label: "Active Faults",     icon: <AlertTriangle size={16} />,   badge: "12", badgeType: "warning" },
  { key: "inventory",      label: "Inventory & Orders",icon: <Package size={16} /> },
  { key: "promotions",     label: "Promotions",        icon: <Megaphone size={16} /> },
  { key: "ai-revenue",     label: "AI Revenue Pilot",  icon: <Sparkles size={16} />,        badge: "NEW" },
];

interface Props { onFeatureRequest: () => void; }

export default function DealerSidebar({ onFeatureRequest }: Props) {
  const { activeSection, setSection } = useDealer();

  return (
    <aside className="dealer-sidebar">
      {/* Logo */}
      <div className="sidebar-header">
        <div className="logo">
          <div className="logo-icon">CH</div>
          <div className="logo-text">
            <span className="logo-brand">Cart<span>Hawk</span></span>
            <span className="logo-label">Dealer Portal</span>
          </div>
        </div>
      </div>

      {/* Nav */}
      <ul className="sidebar-nav">
        {NAV_ITEMS.map(({ key, label, icon, badge, badgeType }) => (
          <li key={key}>
            <a
              className={activeSection === key ? "active" : ""}
              onClick={() => setSection(key)}
            >
              {icon}
              {label}
              {badge && (
                <span
                  className={`nav-badge${badgeType === "warning" ? " warning" : ""}`}
                  style={badge === "NEW" ? { background: "linear-gradient(135deg,#8b5cf6,#6366f1)", color: "#fff" } : {}}
                >
                  {badge}
                </span>
              )}
            </a>
          </li>
        ))}
        <li>
          <a onClick={onFeatureRequest}>
            <Lightbulb size={16} />
            Feature Request
          </a>
        </li>
        <li>
          <a
            className={activeSection === "settings" ? "active" : ""}
            onClick={() => setSection("settings")}
          >
            <Settings size={16} />
            Settings
          </a>
        </li>
      </ul>

      {/* Footer */}
      <div style={{ flexShrink: 0, padding: 16, borderTop: "1px solid var(--border)", background: "var(--bg-elevated)" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12 }}>
          <div style={{ width: 40, height: 40, background: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 14, color: "#fff" }}>DM</div>
          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: 600, fontSize: 14, color: "var(--text-primary)" }}>Dave Mitchell</div>
            <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Owner</div>
          </div>
        </div>
        <button
          style={{ width: "100%", padding: "10px 12px", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 8, color: "var(--text-secondary)", fontSize: 13, fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, transition: "all 0.15s", fontFamily: "var(--font-main)" }}
          onMouseOver={(e) => { e.currentTarget.style.background = "var(--danger-bg)"; e.currentTarget.style.color = "var(--danger)"; e.currentTarget.style.borderColor = "var(--danger)"; }}
          onMouseOut={(e) => { e.currentTarget.style.background = "var(--bg-card)"; e.currentTarget.style.color = "var(--text-secondary)"; e.currentTarget.style.borderColor = "var(--border)"; }}
        >
          <LogOut size={14} /> Sign Out
        </button>
      </div>
    </aside>
  );
}
