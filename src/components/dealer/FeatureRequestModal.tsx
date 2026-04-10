"use client";
import { useState } from "react";
import { X, Lightbulb, CheckCircle } from "lucide-react";

export default function FeatureRequestModal({ onClose }: { onClose: () => void }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ title: "", category: "fleet", description: "", priority: "medium" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div
      style={{
        position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)",
        display: "flex", alignItems: "center", justifyContent: "center",
        zIndex: 300, padding: 20,
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "var(--bg-card)", borderRadius: "var(--radius-xl)",
          width: "100%", maxWidth: 480, overflow: "hidden",
          boxShadow: "var(--shadow-xl)", border: "1px solid var(--border)",
        }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border)", background: "var(--bg-elevated)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <div style={{ width: 36, height: 36, background: "var(--accent-dim)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Lightbulb size={18} color="var(--accent)" />
            </div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 15, color: "var(--text-primary)" }}>Feature Request</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Help us improve CartHawk</div>
            </div>
          </div>
          <button className="icon-btn" onClick={onClose}><X size={16} /></button>
        </div>

        {/* Body */}
        <div style={{ padding: 24 }}>
          {submitted ? (
            <div style={{ textAlign: "center", padding: "20px 0" }}>
              <CheckCircle size={48} color="var(--success)" style={{ margin: "0 auto 16px" }} />
              <div style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginBottom: 8 }}>Request Submitted!</div>
              <div style={{ fontSize: 14, color: "var(--text-secondary)", marginBottom: 24 }}>
                Thanks! Our team will review your suggestion. We&apos;ll notify you when there&apos;s an update.
              </div>
              <button className="btn btn-primary" onClick={onClose}>Close</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label className="form-label">Feature Title</label>
                <input className="form-input" placeholder="Brief title for your idea..." value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
              </div>
              <div className="form-group">
                <label className="form-label">Category</label>
                <select className="form-select" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
                  <option value="fleet">Fleet Management</option>
                  <option value="reporting">Reporting & Analytics</option>
                  <option value="customer">Customer Management</option>
                  <option value="billing">Billing & Earnings</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  className="form-input"
                  rows={4}
                  placeholder="Describe the feature and how it would help your business..."
                  value={form.description}
                  onChange={e => setForm({ ...form, description: e.target.value })}
                  required
                  style={{ resize: "vertical" }}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Priority</label>
                <select className="form-select" value={form.priority} onChange={e => setForm({ ...form, priority: e.target.value })}>
                  <option value="low">Low — Nice to have</option>
                  <option value="medium">Medium — Would improve workflow</option>
                  <option value="high">High — Blocking my business</option>
                </select>
              </div>
              <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
                <button type="button" className="btn btn-secondary" style={{ flex: 1 }} onClick={onClose}>Cancel</button>
                <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>Submit Request</button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
