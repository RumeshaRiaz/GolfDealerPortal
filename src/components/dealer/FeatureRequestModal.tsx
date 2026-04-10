"use client";
import { useState } from "react";
import { MapPin, BatteryCharging, Activity, MoreHorizontal, Info, Send } from "lucide-react";

const CATEGORIES = [
  { value: "tracking",    label: "Tracking",    icon: <MapPin size={22} color="#3b82f6" />,      bg: "#dbeafe", border: "#3b82f6",  textColor: "#1e40af", selected: true },
  { value: "battery",     label: "Battery",     icon: <BatteryCharging size={22} color="#64748b" />, bg: "var(--bg-elevated)", border: "var(--border)", textColor: "var(--text-primary)", selected: false },
  { value: "diagnostics", label: "Diagnostics", icon: <Activity size={22} color="#64748b" />,    bg: "var(--bg-elevated)", border: "var(--border)", textColor: "var(--text-primary)", selected: false },
  { value: "other",       label: "Other",       icon: <MoreHorizontal size={22} color="#64748b" />, bg: "var(--bg-elevated)", border: "var(--border)", textColor: "var(--text-primary)", selected: false },
];

const PRIORITIES = [
  { value: "nice",      emoji: "👍", label: "Nice to Have", color: "#4ade80",  selectedBg: "rgba(74,222,128,0.1)",   selectedBorder: "#4ade80",  selectedText: "#4ade80" },
  { value: "important", emoji: "⭐", label: "Important",    color: "#fbbf24",  selectedBg: "#fef3c7",                selectedBorder: "#fbbf24",  selectedText: "#b45309" },
  { value: "critical",  emoji: "🔥", label: "Critical",     color: "#ef4444",  selectedBg: "rgba(239,68,68,0.1)",    selectedBorder: "#ef4444",  selectedText: "#ef4444" },
];

export default function FeatureRequestModal({ onClose }: { onClose: () => void }) {
  const [category, setCategory] = useState("tracking");
  const [priority, setPriority] = useState("important");
  const [description, setDescription] = useState("");

  const handleSubmit = () => {
    alert("Thank You!\n\nYour suggestion has been submitted to our product team.");
    onClose();
  };

  return (
    <div
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.7)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 2000, padding: 20 }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        style={{ background: "var(--bg-card)", borderRadius: 16, width: "100%", maxWidth: 480, maxHeight: "90vh", overflowY: "auto", boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5)" }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ padding: 20, borderBottom: "1px solid #334155", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 44, height: 44, background: "linear-gradient(135deg, #fbbf24, #f59e0b)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="9" y1="18" x2="15" y2="18"/><line x1="10" y1="22" x2="14" y2="22"/>
                <path d="M15.09 14c.18-.98.65-1.74 1.41-2.5A4.65 4.65 0 0 0 18 8 6 6 0 0 0 6 8c0 1 .23 2.23 1.5 3.5A4.61 4.61 0 0 1 8.91 14"/>
              </svg>
            </div>
            <div>
              <h3 style={{ fontSize: 18, fontWeight: 600, color: "var(--text-primary)", margin: 0 }}>Suggest a Feature</h3>
              <div style={{ fontSize: 12, color: "#64748b", marginTop: 2 }}>Help us improve CartHawk</div>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{ background: "none", border: "none", color: "#94a3b8", fontSize: 24, cursor: "pointer", lineHeight: 1, padding: "0 4px" }}
          >
            &times;
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: 20 }}>

          {/* Category */}
          <div style={{ marginBottom: 20 }}>
            <label style={{ fontSize: 13, color: "#64748b", display: "block", marginBottom: 10 }}>What area is this about?</label>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10 }}>
              {CATEGORIES.map(c => {
                const selected = category === c.value;
                return (
                  <div
                    key={c.value}
                    onClick={() => setCategory(c.value)}
                    style={{
                      background: selected ? c.bg : "var(--bg-elevated)",
                      border: `2px solid ${selected ? c.border : "var(--border)"}`,
                      borderRadius: 10, padding: 12, cursor: "pointer", textAlign: "center", transition: "all 0.15s",
                    }}
                  >
                    <div style={{ fontSize: 22, marginBottom: 4, display: "flex", justifyContent: "center" }}>
                      {c.icon}
                    </div>
                    <div style={{ fontSize: 13, fontWeight: 500, color: selected ? c.textColor : "var(--text-primary)" }}>{c.label}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Description */}
          <div style={{ marginBottom: 20 }}>
            <label style={{ fontSize: 13, color: "#64748b", display: "block", marginBottom: 8 }}>Describe your idea</label>
            <textarea
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder="What would you like to see? Be as specific as possible..."
              style={{ width: "100%", minHeight: 100, background: "var(--bg-elevated)", border: "1px solid var(--border)", borderRadius: 10, padding: 14, color: "var(--text-primary)", fontSize: 14, resize: "vertical", boxSizing: "border-box", fontFamily: "var(--font-main)", outline: "none" }}
              onFocus={e => { e.currentTarget.style.borderColor = "#3b82f6"; }}
              onBlur={e => { e.currentTarget.style.borderColor = "var(--border)"; }}
            />
          </div>

          {/* Priority */}
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 13, color: "#64748b", display: "block", marginBottom: 10 }}>How important is this to you?</label>
            <div style={{ display: "flex", gap: 10 }}>
              {PRIORITIES.map(p => {
                const selected = priority === p.value;
                return (
                  <div
                    key={p.value}
                    onClick={() => setPriority(p.value)}
                    style={{
                      flex: 1, background: selected ? p.selectedBg : "var(--bg-elevated)",
                      border: `2px solid ${selected ? p.selectedBorder : "var(--border)"}`,
                      borderRadius: 10, padding: 12, cursor: "pointer", textAlign: "center", transition: "all 0.15s",
                    }}
                  >
                    <div style={{ fontSize: 18, marginBottom: 4 }}>{p.emoji}</div>
                    <div style={{ fontSize: 12, fontWeight: 500, color: selected ? p.selectedText : "var(--text-primary)" }}>{p.label}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Info Note */}
          <div style={{ background: "var(--info-bg)", border: "1px solid rgba(59,130,246,0.3)", borderRadius: 10, padding: 12, display: "flex", gap: 10, alignItems: "flex-start" }}>
            <Info size={14} color="#3b82f6" style={{ flexShrink: 0, marginTop: 2 }} />
            <div style={{ fontSize: 12, color: "var(--info)" }}>Your feedback helps shape the future of CartHawk. We review every suggestion and prioritize based on impact.</div>
          </div>
        </div>

        {/* Footer */}
        <div style={{ borderTop: "1px solid var(--border)", padding: "16px 20px", display: "flex", gap: 12 }}>
          <button
            onClick={onClose}
            style={{ flex: 1, background: "var(--bg-elevated)", border: "1px solid var(--border)", padding: 14, borderRadius: 10, color: "var(--text-secondary)", cursor: "pointer", fontSize: 14, fontWeight: 500, fontFamily: "var(--font-main)" }}
          >
            Cancel
          </button>
          <button
            onClick={handleSubmit}
            style={{ flex: 1, background: "linear-gradient(135deg, #3b82f6, #1d4ed8)", border: "none", padding: 14, borderRadius: 10, color: "#fff", cursor: "pointer", fontSize: 14, fontWeight: 600, fontFamily: "var(--font-main)", display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}
          >
            <Send size={14} /> Submit Idea
          </button>
        </div>
      </div>
    </div>
  );
}
