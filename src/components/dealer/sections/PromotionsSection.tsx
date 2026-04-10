"use client";
import { useState, useCallback } from "react";
import {
  Megaphone, DollarSign, Target, Eye, TrendingUp, Download, Plus,
  Percent, ShieldCheck, Users, Pencil, Copy, XCircle,
  Lightbulb, Sun, Heart, Check, Info, AlertTriangle
} from "lucide-react";
import CreatePromoModal from "../CreatePromoModal";

const PROMO_TABS = [
  { key: "active", label: "Active (3)" },
  { key: "scheduled", label: "Scheduled (1)" },
  { key: "ended", label: "Ended (8)" },
];

interface PromoCard {
  key: string;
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
    key: "Holiday Special",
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
    key: "Free Immobilizer",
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
    key: "Referral Bonus",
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
    key: "Summer Sale",
    title: "Summer Sale",
    detail: "Ended Sep 1 \u2022 89 views \u2022 12 conversions",
    iconBg: "linear-gradient(135deg, #fef3c7, #fde68a)",
    iconColor: "#d97706",
    icon: <Sun size={14} />,
  },
  {
    key: "Valentines Special",
    title: "Valentine\u2019s Special",
    detail: "Ended Feb 14 \u2022 156 views \u2022 28 conversions",
    iconBg: "linear-gradient(135deg, #fce7f3, #fbcfe8)",
    iconColor: "#db2777",
    icon: <Heart size={14} />,
  },
];

interface Toast { id: number; msg: string; type: "success" | "warning" | "info" }

export default function PromotionsSection() {
  const [promoTab, setPromoTab] = useState("active");
  const [showModal, setShowModal] = useState(false);
  const [modalInitialName, setModalInitialName] = useState("");
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [nextId, setNextId] = useState(0);

  const filtered = PROMO_CARDS.filter(c => c.tab === promoTab);

  const showToast = useCallback((msg: string, type: Toast["type"] = "info") => {
    const id = nextId;
    setNextId(n => n + 1);
    setToasts(t => [...t, { id, msg, type }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), 3000);
  }, [nextId]);

  const openCreate = () => { setModalInitialName(""); setShowModal(true); };
  const openEdit = (name: string) => { showToast(`Editing: ${name}`, "info"); setModalInitialName(name); setShowModal(true); };
  const openDuplicate = (name: string) => { showToast(`Duplicated: ${name} - ready to edit`, "success"); setModalInitialName(name); setShowModal(true); };
  const endPromo = (name: string) => {
    if (confirm(`End "${name}" promotion?\n\nThis will remove it from customer view immediately.`)) {
      showToast(`Promotion ended: ${name}`, "warning");
    }
  };
  const handlePublish = () => {
    setShowModal(false);
    showToast("Promotion published successfully!", "success");
  };

  const toastBg = (type: Toast["type"]) => type === "success" ? "#dcfce7" : type === "warning" ? "#fef3c7" : "#dbeafe";
  const toastColor = (type: Toast["type"]) => type === "success" ? "#166534" : type === "warning" ? "#92400e" : "#1e40af";
  const ToastIcon = ({ type }: { type: Toast["type"] }) =>
    type === "success" ? <Check size={14} /> : type === "warning" ? <AlertTriangle size={14} /> : <Info size={14} />;

  const tabBtnStyle = (key: string): React.CSSProperties => ({
    padding: "8px 16px",
    background: promoTab === key ? "#0f172a" : "var(--bg-elevated)",
    color: promoTab === key ? "#fff" : "#64748b",
    border: "none", borderRadius: 8, fontSize: 13, fontWeight: 500, cursor: "pointer",
    fontFamily: "var(--font-main)",
  });

  return (
    <>
    <div className="promo-section">

      {/* ── Page Header ── */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
        <div>
          <h1 className="promo-title">Promotions</h1>
          <p className="promo-subtitle">Create and manage customer promotions</p>
        </div>
        <div style={{ display: "flex", gap: 10 }}>
          <button className="btn btn-secondary" style={{ display: "flex", alignItems: "center", gap: 6 }} onClick={() => alert("Exporting promotions report...")}>
            <Download size={14} /> Export
          </button>
          <button
            style={{ background: "linear-gradient(135deg, #22c55e, #16a34a)", border: "none", color: "#fff", padding: "10px 16px", borderRadius: 8, fontSize: 14, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontFamily: "var(--font-main)" }}
            onClick={openCreate}
          >
            <Plus size={14} /> Create Promotion
          </button>
        </div>
      </div>

      {/* ── Promo Stats ── */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16, marginBottom: 24 }}>
        <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, padding: 20, boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <div style={{ width: 44, height: 44, background: "linear-gradient(135deg, #dcfce7, #bbf7d0)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", color: "#16a34a" }}><Megaphone size={20} /></div>
            <span style={{ background: "#dcfce7", color: "#16a34a", padding: "4px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600 }}>Running</span>
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, color: "var(--text-primary)", marginBottom: 4 }}>3</div>
          <div style={{ fontSize: 13, color: "#64748b" }}>Active Promotions</div>
        </div>

        <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, padding: 20, boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <div style={{ width: 44, height: 44, background: "linear-gradient(135deg, #dbeafe, #bfdbfe)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", color: "#2563eb" }}><DollarSign size={20} /></div>
            <span style={{ background: "#dcfce7", color: "#16a34a", padding: "4px 10px", borderRadius: 20, fontSize: 11, fontWeight: 600, display: "flex", alignItems: "center", gap: 3 }}><TrendingUp size={12} /> +18%</span>
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, color: "var(--text-primary)", marginBottom: 4 }}>$2,450</div>
          <div style={{ fontSize: 13, color: "#64748b" }}>Promo Revenue</div>
        </div>

        <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, padding: 20, boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <div style={{ width: 44, height: 44, background: "linear-gradient(135deg, #f3e8ff, #e9d5ff)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", color: "#7c3aed" }}><Target size={20} /></div>
            <span style={{ background: "var(--bg-elevated)", color: "#64748b", padding: "4px 10px", borderRadius: 20, fontSize: 11, fontWeight: 500 }}>23% rate</span>
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, color: "var(--text-primary)", marginBottom: 4 }}>47</div>
          <div style={{ fontSize: 13, color: "#64748b" }}>Conversions</div>
        </div>

        <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, padding: 20, boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 12 }}>
            <div style={{ width: 44, height: 44, background: "linear-gradient(135deg, #fef3c7, #fde68a)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", color: "#d97706" }}><Eye size={20} /></div>
            <span style={{ background: "var(--bg-elevated)", color: "#64748b", padding: "4px 10px", borderRadius: 20, fontSize: 11, fontWeight: 500 }}>This month</span>
          </div>
          <div style={{ fontSize: 28, fontWeight: 700, color: "var(--text-primary)", marginBottom: 4 }}>892</div>
          <div style={{ fontSize: 13, color: "#64748b" }}>Impressions</div>
        </div>
      </div>

      {/* ── Promotions List ── */}
      <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, overflow: "hidden", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
        {/* Header with Tabs */}
        <div style={{ padding: "16px 20px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h2 style={{ fontSize: 16, fontWeight: 600, color: "var(--text-primary)", margin: 0 }}>Your Promotions</h2>
          <div style={{ display: "flex", gap: 8 }}>
            {PROMO_TABS.map(t => (
              <button key={t.key} onClick={() => { setPromoTab(t.key); showToast(`Showing ${t.key} promotions`, "info"); }} style={tabBtnStyle(t.key)}>
                {t.label}
              </button>
            ))}
          </div>
        </div>

        {/* Promo Cards Grid */}
        <div style={{ padding: 20, display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(380px, 1fr))", gap: 16 }}>
          {filtered.map((card) => (
            <div key={card.key} style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, overflow: "hidden", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
              {/* Card Header */}
              <div style={{ background: card.headerBg, padding: 16, borderBottom: `1px solid ${card.headerBorder}` }}>
                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <div style={{ width: 44, height: 44, background: "#fff", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 2px 6px rgba(0,0,0,0.08)", color: card.iconColor }}>
                      {card.icon}
                    </div>
                    <div>
                      <div style={{ fontSize: 16, fontWeight: 700, color: "#0f172a" }}>{card.title}</div>
                      <div style={{ fontSize: 12, color: card.subtitleColor }}>{card.subtitle}</div>
                    </div>
                  </div>
                  <span style={{ background: "#16a34a", color: "#fff", padding: "5px 12px", borderRadius: 20, fontSize: 11, fontWeight: 600 }}>{card.statusLabel}</span>
                </div>
              </div>
              {/* Stats Row */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", borderBottom: "1px solid var(--border)" }}>
                {card.stats.map((s, si) => (
                  <div key={si} style={{ padding: "14px 12px", textAlign: "center", borderRight: si < 3 ? "1px solid var(--border)" : "none" }}>
                    <div style={{ fontSize: 20, fontWeight: 700, color: s.color || "var(--text-primary)" }}>{s.value}</div>
                    <div style={{ fontSize: 11, color: "#64748b" }}>{s.label}</div>
                  </div>
                ))}
              </div>
              {/* Actions */}
              <div style={{ padding: "12px 16px", display: "flex", gap: 10 }}>
                <button
                  onClick={() => openEdit(card.key)}
                  style={{ flex: 1, padding: 10, background: "var(--bg-elevated)", border: "1px solid var(--border)", borderRadius: 8, color: "var(--text-secondary)", fontSize: 13, fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6, fontFamily: "var(--font-main)" }}
                >
                  <Pencil size={14} /> Edit
                </button>
                <button
                  onClick={() => openDuplicate(card.key)}
                  style={{ flex: 1, padding: 10, background: "var(--bg-elevated)", border: "1px solid var(--border)", borderRadius: 8, color: "var(--text-secondary)", fontSize: 13, fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6, fontFamily: "var(--font-main)" }}
                >
                  <Copy size={14} /> Duplicate
                </button>
                <button
                  onClick={() => endPromo(card.key)}
                  style={{ padding: "10px 14px", background: "#fef2f2", border: "1px solid #fecaca", borderRadius: 8, color: "#dc2626", fontSize: 13, fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 6, fontFamily: "var(--font-main)" }}
                >
                  <XCircle size={14} />
                </button>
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
        {/* Pro Tips */}
        <div style={{ background: "linear-gradient(135deg, #fef3c7, #fde68a)", border: "1px solid #fcd34d", borderRadius: 14, padding: 20 }}>
          <div style={{ display: "flex", alignItems: "flex-start", gap: 14 }}>
            <div style={{ width: 44, height: 44, background: "linear-gradient(135deg, #f59e0b, #d97706)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", flexShrink: 0 }}>
              <Lightbulb size={20} />
            </div>
            <div>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#92400e", marginBottom: 8 }}>Pro Tips for Better Promotions</div>
              <ul style={{ margin: 0, paddingLeft: 18, fontSize: 13, color: "#92400e", lineHeight: 1.7 }}>
                <li>Promotions with clear end dates convert <strong>32% better</strong></li>
                <li>Add images to get <strong>3x more engagement</strong></li>
                <li>Seasonal campaigns perform best in golf cart industry</li>
                <li>Referral bonuses drive organic growth at low cost</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Past Promos */}
        <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 14, padding: 20, boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            <h3 style={{ fontSize: 15, fontWeight: 600, color: "var(--text-primary)", margin: 0 }}>Past Promotions</h3>
            <button onClick={() => { setPromoTab("ended"); showToast("Showing ended promotions", "info"); }} style={{ background: "none", border: "none", color: "#3b82f6", fontSize: 13, fontWeight: 500, cursor: "pointer" }}>View All</button>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {PAST_PROMOS.map((p) => (
              <div key={p.key} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: 12, background: "var(--bg-elevated)", borderRadius: 10 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 36, height: 36, background: p.iconBg, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", color: p.iconColor }}>{p.icon}</div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)" }}>{p.title}</div>
                    <div style={{ fontSize: 11, color: "#64748b" }}>{p.detail}</div>
                  </div>
                </div>
                <button
                  onClick={() => openDuplicate(p.key)}
                  style={{ background: "var(--bg-card)", border: "1px solid var(--border)", color: "var(--text-secondary)", padding: "6px 12px", borderRadius: 6, fontSize: 12, fontWeight: 500, cursor: "pointer", fontFamily: "var(--font-main)" }}
                >
                  Reuse
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>

    {/* Create/Edit Promo Modal */}
    {showModal && (
      <CreatePromoModal
        onClose={() => setShowModal(false)}
        onPublish={handlePublish}
        initialName={modalInitialName}
      />
    )}

    {/* Toast Container */}
    <div style={{ position: "fixed", top: 80, right: 20, zIndex: 9999, display: "flex", flexDirection: "column", gap: 10, pointerEvents: "none" }}>
      {toasts.map(t => (
        <div key={t.id} style={{
          background: toastBg(t.type), color: toastColor(t.type),
          padding: "12px 16px", borderRadius: 10, fontSize: 14, fontWeight: 500,
          display: "flex", alignItems: "center", gap: 8,
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
          animation: "fadeInRight 0.3s ease",
          pointerEvents: "auto",
        }}>
          <ToastIcon type={t.type} /> {t.msg}
        </div>
      ))}
    </div>
    </>
  );
}
