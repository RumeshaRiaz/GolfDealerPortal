"use client";
import { useState } from "react";
import {
  Award, Check, CheckCircle, Clock, Play, Wrench, TrendingUp, Download,
  FolderOpen, Phone, Mail, Headphones, Car, LifeBuoy
} from "lucide-react";

type VideoCategory = "all" | "installation" | "sales" | "advanced";

const VIDEOS = [
  {
    category: "installation" as VideoCategory,
    cat_label: "INSTALLATION",
    cat_color: "#dc2626",
    title: "Installation Walkthrough",
    desc: "Step-by-step device installation guide",
    duration: "8:24",
    status: "complete",
    gradient: "linear-gradient(104.9deg, #dc2626 0%, #991b1b 100%)",
    Icon: Wrench,
    alert: "Playing: Installation Walkthrough",
    border: "1px solid var(--border)",
    activeBorder: false,
  },
  {
    category: "sales" as VideoCategory,
    cat_label: "SALES",
    cat_color: "#16a34a",
    title: "Sales Tips & Best Practices",
    desc: "Increase your attach rate to 40%+",
    duration: "12:15",
    status: "complete",
    gradient: "linear-gradient(104.9deg, #16a34a 0%, #15803d 100%)",
    Icon: TrendingUp,
    alert: "Playing: Sales Tips & Best Practices",
    border: "1px solid var(--border)",
    activeBorder: false,
  },
  {
    category: "sales" as VideoCategory,
    cat_label: "SUPPORT",
    cat_color: "#f59e0b",
    title: "Troubleshooting Guide",
    desc: "Quick fixes for common issues",
    duration: "6:42",
    status: "complete",
    gradient: "linear-gradient(104.9deg, #f59e0b 0%, #d97706 100%)",
    Icon: LifeBuoy,
    alert: "Playing: Troubleshooting Guide",
    border: "1px solid var(--border)",
    activeBorder: false,
  },
  {
    category: "advanced" as VideoCategory,
    cat_label: "ADVANCED",
    cat_color: "#3b82f6",
    title: "Fleet Management Features",
    desc: "For rental fleet operators",
    duration: "10:33",
    status: "continue",
    gradient: "linear-gradient(104.96deg, #3b82f6 0%, #1d4ed8 100%)",
    Icon: Car,
    alert: "Playing: Fleet Management Features",
    border: "2px solid #3b82f6",
    activeBorder: true,
    progress: 35,
  },
];

const DOCS = [
  { bg: "linear-gradient(135deg, #dc2626, #b91c1c)", ext: "PDF", title: "Installation Manual", sub: "Complete setup guide • 2.4 MB", alert: "Downloading Installation Manual..." },
  { bg: "linear-gradient(135deg, #2563eb, #1d4ed8)", ext: "PDF", title: "Wiring Diagrams", sub: "All cart models • 1.8 MB", alert: "Downloading Wiring Diagrams..." },
  { bg: "linear-gradient(135deg, #16a34a, #15803d)", ext: "PDF", title: "Customer FAQ Sheet", sub: "Printable handout • 850 KB", alert: "Downloading Customer FAQ..." },
  { bg: "linear-gradient(135deg, #8b5cf6, #7c3aed)", ext: "ZIP", title: "Marketing Materials", sub: "Flyers, posters, banners • 15 MB", alert: "Downloading Marketing Materials..." },
];

export default function TrainingSection() {
  const [filter, setFilter] = useState<VideoCategory>("all");

  // Keep all cards in DOM, hide via CSS (like HTML does) so grid stays 4-col


  return (
    <div style={{ paddingTop: 24 }}>
      {/* Page Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 28 }}>
        <div>
          <h1 style={{ fontSize: 28, fontWeight: 800, letterSpacing: -0.5, marginBottom: 6, background: "linear-gradient(135deg, var(--text-primary) 0%, var(--text-secondary) 100%)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
            Training &amp; Resources
          </h1>
          <p style={{ fontSize: 15, color: "var(--text-secondary)", margin: 0 }}>Master CartHawk with video courses, guides, and certifications</p>
        </div>
        <div style={{ position: "relative" }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ position: "absolute", left: 14, top: "50%", transform: "translateY(-50%)" }}><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          <input
            type="text"
            placeholder="Search resources..."
            style={{ padding: "12px 16px 12px 44px", border: "1px solid var(--border)", borderRadius: 12, fontSize: 14, width: 280, background: "var(--bg-card)", color: "var(--text-primary)", fontFamily: "var(--font-main)", outline: "none" }}
            onFocus={e => { e.currentTarget.style.borderColor = "var(--accent)"; e.currentTarget.style.boxShadow = "0 0 0 3px var(--accent-dim)"; }}
            onBlur={e => { e.currentTarget.style.borderColor = "var(--border)"; e.currentTarget.style.boxShadow = "none"; }}
          />
        </div>
      </div>

      {/* Training Progress Hero */}
      <div style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)", borderRadius: 20, marginBottom: 24, overflow: "hidden", display: "grid", gridTemplateColumns: "1fr 340px" }}>
        <div style={{ padding: 32 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
            <div style={{ background: "linear-gradient(104.9deg, #f59e0b 0%, #d97706 100%)", padding: "6px 14px", borderRadius: 20, display: "flex", alignItems: "center", gap: 6 }}>
              <Award size={14} color="#fff" />
              <span style={{ fontSize: 12, fontWeight: 600, color: "#fff" }}>CERTIFIED DEALER</span>
            </div>
            <span style={{ fontSize: 13, color: "#94a3b8" }}>Since Jan 2024</span>
          </div>
          <h2 style={{ fontSize: 28, fontWeight: 700, color: "#fff", margin: "0 0 8px 0" }}>Your Training Progress</h2>
          <p style={{ fontSize: 15, color: "#94a3b8", margin: "0 0 24px 0" }}>Complete all modules to unlock advanced dealer benefits</p>
          <div style={{ marginBottom: 24 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <span style={{ fontSize: 13, color: "#94a3b8" }}>Overall Progress</span>
              <span style={{ fontSize: 13, fontWeight: 600, color: "#4ade80" }}>3 of 4 modules complete</span>
            </div>
            <div style={{ height: 10, background: "#334155", borderRadius: 5, overflow: "hidden" }}>
              <div style={{ height: "100%", width: "75%", background: "linear-gradient(90deg, #4ade80, #22c55e)", borderRadius: 5 }} />
            </div>
          </div>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {[
              { label: "Installation", done: true },
              { label: "Sales", done: true },
              { label: "Support", done: true },
              { label: "Fleet (In Progress)", done: false },
            ].map(m => (
              <div key={m.label} style={{ display: "flex", alignItems: "center", gap: 8, background: m.done ? "rgba(74,222,128,0.15)" : "rgba(251,191,36,0.15)", border: `1px solid ${m.done ? "rgba(74,222,128,0.3)" : "rgba(251,191,36,0.3)"}`, padding: "8px 14px", borderRadius: 10 }}>
                {m.done
                  ? <CheckCircle size={16} color="#4ade80" />
                  : <Clock size={16} color="#fbbf24" />
                }
                <span style={{ fontSize: 13, color: m.done ? "#4ade80" : "#fbbf24", fontWeight: 500 }}>{m.label}</span>
              </div>
            ))}
          </div>
        </div>
        <div style={{ background: "linear-gradient(104.96deg, #3b82f6 0%, #1d4ed8 100%)", position: "relative", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", padding: 32 }}>
          <div style={{ position: "absolute", right: -30, top: -30, width: 120, height: 120, background: "rgba(255,255,255,0.1)", borderRadius: "50%" }} />
          <div style={{ position: "absolute", left: -20, bottom: -20, width: 80, height: 80, background: "rgba(255,255,255,0.08)", borderRadius: "50%" }} />
          <div style={{ textAlign: "center", position: "relative", zIndex: 1 }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: "rgba(255,255,255,0.8)", marginBottom: 12, textTransform: "uppercase", letterSpacing: 1 }}>Continue Learning</div>
            <div
              onClick={() => alert("Playing: Fleet Management Features")}
              style={{ width: 80, height: 80, background: "rgba(255,255,255,0.2)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 16px", cursor: "pointer", transition: "transform 0.2s, background 0.2s" }}
              onMouseOver={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1.1)"; (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.3)"; }}
              onMouseOut={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1)"; (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.2)"; }}
            >
              <Play size={32} color="#fff" style={{ marginLeft: 4 }} />
            </div>
            <div style={{ fontSize: 16, fontWeight: 600, color: "#fff", marginBottom: 4 }}>Fleet Management</div>
            <div style={{ fontSize: 13, color: "rgba(255,255,255,0.8)" }}>10 min remaining</div>
          </div>
        </div>
      </div>

      {/* Video Courses */}
      <div style={{ marginBottom: 32 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
          <h3 style={{ fontSize: 18, fontWeight: 600, color: "var(--text-primary)", margin: 0 }}>Video Courses</h3>
          <div style={{ display: "flex", gap: 8 }}>
            {(["all", "installation", "sales", "advanced"] as VideoCategory[]).map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                style={{
                  padding: "8px 16px",
                  background: filter === f ? "var(--text-primary)" : "var(--bg-elevated)",
                  border: "none",
                  borderRadius: 8,
                  color: filter === f ? "var(--bg-page)" : "var(--text-secondary)",
                  fontSize: 13,
                  fontWeight: 500,
                  cursor: "pointer",
                  fontFamily: "var(--font-main)",
                  transition: "all 0.15s",
                  textTransform: "capitalize",
                }}
              >
                {f.charAt(0).toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
          {VIDEOS.map((v, i) => (
            <div
              key={i}
              onClick={() => alert(v.alert)}
              data-category={v.category}
              style={{
                background: "var(--bg-card)",
                border: v.border,
                borderRadius: 16,
                overflow: "hidden",
                cursor: "pointer",
                transition: "all 0.2s",
                boxShadow: v.activeBorder ? "0 4px 12px rgba(59,130,246,0.15)" : "none",
                display: (filter === "all" || v.category === filter) ? "block" : "none",
              }}
              onMouseOver={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-4px)"; (e.currentTarget as HTMLElement).style.boxShadow = v.activeBorder ? "0 12px 24px rgba(59,130,246,0.2)" : "0 12px 24px rgba(0,0,0,0.25)"; }}
              onMouseOut={e => { (e.currentTarget as HTMLElement).style.transform = ""; (e.currentTarget as HTMLElement).style.boxShadow = v.activeBorder ? "0 4px 12px rgba(59,130,246,0.15)" : "none"; }}
            >
              {/* Thumbnail */}
              <div style={{ height: 120, background: v.gradient, position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <v.Icon size={72} color="rgba(255,255,255,0.35)" strokeWidth={1.25} />
                {/* Status badge — top right */}
                {v.status === "complete" && (
                  <div style={{ position: "absolute", top: 12, right: 12, background: "#22c55e", padding: "4px 10px", borderRadius: 12, display: "flex", alignItems: "center", gap: 4 }}>
                    <Check size={12} color="#fff" />
                    <span style={{ fontSize: 11, fontWeight: 600, color: "#fff" }}>COMPLETE</span>
                  </div>
                )}
                {v.status === "continue" && (
                  <div style={{ position: "absolute", top: 12, right: 12, background: "#fbbf24", padding: "4px 10px", borderRadius: 12, display: "flex", alignItems: "center", gap: 4 }}>
                    <Play size={12} color="#0f172a" />
                    <span style={{ fontSize: 11, fontWeight: 600, color: "#0f172a" }}>CONTINUE</span>
                  </div>
                )}
                {/* Duration — bottom left */}
                <div style={{ position: "absolute", bottom: 12, left: 12, background: "rgba(0,0,0,0.6)", padding: "4px 8px", borderRadius: 6 }}>
                  <span style={{ fontSize: 11, color: "#fff" }}>{v.duration}</span>
                </div>
                {/* Progress bar — fleet card only, at very bottom */}
                {v.progress !== undefined && (
                  <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, height: 4, background: "rgba(0,0,0,0.3)" }}>
                    <div style={{ height: "100%", width: `${v.progress}%`, background: "#fbbf24" }} />
                  </div>
                )}
              </div>
              {/* Card body */}
              <div style={{ padding: "16px 17px" }}>
                <div style={{ fontSize: 11, fontWeight: 600, lineHeight: "13px", color: v.cat_color, marginBottom: 4 }}>{v.cat_label}</div>
                <div style={{ fontSize: 15, fontWeight: 600, lineHeight: "18px", color: "var(--text-primary)", marginBottom: 4 }}>{v.title}</div>
                <div style={{ fontSize: 13, fontWeight: 400, lineHeight: "16px", color: "var(--text-muted)" }}>{v.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Documents & Resources */}
      <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr", gap: 24, marginBottom: 32 }}>
        {/* Documents */}
        <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, overflow: "hidden" }}>
          <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <div style={{ width: 40, height: 40, background: "linear-gradient(135deg, #dbeafe, #bfdbfe)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <FolderOpen size={20} color="#1d4ed8" />
              </div>
              <h3 style={{ fontSize: 17, fontWeight: 600, color: "var(--text-primary)", margin: 0 }}>Documents &amp; Downloads</h3>
            </div>
            <button
              onClick={() => alert("Downloading all documents as ZIP...")}
              style={{ padding: "8px 16px", background: "var(--bg-elevated)", border: "none", borderRadius: 8, color: "var(--text-secondary)", fontSize: 13, fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontFamily: "var(--font-main)" }}
            >
              <Download size={14} /> Download All
            </button>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr" }}>
            {DOCS.map((d, i) => (
              <div
                key={i}
                onClick={() => alert(d.alert)}
                style={{
                  padding: "20px 24px",
                  borderRight: i % 2 === 0 ? "1px solid var(--border)" : "none",
                  borderBottom: i < 2 ? "1px solid var(--border)" : "none",
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  cursor: "pointer",
                  transition: "background 0.15s",
                }}
                onMouseOver={e => (e.currentTarget.style.background = "var(--bg-elevated)")}
                onMouseOut={e => (e.currentTarget.style.background = "transparent")}
              >
                <div style={{ width: 48, height: 56, background: d.bg, borderRadius: 8, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
                  <span style={{ fontSize: 9, fontWeight: 700, color: "#fff", marginTop: 2 }}>{d.ext}</span>
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontWeight: 600, color: "var(--text-primary)", fontSize: 14, marginBottom: 4 }}>{d.title}</div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)" }}>{d.sub}</div>
                </div>
                <Download size={18} color="var(--text-muted)" />
              </div>
            ))}
          </div>
        </div>

        {/* Right sidebar */}
        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          {/* Need Help */}
          <div
            onClick={() => alert("Opening Dealer Support...")}
            style={{ background: "linear-gradient(135deg, #22c55e, #16a34a)", borderRadius: 16, padding: 24, cursor: "pointer", position: "relative", overflow: "hidden", transition: "transform 0.2s" }}
            onMouseOver={e => (e.currentTarget.style.transform = "scale(1.02)")}
            onMouseOut={e => (e.currentTarget.style.transform = "scale(1)")}
          >
            <div style={{ position: "absolute", right: -20, top: -20, width: 80, height: 80, background: "rgba(255,255,255,0.1)", borderRadius: "50%" }} />
            <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
              <div style={{ width: 48, height: 48, background: "rgba(255,255,255,0.2)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Headphones size={24} color="#fff" />
              </div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 600, color: "#fff" }}>Need Help?</div>
                <div style={{ fontSize: 13, color: "rgba(255,255,255,0.9)" }}>Chat with support</div>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 8, height: 8, background: "#fff", borderRadius: "50%", animation: "pulse 2s infinite" }} />
              <span style={{ fontSize: 13, color: "#fff", fontWeight: 500 }}>Support Online Now</span>
            </div>
          </div>

          {/* Quick Contact */}
          <div style={{ background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 16, padding: 20 }}>
            <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)", marginBottom: 16 }}>Quick Contact</div>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 36, height: 36, background: "var(--bg-elevated)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Phone size={16} color="var(--text-secondary)" />
                </div>
                <div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Phone</div>
                  <div style={{ fontSize: 14, fontWeight: 500, color: "var(--text-primary)" }}>1-800-CARTHAWK</div>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{ width: 36, height: 36, background: "var(--bg-elevated)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Mail size={16} color="var(--text-secondary)" />
                </div>
                <div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Email</div>
                  <div style={{ fontSize: 14, fontWeight: 500, color: "var(--text-primary)" }}>dealers@carthawk.com</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
