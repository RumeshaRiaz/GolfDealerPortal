"use client";
import { useState } from "react";
import {
  Megaphone, DollarSign, Target, Eye, TrendingUp, Download, Plus,
  Percent, ShieldCheck, Users, Pencil, Copy, XCircle,
  Lightbulb, Sun, Heart
} from "lucide-react";

const PROMO_TABS = [
  { key: "active", label: "Active (3)" },
  { key: "scheduled", label: "Scheduled (1)" },
  { key: "ended", label: "Ended (8)" },
];

interface PromoCard {
  title: string;
  subtitle: string;
  headerBg: string;
  headerBorder: string;
  iconColor: string;
  subtitleColor: string;
  icon: React.ReactNode;
  statusLabel: string;
  stats: { value: string; label: string; color?: string }[];
  tab: "active" | "scheduled" | "ended";
}

const PROMO_CARDS: PromoCard[] = [
  {
    title: "Holiday Special - 20% Off",
    subtitle: "First 3 months of any subscription",
    headerBg: "linear-gradient(135deg, #dcfce7, #bbf7d0)",
    headerBorder: "#86efac",
    iconColor: "#16a34a", subtitleColor: "#166534",
    icon: <Percent size={20} />,
    statusLabel: "Active",
    stats: [
      { value: "342", label: "Views" },
      { value: "89", label: "Clicks" },
      { value: "23", label: "Conversions", color: "#16a34a" },
      { value: "Dec 31", label: "Ends", color: "#dc2626" },
    ],
    tab: "active",
  },
  {
    title: "Free Immobilizer Month",
    subtitle: "Upgrade to immobilizer, first month free",
    headerBg: "linear-gradient(135deg, #e0e7ff, #c7d2fe)",
    headerBorder: "#a5b4fc",
    iconColor: "#4338ca", subtitleColor: "#4338ca",
    icon: <ShieldCheck size={20} />,
    statusLabel: "Active",
    stats: [
      { value: "256", label: "Views" },
      { value: "67", label: "Clicks" },
      { value: "18", label: "Conversions", color: "#16a34a" },
      { value: "Jan 15", label: "Ends" },
    ],
    tab: "active",
  },
  {
    title: "Referral Bonus - $25",
    subtitle: "Credit for each referred customer",
    headerBg: "linear-gradient(135deg, #ffedd5, #fed7aa)",
    headerBorder: "#fdba74",
    iconColor: "#c2410c", subtitleColor: "#c2410c",
    icon: <Users size={20} />,
    statusLabel: "Active",
    stats: [
      { value: "294", label: "Shared" },
      { value: "45", label: "Clicked" },
      { value: "6", label: "Referrals", color: "#16a34a" },
      { value: "$150", label: "Paid Out", color: "#16a34a" },
    ],
    tab: "active",
  },
];

const PAST_PROMOS = [
  {
    title: "Summer Sale",
    detail: "Ended Sep 1 \u2022 89 views \u2022 12 conversions",
    iconBg: "linear-gradient(135deg, #fef3c7, #fde68a)",
    iconColor: "#d97706",
    icon: <Sun size={14} />,
  },
  {
    title: "Valentine\u2019s Special",
    detail: "Ended Feb 14 \u2022 156 views \u2022 28 conversions",
    iconBg: "linear-gradient(135deg, #fce7f3, #fbcfe8)",
    iconColor: "#db2777",
    icon: <Heart size={14} />,
  },
];

export default function PromotionsSection() {
  const [promoTab, setPromoTab] = useState("active");
  const filtered = PROMO_CARDS.filter(c => c.tab === promoTab);

  return (
    <div className="promo-section">
      {/* ── Page Header ── */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
        <div>
          <h1 className="promo-title">Promotions</h1>
          <p className="promo-subtitle">Create and manage customer promotions</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="promo-btn-secondary">
            <Download size={14} /> Export
          </button>
          <button className="promo-btn-create" onClick={() => alert("Opening create promotion form...")}>
            <Plus size={14} /> Create Promotion
          </button>
        </div>
      </div>

      {/* ── Promo Stats ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
        <div className="promo-stat-card">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <div className="promo-stat-icon" style={{ background: "linear-gradient(135deg, #dcfce7, #bbf7d0)", color: "#16a34a" }}><Megaphone size={20} /></div>
            <span style={{ background: "#dcfce7", color: "#16a34a", padding: "4px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600 }}>Running</span>
          </div>
          <div className="promo-stat-value">3</div>
          <div className="promo-stat-label">Active Promotions</div>
        </div>

        <div className="promo-stat-card">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <div className="promo-stat-icon" style={{ background: "linear-gradient(135deg, #dbeafe, #bfdbfe)", color: "#2563eb" }}><DollarSign size={20} /></div>
            <span style={{ background: "#dcfce7", color: "#16a34a", padding: "4px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600, display: "flex", alignItems: "center", gap: 3 }}><TrendingUp size={12} /> +18%</span>
          </div>
          <div className="promo-stat-value">$2,450</div>
          <div className="promo-stat-label">Promo Revenue</div>
        </div>

        <div className="promo-stat-card">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <div className="promo-stat-icon" style={{ background: "linear-gradient(135deg, #f3e8ff, #e9d5ff)", color: "#7c3aed" }}><Target size={20} /></div>
            <span className="promo-badge-muted">23% rate</span>
          </div>
          <div className="promo-stat-value">47</div>
          <div className="promo-stat-label">Conversions</div>
        </div>

        <div className="promo-stat-card">
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <div className="promo-stat-icon" style={{ background: "linear-gradient(135deg, #fef3c7, #fde68a)", color: "#d97706" }}><Eye size={20} /></div>
            <span className="promo-badge-muted">This month</span>
          </div>
          <div className="promo-stat-value">892</div>
          <div className="promo-stat-label">Impressions</div>
        </div>
      </div>

      {/* ── Promotions List ── */}
      <div className="promo-list-card">
        <div className="promo-list-header">
          <h2 className="promo-list-title">Your Promotions</h2>
          <div style={{ display: "flex", gap: 8 }}>
            {PROMO_TABS.map(t => (
              <button key={t.key} onClick={() => setPromoTab(t.key)}
                className={`promo-tab${promoTab === t.key ? " active" : ""}`}>
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div style={{ padding: 20, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(380px, 1fr))", gap: 16 }}>
          {filtered.map((card, i) => (
            <div key={i} className="promo-card">
              <div style={{ background: card.headerBg, padding: 16, borderBottom: `1px solid ${card.headerBorder}` }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div className="promo-card-icon" style={{ color: card.iconColor }}>
                      {card.icon}
                    </div>
                    <div>
                      <div style={{ fontSize: 16, fontWeight: 700, color: "#0f172a" }}>{card.title}</div>
                      <div style={{ fontSize: 12, color: card.subtitleColor }}>{card.subtitle}</div>
                    </div>
                  </div>
                  <span className="promo-active-badge">{card.statusLabel}</span>
                </div>
              </div>
              <div className="promo-card-stats">
                {card.stats.map((s, si) => (
                  <div key={si} className="promo-card-stat" style={{ borderRight: si < 3 ? "1px solid var(--promo-border)" : "none" }}>
                    <div style={{ fontSize: 20, fontWeight: 700, color: s.color || "#0f172a" }}>{s.value}</div>
                    <div style={{ fontSize: 11, color: "#64748b" }}>{s.label}</div>
                  </div>
                ))}
              </div>
              <div className="promo-card-actions">
                <button className="promo-action-btn" onClick={() => alert(`Editing ${card.title}...`)}><Pencil size={14} /> Edit</button>
                <button className="promo-action-btn" onClick={() => alert(`Duplicating ${card.title}...`)}><Copy size={14} /> Duplicate</button>
                <button className="promo-action-btn-danger" onClick={() => alert(`Ending ${card.title}...`)}><XCircle size={14} /></button>
              </div>
            </div>
          ))}
          {filtered.length === 0 && (
            <div style={{ padding: 40, textAlign: "center", color: "#64748b", gridColumn: "1 / -1" }}>
              No {promoTab} promotions found.
            </div>
          )}
        </div>
      </div>

      {/* ── Two Column: Tips + Past Promos ── */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginTop: 20 }}>
        <div className="promo-tips-card">
          <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
            <div style={{ width: 44, height: 44, background: "linear-gradient(135deg, #f59e0b, #d97706)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", flexShrink: 0 }}>
              <Lightbulb size={20} />
            </div>
            <div>
              <div className="promo-tips-title">Pro Tips for Better Promotions</div>
              <ul className="promo-tips-list">
                <li>Promotions with clear end dates convert <strong>32% better</strong></li>
                <li>Add images to get <strong>3x more engagement</strong></li>
                <li>Seasonal campaigns perform best in golf cart industry</li>
                <li>Referral bonuses drive organic growth at low cost</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="promo-past-card">
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <h3 className="promo-past-title">Past Promotions</h3>
            <button onClick={() => setPromoTab("ended")} style={{ background: "none", border: "none", color: "#3b82f6", fontSize: 13, fontWeight: 500, cursor: "pointer" }}>View All</button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {PAST_PROMOS.map((p, i) => (
              <div key={i} className="promo-past-row">
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 36, height: 36, background: p.iconBg, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", color: p.iconColor }}>{p.icon}</div>
                  <div>
                    <div className="promo-past-name">{p.title}</div>
                    <div className="promo-past-detail">{p.detail}</div>
                  </div>
                </div>
                <button className="promo-reuse-btn" onClick={() => alert(`Duplicating ${p.title}...`)}>Reuse</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
