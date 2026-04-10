"use client";
import { useState } from "react";
import { useDealer } from "@/context/DealerContext";
import {
  MessageCircle, Phone, Mail, Clock, CheckCircle, ChevronDown,
  HelpCircle, PlayCircle, FileText, ShieldCheck, ExternalLink, Send
} from "lucide-react";

const FAQS = [
  {
    q: "How do I reset a device that won't connect?",
    a: "Hold the reset button for 10 seconds until the LED flashes blue. The device will restart and enter pairing mode. If issues persist, check the wiring connections and ensure 12V power is stable.",
  },
  {
    q: "What's the warranty coverage for dealers?",
    a: "All CartHawk devices include a 2-year manufacturer warranty. Dealers receive free replacement units for any defects. Warranty claims can be submitted through this portal under Settings > Warranty Claims.",
  },
  {
    q: "How are commissions calculated and paid?",
    a: "Dealers earn 20% recurring commission on all active subscriptions. Payments are processed monthly on the 15th via ACH direct deposit. View your earnings breakdown in the Earnings tab.",
  },
  {
    q: "Can I transfer a device to a new customer?",
    a: 'Yes! Use the "Transfer Device" option in Cart Settings. The previous subscription will be cancelled and you can set up a new subscription for the new owner. Commission continues under your account.',
  },
  {
    q: "How do I reorder inventory?",
    a: 'Navigate to Inventory & Orders and click "Place Order". Volume discounts apply automatically. Orders typically ship within 2-3 business days via FedEx Ground.',
  },
];

export default function SupportSection() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const { setSection } = useDealer();
  const [ticketCat, setTicketCat] = useState("Technical Issue");
  const [ticketDesc, setTicketDesc] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!ticketDesc.trim()) { alert("Please describe your issue."); return; }
    setSubmitted(true);
  };

  return (
    <div style={{ paddingTop: 24 }}>
      {/* Page Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.5, marginBottom: 6, background: "linear-gradient(135deg, var(--text-primary) 0%, var(--text-secondary) 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            Dealer Support
          </h1>
          <p style={{ fontSize: 15, color: "var(--text-secondary)", margin: 0 }}>Priority support for CartHawk dealer partners</p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, background: "var(--success-bg)", padding: "8px 16px", borderRadius: 20 }}>
          <div style={{ width: 8, height: 8, background: "var(--success)", borderRadius: "50%", animation: "pulse 2s infinite" }} />
          <span style={{ fontSize: 13, fontWeight: 600, color: "var(--success)" }}>All Systems Operational</span>
        </div>
      </div>

      {/* Contact Options */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 20, marginBottom: 24 }}>
        {/* Live Chat */}
        <div
          onClick={() => alert("Opening Live Chat...")}
          style={{ background: "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)", borderRadius: 16, padding: 24, cursor: "pointer", position: "relative", overflow: "hidden", transition: "transform 0.2s, box-shadow 0.2s" }}
          onMouseOver={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 12px 24px rgba(22,163,74,0.3)"; }}
          onMouseOut={e => { (e.currentTarget as HTMLElement).style.transform = ""; (e.currentTarget as HTMLElement).style.boxShadow = ""; }}
        >
          <div style={{ position: "absolute", right: -30, top: -30, width: 100, height: 100, background: "rgba(255,255,255,0.1)", borderRadius: "50%" }} />
          <div style={{ position: "absolute", right: 40, bottom: -20, width: 60, height: 60, background: "rgba(255,255,255,0.05)", borderRadius: "50%" }} />
          <div style={{ position: "relative", zIndex: 1 }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
              <div style={{ width: 52, height: 52, background: "rgba(255,255,255,0.2)", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <MessageCircle size={26} color="#fff" />
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 6, background: "rgba(255,255,255,0.2)", padding: "6px 12px", borderRadius: 20 }}>
                <div style={{ width: 8, height: 8, background: "#fff", borderRadius: "50%", animation: "pulse 2s infinite" }} />
                <span style={{ fontSize: 12, fontWeight: 600, color: "#fff" }}>ONLINE</span>
              </div>
            </div>
            <div style={{ fontSize: 18, fontWeight: 700, color: "#fff", marginBottom: 4 }}>Live Chat</div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.9)" }}>Avg. response: &lt; 2 min</div>
          </div>
        </div>

        {/* Call Support */}
        <div
          onClick={() => { window.location.href = "tel:18002278492"; }}
          style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, padding: 24, cursor: "pointer", overflow: "hidden", transition: "all 0.2s" }}
          onMouseOver={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 12px 24px rgba(0,0,0,0.15)"; (e.currentTarget as HTMLElement).style.borderColor = "#3b82f6"; }}
          onMouseOut={e => { (e.currentTarget as HTMLElement).style.transform = ""; (e.currentTarget as HTMLElement).style.boxShadow = ""; (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
            <div style={{ width: 52, height: 52, background: "linear-gradient(135deg, #dbeafe, #bfdbfe)", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Phone size={26} color="#1d4ed8" />
            </div>
            <ExternalLink size={18} color="var(--text-muted)" />
          </div>
          <div style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginBottom: 4 }}>Call Support</div>
          <div style={{ fontSize: 14, color: "#3b82f6", fontWeight: 500 }}>1-800-CARTHAWK</div>
        </div>

        {/* Email Support */}
        <div
          onClick={() => { window.location.href = "mailto:dealers@carthawk.com"; }}
          style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, padding: 24, cursor: "pointer", overflow: "hidden", transition: "all 0.2s" }}
          onMouseOver={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 12px 24px rgba(0,0,0,0.15)"; (e.currentTarget as HTMLElement).style.borderColor = "#db2777"; }}
          onMouseOut={e => { (e.currentTarget as HTMLElement).style.transform = ""; (e.currentTarget as HTMLElement).style.boxShadow = ""; (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
            <div style={{ width: 52, height: 52, background: "linear-gradient(135deg, #fce7f3, #fbcfe8)", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Mail size={26} color="#db2777" />
            </div>
            <ExternalLink size={18} color="var(--text-muted)" />
          </div>
          <div style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", marginBottom: 4 }}>Email Support</div>
          <div style={{ fontSize: 14, color: "#db2777", fontWeight: 500 }}>dealers@carthawk.com</div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: 24 }}>
        {/* Left Column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          {/* Account Manager */}
          <div style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)", borderRadius: 20, padding: 28, position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", right: -50, top: -50, width: 200, height: 200, background: "radial-gradient(circle, rgba(59,130,246,0.3), transparent 70%)" }} />
            <div style={{ position: "relative", zIndex: 1 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#94a3b8", textTransform: "uppercase", letterSpacing: 1, marginBottom: 20 }}>Your Dedicated Account Manager</div>
              <div style={{ display: "flex", gap: 20, alignItems: "flex-start" }}>
                <div style={{ width: 80, height: 80, background: "linear-gradient(135deg, #3b82f6, #1d4ed8)", borderRadius: 20, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, fontWeight: 700, color: "#fff", flexShrink: 0 }}>JT</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 24, fontWeight: 700, color: "#fff", marginBottom: 4 }}>Jessica Torres</div>
                  <div style={{ fontSize: 14, color: "#94a3b8", marginBottom: 16 }}>Enterprise Account Executive • 5+ years at CartHawk</div>
                  <div style={{ display: "flex", gap: 10 }}>
                    <button
                      onClick={() => alert("Calling Jessica Torres...")}
                      style={{ padding: "10px 20px", background: "#3b82f6", border: "none", borderRadius: 10, color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 8, fontFamily: "var(--font-main)", transition: "background 0.15s" }}
                      onMouseOver={e => (e.currentTarget.style.background = "#2563eb")}
                      onMouseOut={e => (e.currentTarget.style.background = "#3b82f6")}
                    >
                      <Phone size={16} /> Call
                    </button>
                    <button
                      onClick={() => alert("Emailing Jessica Torres...")}
                      style={{ padding: "10px 20px", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 10, color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 8, fontFamily: "var(--font-main)", transition: "background 0.15s" }}
                      onMouseOver={e => (e.currentTarget.style.background = "rgba(255,255,255,0.15)")}
                      onMouseOut={e => (e.currentTarget.style.background = "rgba(255,255,255,0.1)")}
                    >
                      <Mail size={16} /> Email
                    </button>
                    <button
                      onClick={() => alert("Opening scheduling calendar...")}
                      style={{ padding: "10px 20px", background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 10, color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 8, fontFamily: "var(--font-main)", transition: "background 0.15s" }}
                      onMouseOver={e => (e.currentTarget.style.background = "rgba(255,255,255,0.15)")}
                      onMouseOut={e => (e.currentTarget.style.background = "rgba(255,255,255,0.1)")}
                    >
                      <Clock size={16} /> Schedule
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ */}
          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, overflow: "hidden" }}>
            <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 40, height: 40, background: "linear-gradient(135deg, #fef3c7, #fde68a)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <HelpCircle size={20} color="#d97706" />
                </div>
                <h3 style={{ fontSize: 17, fontWeight: 600, color: "var(--text-primary)", margin: 0 }}>Frequently Asked Questions</h3>
              </div>
              <span style={{ fontSize: 13, color: "var(--text-muted)" }}>5 articles</span>
            </div>
            <div>
              {FAQS.map((f, i) => (
                <div key={i} style={{ borderBottom: i < FAQS.length - 1 ? "1px solid var(--border)" : "none" }}>
                  <div
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    style={{ padding: "16px 24px", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", transition: "background 0.15s" }}
                    onMouseOver={e => (e.currentTarget.style.background = "var(--bg-elevated)")}
                    onMouseOut={e => (e.currentTarget.style.background = "transparent")}
                  >
                    <span style={{ fontWeight: 500, color: "var(--text-primary)", fontSize: 14 }}>{f.q}</span>
                    <ChevronDown size={18} color="var(--text-muted)" style={{ transform: openFaq === i ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s", flexShrink: 0 }} />
                  </div>
                  {openFaq === i && (
                    <div style={{ padding: "0 24px 16px 24px", fontSize: 14, color: "var(--text-secondary)", lineHeight: 1.6 }}>{f.a}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {/* Support Hours */}
          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, overflow: "hidden" }}>
            <div style={{ padding: "18px 20px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 10 }}>
              <Clock size={18} color="var(--text-muted)" />
              <h3 style={{ fontSize: 15, fontWeight: 600, color: "var(--text-primary)", margin: 0 }}>Support Hours</h3>
            </div>
            <div style={{ padding: "16px 20px" }}>
              {[
                { day: "Mon - Fri", hours: "8 AM - 8 PM EST" },
                { day: "Saturday", hours: "9 AM - 5 PM EST" },
                { day: "Sunday", hours: null },
              ].map((row, i) => (
                <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: i < 2 ? "1px solid var(--border)" : "none" }}>
                  <span style={{ fontSize: 14, color: "var(--text-muted)" }}>{row.day}</span>
                  <span style={{ fontSize: 14, fontWeight: row.hours ? 600 : 400, color: row.hours ? "var(--text-primary)" : "var(--text-muted)" }}>{row.hours ?? "Closed"}</span>
                </div>
              ))}
              <div style={{ marginTop: 12, padding: 12, background: "var(--warning-bg)", borderRadius: 10, display: "flex", alignItems: "center", gap: 10 }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--warning)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flexShrink: 0 }}><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                <span style={{ fontSize: 12, color: "var(--warning)" }}>Emergency support available 24/7 for critical issues</span>
              </div>
            </div>
          </div>

          {/* Submit Ticket */}
          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, overflow: "hidden" }}>
            <div style={{ padding: "18px 20px", borderBottom: "1px solid var(--border)", display: "flex", alignItems: "center", gap: 10 }}>
              <Send size={18} color="var(--text-muted)" />
              <h3 style={{ fontSize: 15, fontWeight: 600, color: "var(--text-primary)", margin: 0 }}>Submit a Ticket</h3>
            </div>
            <div style={{ padding: "16px 20px" }}>
              {submitted ? (
                <div style={{ textAlign: "center", padding: "16px 0" }}>
                  <CheckCircle size={40} color="var(--success)" style={{ display: "block", margin: "0 auto 12px" }} />
                  <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 6, color: "var(--text-primary)" }}>Ticket Submitted!</div>
                  <div style={{ fontSize: 13, color: "var(--text-muted)", marginBottom: 16 }}>We&apos;ll respond within 24 hours.</div>
                  <button
                    onClick={() => { setTicketDesc(""); setSubmitted(false); }}
                    style={{ padding: "8px 20px", background: "var(--bg-elevated)", border: "1px solid var(--border)", borderRadius: 8, color: "var(--text-secondary)", fontSize: 13, fontWeight: 500, cursor: "pointer", fontFamily: "var(--font-main)" }}
                  >
                    Submit Another
                  </button>
                </div>
              ) : (
                <>
                  <div style={{ marginBottom: 14 }}>
                    <label style={{ fontSize: 13, fontWeight: 500, color: "var(--text-secondary)", display: "block", marginBottom: 6 }}>Category</label>
                    <select
                      value={ticketCat}
                      onChange={e => setTicketCat(e.target.value)}
                      style={{ width: "100%", padding: "10px 12px", border: "1px solid var(--border)", borderRadius: 8, fontSize: 14, color: "var(--text-primary)", background: "var(--bg-elevated)", fontFamily: "var(--font-main)" }}
                    >
                      <option>Technical Issue</option>
                      <option>Billing Question</option>
                      <option>Device Warranty</option>
                      <option>Feature Request</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <div style={{ marginBottom: 14 }}>
                    <label style={{ fontSize: 13, fontWeight: 500, color: "var(--text-secondary)", display: "block", marginBottom: 6 }}>Description</label>
                    <textarea
                      value={ticketDesc}
                      onChange={e => setTicketDesc(e.target.value)}
                      placeholder="Describe your issue..."
                      style={{ width: "100%", padding: "10px 12px", border: "1px solid var(--border)", borderRadius: 8, fontSize: 14, color: "var(--text-primary)", resize: "none", height: 80, fontFamily: "var(--font-main)", background: "var(--bg-elevated)" }}
                    />
                  </div>
                  <button
                    onClick={handleSubmit}
                    style={{ width: "100%", padding: 12, background: "linear-gradient(135deg, #3b82f6, #1d4ed8)", border: "none", borderRadius: 10, color: "#fff", fontSize: 14, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, fontFamily: "var(--font-main)" }}
                  >
                    <Send size={16} /> Submit Ticket
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, overflow: "hidden" }}>
            <div style={{ padding: "18px 20px", borderBottom: "1px solid var(--border)" }}>
              <h3 style={{ fontSize: 15, fontWeight: 600, color: "var(--text-primary)", margin: 0 }}>Quick Links</h3>
            </div>
            <div>
              {[
                { icon: <PlayCircle size={18} color="#1d4ed8" />, iconBg: "linear-gradient(135deg, #dbeafe, #bfdbfe)", label: "Training Videos", onClick: () => setSection("training") },
                { icon: <FileText size={18} color="#16a34a" />, iconBg: "linear-gradient(135deg, #dcfce7, #bbf7d0)", label: "Installation Guides", onClick: () => alert("Opening installation guides...") },
                { icon: <ShieldCheck size={18} color="#7c3aed" />, iconBg: "linear-gradient(135deg, #f3e8ff, #e9d5ff)", label: "Warranty Information", onClick: () => alert("Opening warranty information...") },
              ].map((link, i, arr) => (
                <div
                  key={i}
                  onClick={link.onClick}
                  style={{ padding: "14px 20px", borderBottom: i < arr.length - 1 ? "1px solid var(--border)" : "none", display: "flex", alignItems: "center", gap: 12, cursor: "pointer", transition: "background 0.15s" }}
                  onMouseOver={e => (e.currentTarget.style.background = "var(--bg-elevated)")}
                  onMouseOut={e => (e.currentTarget.style.background = "transparent")}
                >
                  <div style={{ width: 36, height: 36, background: link.iconBg, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {link.icon}
                  </div>
                  <span style={{ fontSize: 14, fontWeight: 500, color: "var(--text-primary)", flex: 1 }}>{link.label}</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
