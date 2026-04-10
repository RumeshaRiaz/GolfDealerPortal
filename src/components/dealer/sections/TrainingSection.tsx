"use client";
import { Play, FileText, Download, BookOpen, Video, ExternalLink } from "lucide-react";

const VIDEOS = [
  { title: "Getting Started with CartHawk Dealer Portal", duration: "8:42", category: "Onboarding",  thumbnail: "🎯" },
  { title: "Setting Up Geofences for Your Fleet",         duration: "5:18", category: "Fleet",       thumbnail: "📍" },
  { title: "Managing Service Requests Efficiently",       duration: "6:55", category: "Service",     thumbnail: "🔧" },
  { title: "Understanding Your Earnings Dashboard",       duration: "4:30", category: "Earnings",    thumbnail: "💰" },
  { title: "Creating Effective Customer Promotions",      duration: "7:12", category: "Marketing",   thumbnail: "📣" },
  { title: "AI Revenue Pilot Walkthrough",                duration: "9:04", category: "AI Features", thumbnail: "✨" },
];

const DOCS = [
  { title: "Dealer Onboarding Guide",       type: "PDF",  size: "2.4 MB", icon: <FileText size={16} /> },
  { title: "CartHawk API Documentation",    type: "Web",  size: "Online", icon: <BookOpen size={16} /> },
  { title: "Installation Manual v3.2",      type: "PDF",  size: "5.1 MB", icon: <FileText size={16} /> },
  { title: "Troubleshooting Common Issues", type: "PDF",  size: "1.8 MB", icon: <FileText size={16} /> },
  { title: "Dealer Commission Guide",       type: "PDF",  size: "920 KB", icon: <FileText size={16} /> },
];

export default function TrainingSection() {
  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: "var(--text-primary)", marginBottom: 4 }}>Training & Resources</h2>
        <p style={{ color: "var(--text-muted)", fontSize: 14 }}>Videos, guides and documentation to help you get the most from CartHawk.</p>
      </div>

      {/* Quick Stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 14, marginBottom: 24 }}>
        <div className="metric-card" style={{ borderTop: "3px solid var(--info)" }}>
          <Video size={20} color="var(--info)" style={{ marginBottom: 8 }} />
          <div style={{ fontSize: 24, fontWeight: 800, color: "var(--info)" }}>6</div>
          <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Training Videos</div>
        </div>
        <div className="metric-card" style={{ borderTop: "3px solid var(--purple)" }}>
          <FileText size={20} color="var(--purple)" style={{ marginBottom: 8 }} />
          <div style={{ fontSize: 24, fontWeight: 800, color: "var(--purple)" }}>5</div>
          <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Documents</div>
        </div>
        <div className="metric-card" style={{ borderTop: "3px solid var(--accent)" }}>
          <BookOpen size={20} color="var(--accent)" style={{ marginBottom: 8 }} />
          <div style={{ fontSize: 24, fontWeight: 800, color: "var(--accent)" }}>24/7</div>
          <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Knowledge Base</div>
        </div>
      </div>

      {/* Videos */}
      <div className="section-card" style={{ marginBottom: 20 }}>
        <div className="section-card-header"><span className="section-card-title">Training Videos</span></div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16, padding: 20 }}>
          {VIDEOS.map((v, i) => (
            <div key={i} style={{ background: "var(--bg-elevated)", borderRadius: "var(--radius-md)", overflow: "hidden", border: "1px solid var(--border)", cursor: "pointer", transition: "all 0.2s" }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; (e.currentTarget as HTMLElement).style.boxShadow = "var(--shadow-md)"; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = ""; (e.currentTarget as HTMLElement).style.boxShadow = ""; }}>
              <div style={{ height: 120, background: "linear-gradient(135deg, var(--bg-card), var(--bg-elevated))", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 48, position: "relative" }}>
                {v.thumbnail}
                <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.3)", display: "flex", alignItems: "center", justifyContent: "center", opacity: 0, transition: "opacity 0.2s" }}
                  onMouseEnter={e => (e.currentTarget.style.opacity = "1")}
                  onMouseLeave={e => (e.currentTarget.style.opacity = "0")}>
                  <div style={{ width: 44, height: 44, background: "rgba(255,255,255,0.9)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Play size={18} color="#000" style={{ marginLeft: 2 }} />
                  </div>
                </div>
              </div>
              <div style={{ padding: 14 }}>
                <div style={{ fontSize: 11, color: "var(--accent)", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.5px", marginBottom: 4 }}>{v.category}</div>
                <div style={{ fontSize: 13, fontWeight: 600, color: "var(--text-primary)", marginBottom: 6 }}>{v.title}</div>
                <div style={{ fontSize: 11, color: "var(--text-muted)", display: "flex", alignItems: "center", gap: 4 }}>
                  <Play size={10} /> {v.duration}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Documents */}
      <div className="section-card">
        <div className="section-card-header"><span className="section-card-title">Documents & Guides</span></div>
        <div>
          {DOCS.map((d, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: "14px 20px", borderBottom: i < DOCS.length - 1 ? "1px solid var(--border)" : "none", cursor: "pointer", transition: "background 0.15s" }}
              onMouseEnter={e => (e.currentTarget.style.background = "var(--bg-card-hover)")}
              onMouseLeave={e => (e.currentTarget.style.background = "transparent")}>
              <div style={{ width: 38, height: 38, borderRadius: 10, background: "var(--info-bg)", color: "var(--info)", display: "flex", alignItems: "center", justifyContent: "center" }}>
                {d.icon}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 14, color: "var(--text-primary)" }}>{d.title}</div>
                <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 2 }}>{d.type} · {d.size}</div>
              </div>
              {d.type === "PDF"
                ? <button className="btn btn-secondary btn-sm" style={{ display: "flex", alignItems: "center", gap: 5 }}><Download size={12} /> Download</button>
                : <button className="btn btn-secondary btn-sm" style={{ display: "flex", alignItems: "center", gap: 5 }}><ExternalLink size={12} /> Open</button>
              }
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
