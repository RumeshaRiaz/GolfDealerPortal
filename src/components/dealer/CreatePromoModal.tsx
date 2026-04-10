"use client";
import { useState, useEffect, useCallback } from "react";
import { Megaphone, ImagePlus, Smartphone, Send, X } from "lucide-react";

interface Props {
  onClose: () => void;
  onPublish: () => void;
  initialName?: string;
}

type CTAType = "Book Now" | "Call Us" | "Learn More";
type AudienceType = "all" | "my";
type OfferType = "fixed" | "percent" | "off" | "free";

function calcPriceDisplay(type: OfferType, value: string, original: string) {
  const parse = (s: string) => parseFloat(s.replace(/[^0-9.]/g, "")) || 0;
  const v = parse(value);
  const o = parse(original);

  if (type === "free") return { html: "FREE", savings: "", savingsColor: "#16a34a" };
  if (type === "percent") {
    if (o > 0 && v > 0) {
      const disc = o * (1 - v / 100);
      const sav = o - disc;
      return { html: `$${disc.toFixed(0)} ~~$${o.toFixed(0)}~~`, savings: `${v}% Off - Save $${sav.toFixed(0)}`, savingsColor: "#16a34a" };
    }
    if (v > 0) return { html: `${v}% OFF`, savings: "Enter original price to show savings", savingsColor: "#64748b" };
    return { html: "Enter discount %", savings: "", savingsColor: "#64748b" };
  }
  if (type === "off") {
    if (o > 0 && v > 0) {
      const disc = o - v;
      return { html: `$${disc.toFixed(0)} ~~$${o.toFixed(0)}~~`, savings: `Save $${v.toFixed(0)}`, savingsColor: "#16a34a" };
    }
    if (v > 0) return { html: `$${v.toFixed(0)} OFF`, savings: "Enter original price to show final price", savingsColor: "#64748b" };
    return { html: "Enter $ off amount", savings: "", savingsColor: "#64748b" };
  }
  // fixed
  if (v > 0 && o > 0 && o > v) {
    const sav = o - v;
    return { html: `$${v.toFixed(0)} ~~$${o.toFixed(0)}~~`, savings: `Save $${sav.toFixed(0)}`, savingsColor: "#16a34a" };
  }
  if (v > 0) return { html: `$${v.toFixed(0)}`, savings: original ? "" : "Add original price to show savings", savingsColor: "#64748b" };
  return { html: "$XX", savings: "", savingsColor: "#64748b" };
}

function PriceDisplay({ html }: { html: string }) {
  const parts = html.split(/~~(.*?)~~/);
  if (parts.length === 3) {
    return (
      <span>
        <span style={{ color: "#16a34a", fontWeight: 700 }}>{parts[0]}</span>{" "}
        <span style={{ textDecoration: "line-through", color: "#64748b", fontSize: 11 }}>{parts[1]}</span>
      </span>
    );
  }
  const isFree = html === "FREE";
  const isDisabled = html.includes("Enter") || html === "$XX";
  return <span style={{ color: isFree ? "#16a34a" : isDisabled ? "#64748b" : "#16a34a", fontWeight: isFree || !isDisabled ? 700 : 400 }}>{html}</span>;
}

const inputStyle: React.CSSProperties = {
  width: "100%", padding: "10px 12px", background: "var(--bg-elevated)",
  border: "1px solid var(--border)", borderRadius: 8, color: "var(--text-primary)",
  fontSize: 14, boxSizing: "border-box", fontFamily: "var(--font-main)", outline: "none",
};
const labelStyle: React.CSSProperties = {
  display: "block", fontSize: 12, fontWeight: 600, color: "var(--text-secondary)", marginBottom: 6,
};

export default function CreatePromoModal({ onClose, onPublish, initialName = "" }: Props) {
  const [title, setTitle] = useState(initialName);
  const [desc, setDesc] = useState("");
  const [offerType, setOfferType] = useState<OfferType>("fixed");
  const [salePrice, setSalePrice] = useState("");
  const [origPrice, setOrigPrice] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cta, setCta] = useState<CTAType>("Book Now");
  const [audience, setAudience] = useState<AudienceType>("all");

  const priceCalc = calcPriceDisplay(offerType, salePrice, origPrice);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  const ctaBtnStyle = useCallback((btn: CTAType): React.CSSProperties => ({
    flex: 1, padding: "10px 8px",
    background: cta === btn ? "linear-gradient(135deg, #22c55e, #16a34a)" : "var(--bg-elevated)",
    color: cta === btn ? "#fff" : "var(--text-secondary)",
    border: cta === btn ? "none" : "1px solid var(--border)",
    borderRadius: 8, fontSize: 12, fontWeight: cta === btn ? 600 : 400,
    cursor: "pointer", fontFamily: "var(--font-main)",
  }), [cta]);

  const audBtnStyle = useCallback((btn: AudienceType): React.CSSProperties => ({
    flex: 1, padding: "10px 8px",
    background: audience === btn ? "linear-gradient(135deg, #22c55e, #16a34a)" : "var(--bg-elevated)",
    color: audience === btn ? "#fff" : "var(--text-secondary)",
    border: audience === btn ? "none" : "1px solid var(--border)",
    borderRadius: 8, fontSize: 12, fontWeight: audience === btn ? 600 : 400,
    cursor: "pointer", fontFamily: "var(--font-main)",
  }), [audience]);

  return (
    <div
      style={{ position: "fixed", inset: 0, background: "rgba(15,23,42,0.5)", backdropFilter: "blur(4px)", zIndex: 2000, display: "flex", alignItems: "center", justifyContent: "center", padding: 20, overflowY: "auto" }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        style={{ background: "var(--bg-card)", borderRadius: 16, width: "100%", maxWidth: 720, boxShadow: "0 25px 50px rgba(0,0,0,0.15)", margin: "auto" }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ padding: "16px 24px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 40, height: 40, background: "linear-gradient(135deg, #f59e0b, #d97706)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>
              <Megaphone size={18} />
            </div>
            <div>
              <h2 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", margin: 0 }}>Create Promotion</h2>
              <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Reach customers with special offers</div>
            </div>
          </div>
          <button onClick={onClose} style={{ background: "var(--bg-elevated)", border: "none", color: "var(--text-muted)", width: 36, height: 36, borderRadius: 8, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <X size={16} />
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: 24, maxHeight: "calc(80vh - 140px)", overflowY: "auto" }}>

          {/* Row 1: Image + Basic Info */}
          <div style={{ display: "grid", gridTemplateColumns: "180px 1fr", gap: 24, marginBottom: 20 }}>
            {/* Image Upload */}
            <div>
              <label style={labelStyle}>Promo Image</label>
              <div
                onClick={() => alert("Opening image upload...")}
                style={{ background: "var(--bg-elevated)", border: "2px dashed var(--border)", borderRadius: 12, padding: 20, textAlign: "center", cursor: "pointer", height: 140, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}
              >
                <div style={{ width: 40, height: 40, background: "linear-gradient(135deg, #dbeafe, #bfdbfe)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 8, color: "#3b82f6" }}>
                  <ImagePlus size={18} />
                </div>
                <div style={{ fontSize: 13, color: "var(--text-secondary)", fontWeight: 500 }}>Upload image</div>
                <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 4 }}>800×400 recommended</div>
              </div>
            </div>
            {/* Title & Desc */}
            <div>
              <div style={{ marginBottom: 12 }}>
                <label style={labelStyle}>Title <span style={{ color: "#ef4444" }}>*</span></label>
                <input type="text" value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g., Spring Service Special" style={inputStyle} />
              </div>
              <div>
                <label style={labelStyle}>Description <span style={{ color: "#ef4444" }}>*</span></label>
                <textarea value={desc} onChange={e => setDesc(e.target.value)} placeholder="Describe what customers will get..." rows={3} style={{ ...inputStyle, resize: "none" }} />
              </div>
            </div>
          </div>

          {/* Row 2: Pricing */}
          <div style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", borderRadius: 12, padding: 16, marginBottom: 20 }}>
            <label style={{ ...labelStyle, marginBottom: 10 }}>Offer Type &amp; Pricing</label>
            <div style={{ display: "grid", gridTemplateColumns: "130px 1fr 1fr auto", gap: 12, alignItems: "end" }}>
              <div>
                <label style={{ display: "block", fontSize: 11, color: "var(--text-muted)", marginBottom: 4 }}>Type</label>
                <select value={offerType} onChange={e => setOfferType(e.target.value as OfferType)} style={{ ...inputStyle, padding: "10px 8px", fontSize: 13 }}>
                  <option value="fixed">Fixed Price</option>
                  <option value="percent">Discount %</option>
                  <option value="off">$ Off</option>
                  <option value="free">Free</option>
                </select>
              </div>
              <div>
                <label style={{ display: "block", fontSize: 11, color: "var(--text-muted)", marginBottom: 4 }}>Sale Price</label>
                <input type="text" value={salePrice} onChange={e => setSalePrice(e.target.value)} placeholder="$149" style={{ ...inputStyle, fontSize: 13 }} />
              </div>
              <div>
                <label style={{ display: "block", fontSize: 11, color: "var(--text-muted)", marginBottom: 4 }}>Original Price</label>
                <input type="text" value={origPrice} onChange={e => setOrigPrice(e.target.value)} placeholder="$199" style={{ ...inputStyle, fontSize: 13 }} />
              </div>
              {/* Shows As box */}
              {offerType !== "free" && (
                <div style={{ background: "linear-gradient(135deg, #dcfce7, #bbf7d0)", border: "1px solid #86efac", borderRadius: 8, padding: "8px 14px", textAlign: "center", minWidth: 100 }}>
                  <div style={{ fontSize: 10, color: "#166534", textTransform: "uppercase", fontWeight: 600 }}>Shows as</div>
                  <div style={{ fontSize: 14, margin: "2px 0" }}>
                    <PriceDisplay html={priceCalc.html} />
                  </div>
                  {priceCalc.savings && <div style={{ fontSize: 11, color: priceCalc.savingsColor, fontWeight: 600 }}>{priceCalc.savings}</div>}
                </div>
              )}
              {offerType === "free" && (
                <div style={{ background: "linear-gradient(135deg, #dcfce7, #bbf7d0)", border: "1px solid #86efac", borderRadius: 8, padding: "8px 14px", textAlign: "center", minWidth: 100 }}>
                  <div style={{ fontSize: 10, color: "#166534", textTransform: "uppercase", fontWeight: 600 }}>Shows as</div>
                  <div style={{ fontSize: 14, margin: "2px 0", color: "#16a34a", fontWeight: 700 }}>FREE</div>
                </div>
              )}
            </div>
          </div>

          {/* Row 3: Date, CTA, Audience */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 16, marginBottom: 20 }}>
            <div>
              <label style={labelStyle}>Expiry Date <span style={{ color: "#ef4444" }}>*</span></label>
              <input type="date" value={expiry} onChange={e => setExpiry(e.target.value)} style={{ ...inputStyle, fontSize: 13 }} />
            </div>
            <div>
              <label style={labelStyle}>Call to Action</label>
              <div style={{ display: "flex", gap: 6 }}>
                <button onClick={() => setCta("Book Now")} style={ctaBtnStyle("Book Now")}>Book Now</button>
                <button onClick={() => setCta("Call Us")} style={ctaBtnStyle("Call Us")}>Call</button>
                <button onClick={() => setCta("Learn More")} style={ctaBtnStyle("Learn More")}>Info</button>
              </div>
            </div>
            <div>
              <label style={labelStyle}>Target Audience</label>
              <div style={{ display: "flex", gap: 6 }}>
                <button onClick={() => setAudience("all")} style={audBtnStyle("all")}>All Nearby</button>
                <button onClick={() => setAudience("my")} style={audBtnStyle("my")}>My Customers</button>
              </div>
            </div>
          </div>

          {/* Row 4: Preview */}
          <div style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", borderRadius: 12, padding: 16 }}>
            <label style={{ ...labelStyle, display: "flex", alignItems: "center", gap: 6, marginBottom: 10 }}>
              <Smartphone size={14} /> Customer App Preview
            </label>
            <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 10, padding: 14 }}>
              <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
                <div style={{ width: 48, height: 48, background: "linear-gradient(135deg, #22c55e, #16a34a)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", flexShrink: 0, fontSize: 22 }}>🏷</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: 14, color: "var(--text-primary)", marginBottom: 2 }}>{title || "Your Title Here"}</div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)", marginBottom: 8 }}>{desc || "Your promotion description..."}</div>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <span style={{ fontSize: 12, background: "#dcfce7", color: "#16a34a", padding: "4px 10px", borderRadius: 10, fontWeight: 600 }}>
                      <PriceDisplay html={priceCalc.html === "$XX" || priceCalc.html.includes("Enter") ? (salePrice || "$149") : priceCalc.html} />
                    </span>
                    <span style={{ fontSize: 11, color: "var(--text-muted)" }}>{expiry ? `Ends ${expiry}` : "Ends Dec 31"}</span>
                    <button style={{ marginLeft: "auto", padding: "6px 14px", background: "linear-gradient(135deg, #22c55e, #16a34a)", color: "#fff", border: "none", borderRadius: 6, fontSize: 12, fontWeight: 600, cursor: "pointer" }}>{cta}</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{ padding: "16px 24px", borderTop: "1px solid var(--border)", display: "flex", justifyContent: "flex-end", gap: 12, background: "var(--bg-elevated)", borderRadius: "0 0 16px 16px" }}>
          <button onClick={onClose} style={{ padding: "12px 24px", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 10, color: "var(--text-secondary)", fontSize: 14, fontWeight: 500, cursor: "pointer", fontFamily: "var(--font-main)" }}>
            Cancel
          </button>
          <button
            onClick={onPublish}
            style={{ padding: "12px 24px", background: "linear-gradient(135deg, #22c55e, #16a34a)", border: "none", borderRadius: 10, color: "#fff", fontSize: 14, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, boxShadow: "0 4px 12px rgba(34,197,94,0.3)", fontFamily: "var(--font-main)" }}
          >
            <Send size={16} /> Publish Promotion
          </button>
        </div>
      </div>
    </div>
  );
}
