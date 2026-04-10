"use client";
import { useState } from "react";
import { MessageCircle, Phone, Mail, Clock, CheckCircle, AlertCircle, ChevronDown } from "lucide-react";

const TICKETS = [
  { id:"TK-8821", subject:"Commission payout discrepancy",   status:"open",     priority:"high",   created:"Jan 8, 2025",  updated:"2h ago"  },
  { id:"TK-8756", subject:"GPS tracker not updating",        status:"resolved",  priority:"normal", created:"Dec 28, 2024", updated:"Jan 2"   },
  { id:"TK-8701", subject:"Question about AI Revenue Pilot", status:"resolved",  priority:"low",    created:"Dec 20, 2024", updated:"Dec 22"  },
];

const FAQS = [
  { q: "How are dealer commissions calculated?",           a: "You earn $10/month per active cart. Payouts are processed on the 1st of each month via ACH direct deposit." },
  { q: "How do I add a new technician to my team?",        a: "Go to Settings → Team and click 'Invite Team Member'. They'll receive an email to set up their account." },
  { q: "What happens when a customer cancels their plan?", a: "When a customer cancels, their cart is deactivated and removed from your active count in the next billing cycle." },
  { q: "How do I report a GPS tracker hardware issue?",    a: "Create a service request in the Service Requests section, or contact support directly via live chat." },
];

const STAT_CLASS: Record<string,string> = { open: "status-warning", resolved: "status-online", "in-progress": "status-info" };
const PRI_CLASS:  Record<string,string> = { high: "status-offline", normal: "status-info", low: "status-purple" };

export default function SupportSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [form, setForm]       = useState({ subject: "", category: "general", message: "" });
  const [submitted, setSubmitted] = useState(false);

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: "var(--text-primary)", marginBottom: 4 }}>Dealer Support</h2>
        <p style={{ color: "var(--text-muted)", fontSize: 14 }}>Get help from the CartHawk dealer support team.</p>
      </div>

      {/* Contact Cards */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, marginBottom: 24 }}>
        {[
          { icon: <MessageCircle size={22} />, label: "Live Chat", sub: "Available now · Avg 2 min response", color: "var(--success)", badge: "Online" },
          { icon: <Phone size={22} />,         label: "Phone",     sub: "1-800-CARTHAWK · Mon–Fri 8am–6pm",  color: "var(--info)" },
          { icon: <Mail size={22} />,          label: "Email",     sub: "support@carthawk.com · 24h response",color: "var(--purple)" },
        ].map(c => (
          <div key={c.label} className="metric-card" style={{ borderTop: `3px solid ${c.color}`, cursor: "pointer" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
              <div style={{ color: c.color }}>{c.icon}</div>
              {c.badge && <span style={{ background: "var(--success-bg)", color: "var(--success)", fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: "var(--radius-pill)" }}>{c.badge}</span>}
            </div>
            <div style={{ fontWeight: 700, fontSize: 15, color: "var(--text-primary)", marginBottom: 4 }}>{c.label}</div>
            <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{c.sub}</div>
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
        {/* Submit Ticket */}
        <div className="section-card" style={{ marginBottom: 0 }}>
          <div className="section-card-header"><span className="section-card-title">Submit a Ticket</span></div>
          <div className="section-card-body">
            {submitted ? (
              <div style={{ textAlign: "center", padding: "16px 0" }}>
                <CheckCircle size={40} color="var(--success)" style={{ margin: "0 auto 12px" }} />
                <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 6 }}>Ticket Submitted!</div>
                <div style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 16 }}>We&apos;ll respond within 24 hours.</div>
                <button className="btn btn-secondary btn-sm" onClick={() => setSubmitted(false)}>Submit Another</button>
              </div>
            ) : (
              <form onSubmit={e => { e.preventDefault(); setSubmitted(true); }}>
                <div className="form-group"><label className="form-label">Subject</label><input className="form-input" placeholder="Brief description..." value={form.subject} onChange={e => setForm({...form,subject:e.target.value})} required /></div>
                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select className="form-select" value={form.category} onChange={e => setForm({...form,category:e.target.value})}>
                    <option value="general">General Question</option>
                    <option value="billing">Billing & Payouts</option>
                    <option value="technical">Technical Issue</option>
                    <option value="account">Account Management</option>
                  </select>
                </div>
                <div className="form-group"><label className="form-label">Message</label><textarea className="form-input" rows={4} placeholder="Describe your issue..." value={form.message} onChange={e => setForm({...form,message:e.target.value})} required style={{ resize: "vertical" }} /></div>
                <button type="submit" className="btn btn-primary" style={{ width: "100%" }}>Submit Ticket</button>
              </form>
            )}
          </div>
        </div>

        {/* FAQ */}
        <div className="section-card" style={{ marginBottom: 0 }}>
          <div className="section-card-header"><span className="section-card-title">Common Questions</span></div>
          <div>
            {FAQS.map((f, i) => (
              <div key={i} style={{ borderBottom: i < FAQS.length - 1 ? "1px solid var(--border)" : "none" }}>
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  style={{ width: "100%", padding: "14px 20px", background: "transparent", border: "none", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", fontFamily: "var(--font-main)", textAlign: "left", gap: 10 }}>
                  <span style={{ fontSize: 13, fontWeight: 600, color: "var(--text-primary)" }}>{f.q}</span>
                  <ChevronDown size={14} color="var(--text-muted)" style={{ transform: openFaq === i ? "rotate(180deg)" : "", transition: "transform 0.2s", flexShrink: 0 }} />
                </button>
                {openFaq === i && <div style={{ padding: "0 20px 14px", fontSize: 13, color: "var(--text-secondary)", lineHeight: 1.6 }}>{f.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Tickets */}
      <div className="section-card">
        <div className="section-card-header">
          <span className="section-card-title">My Tickets</span>
          <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12, color: "var(--success)" }}>
            <Clock size={13} /> Avg response: 2.4h
          </div>
        </div>
        <div style={{ overflowX: "auto" }}>
          <table className="data-table">
            <thead><tr><th>Ticket ID</th><th>Subject</th><th>Status</th><th>Priority</th><th>Created</th><th>Updated</th><th></th></tr></thead>
            <tbody>
              {TICKETS.map(t => (
                <tr key={t.id}>
                  <td style={{ fontWeight: 700, color: "var(--accent)" }}>{t.id}</td>
                  <td>{t.subject}</td>
                  <td><span className={`status-badge ${STAT_CLASS[t.status]}`}>{t.status === "resolved" ? <><CheckCircle size={10} /> resolved</> : <><AlertCircle size={10} /> {t.status}</>}</span></td>
                  <td><span className={`status-badge ${PRI_CLASS[t.priority]}`}>{t.priority}</span></td>
                  <td style={{ color: "var(--text-muted)", fontSize: 12 }}>{t.created}</td>
                  <td style={{ color: "var(--text-muted)", fontSize: 12 }}>{t.updated}</td>
                  <td><button className="btn btn-secondary btn-sm">View</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
