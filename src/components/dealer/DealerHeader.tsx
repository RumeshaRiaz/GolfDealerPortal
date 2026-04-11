"use client";
import { useState, useEffect, useRef } from "react";
import {
  Search, Bell, Palette, Moon, Sun, Settings, HelpCircle,
  GraduationCap, Headphones, Phone, UserPlus, Wrench,
  AlertTriangle, CreditCard, Radar, Calendar, Download, Plus, Menu
} from "lucide-react";
import { useTheme } from "@/context/ThemeContext";
import { useDealer } from "@/context/DealerContext";

const NOTIFICATIONS = [
  { id: 1, icon: <UserPlus size={16} />, iconClass: "green", text: <><strong>New customer signup</strong> - Sarah Johnson activated her account</>, time: "2 minutes ago", unread: true },
  { id: 2, icon: <Wrench size={16} />, iconClass: "amber", text: <><strong>Service request</strong> from Mike Thompson - Battery issue</>, time: "15 minutes ago", unread: true },
  { id: 3, icon: <AlertTriangle size={16} />, iconClass: "red", text: <><strong>Cart offline 3+ days</strong> - Amanda White&apos;s Club Car hasn&apos;t connected</>, time: "1 hour ago", unread: true },
  { id: 4, icon: <CreditCard size={16} />, iconClass: "blue", text: <><strong>Payment received</strong> - $25.00 from Tom Kennedy</>, time: "3 hours ago", unread: false },
  { id: 5, icon: <Radar size={16} />, iconClass: "purple", text: <><strong>Recovery mode deactivated</strong> - Cart located successfully</>, time: "Yesterday", unread: false },
  { id: 6, icon: <Calendar size={16} />, iconClass: "blue", text: <><strong>3 subscriptions renewing</strong> in the next 7 days</>, time: "Yesterday", unread: false },
];

const COLOR_SWATCHES = [
  { key: "blue" as const, label: "Blue", className: "swatch-blue" },
  { key: "teal" as const, label: "Teal", className: "swatch-teal" },
  { key: "coral" as const, label: "Coral", className: "swatch-coral" },
  { key: "purple" as const, label: "Purple", className: "swatch-purple" },
  { key: "gold" as const, label: "Gold", className: "swatch-gold" },
  { key: "emerald" as const, label: "Lime", className: "swatch-emerald" },
];

export default function DealerHeader({ onAddCart }: { onAddCart?: () => void }) {
  const { mode, accent, setMode, setAccent, toggleMode } = useTheme();
  const { setSection, setSidebarOpen } = useDealer();
  const [showNotifs, setShowNotifs] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const [showThemePicker, setShowThemePicker] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [notifs, setNotifs] = useState(NOTIFICATIONS);
  const notifRef = useRef<HTMLDivElement>(null);
  const helpRef = useRef<HTMLDivElement>(null);
  const themeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setShowNotifs(false);
      if (helpRef.current && !helpRef.current.contains(e.target as Node)) setShowHelp(false);
      if (themeRef.current && !themeRef.current.contains(e.target as Node)) setShowThemePicker(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const unreadCount = notifs.filter(n => n.unread).length;
  const markAllRead = () => setNotifs(notifs.map(n => ({ ...n, unread: false })));

  return (
    <header className={`dealer-portal-header${scrolled ? " scrolled" : ""}`} style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <button
          className="icon-btn"
          style={{ display: "none" }}
          id="sidebar-menu-btn"
          onClick={() => setSidebarOpen(true)}
        >
          <Menu size={18} />
        </button>
        <div>
          <h1 style={{ fontSize: 20, fontWeight: 700, color: "var(--text-primary)", margin: 0 }}>Welcome back, Dave!</h1>
          <p style={{ fontSize: 13, color: "var(--text-muted)", margin: "4px 0 0 0" }}>Sunshine Golf Carts</p>
        </div>
      </div>

      <div className="header-actions">
        {/* Search */}
        <div className="search-container">
          <Search size={15} />
          <input type="text" placeholder="Search carts, customers..." />
        </div>

        {/* Help */}
        <div style={{ position: "relative" }} ref={helpRef}>
          <button className="icon-btn" onClick={() => setShowHelp(v => !v)} title="Help & Resources">
            <HelpCircle size={17} />
          </button>
          {showHelp && (
            <div style={{ position: "absolute", top: "100%", right: 0, marginTop: 8, width: 280, background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 12, boxShadow: "0 10px 40px rgba(0,0,0,0.15)", zIndex: 1000, overflow: "hidden" }}>
              <div style={{ padding: 16, borderBottom: "1px solid var(--border)", background: "linear-gradient(135deg, #3b82f6, #1d4ed8)" }}>
                <div style={{ fontSize: 15, fontWeight: 600, color: "#fff" }}>Help & Resources</div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,0.8)" }}>Training, support & documentation</div>
              </div>
              <div style={{ padding: 8 }}>
                <div
                  onClick={() => { setSection("training"); setShowHelp(false); }}
                  style={{ display: "flex", alignItems: "center", gap: 12, padding: 12, borderRadius: 8, cursor: "pointer", transition: "background 0.15s" }}
                  onMouseOver={(e) => e.currentTarget.style.background = "var(--bg-elevated)"}
                  onMouseOut={(e) => e.currentTarget.style.background = "transparent"}
                >
                  <div style={{ width: 40, height: 40, background: "linear-gradient(135deg, #dbeafe, #bfdbfe)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <GraduationCap size={20} color="#1d4ed8" />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 14, color: "var(--text-primary)" }}>Training & Resources</div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Videos, guides & documents</div>
                  </div>
                </div>
                <div
                  onClick={() => { setSection("support"); setShowHelp(false); }}
                  style={{ display: "flex", alignItems: "center", gap: 12, padding: 12, borderRadius: 8, cursor: "pointer", transition: "background 0.15s" }}
                  onMouseOver={(e) => e.currentTarget.style.background = "var(--bg-elevated)"}
                  onMouseOut={(e) => e.currentTarget.style.background = "transparent"}
                >
                  <div style={{ width: 40, height: 40, background: "linear-gradient(135deg, #dcfce7, #bbf7d0)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Headphones size={20} color="#16a34a" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 14, color: "var(--text-primary)" }}>Dealer Support</div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Live chat & contact options</div>
                  </div>
                  <span style={{ background: "linear-gradient(135deg, #22c55e, #16a34a)", color: "#fff", fontSize: 10, fontWeight: 600, padding: "3px 8px", borderRadius: 10 }}>Online</span>
                </div>
              </div>
              <div style={{ padding: "12px 16px", borderTop: "1px solid var(--border)", background: "var(--bg-elevated)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8, fontSize: 12, color: "var(--text-muted)" }}>
                  <Phone size={14} />
                  <span>1-800-CARTHAWK</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Notifications */}
        <div style={{ position: "relative" }} ref={notifRef}>
          <button className="icon-btn" onClick={() => setShowNotifs(v => !v)}>
            <Bell size={17} />
            {unreadCount > 0 && <span className="notification-dot" />}
          </button>
          {showNotifs && (
            <div className="dealer-portal-notif-dropdown">
              <div className="notif-dropdown-header">
                <span className="notif-dropdown-title">Notifications</span>
                <button className="notif-mark-read" onClick={markAllRead}>Mark all read</button>
              </div>
              <div className="notif-dropdown-list">
                {notifs.map(n => (
                  <div key={n.id} className={`notif-item${n.unread ? " unread" : ""}`}>
                    <div className={`notif-icon ${n.iconClass}`}>{n.icon}</div>
                    <div className="notif-content">
                      <div className="notif-text">{n.text}</div>
                      <div className="notif-time">{n.time}</div>
                    </div>
                    {n.unread && <div className="notif-unread-dot" />}
                  </div>
                ))}
              </div>
              <div className="notif-dropdown-footer">
                <button className="notif-view-all" onClick={() => { alert("Opening all notifications... This would navigate to the full notification center with complete history."); setShowNotifs(false); }}>View All Notifications</button>
                <button className="notif-settings-link" onClick={() => { setSection("settings"); setShowNotifs(false); }}>
                  <Settings size={14} />
                  Settings
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Settings */}
        <button className="icon-btn" onClick={() => setSection("settings")} title="Settings">
          <Settings size={17} />
        </button>

        {/* Mode Toggle */}
        <button className="mode-toggle-btn" onClick={toggleMode} title="Toggle light/dark mode">
          {mode === "dark" ? <Sun size={17} /> : <Moon size={17} />}
        </button>

        {/* Theme Picker */}
        <div className="theme-picker" ref={themeRef}>
          <button className="theme-picker-btn" onClick={() => setShowThemePicker(v => !v)} title="Choose theme color">
            <Palette size={17} />
          </button>
          {showThemePicker && (
            <div className={`theme-picker-dropdown active`}>
              <div className="theme-picker-section">
                <span className="theme-picker-label">Mode</span>
                <div className="theme-mode-btns">
                  <button className={`theme-mode-opt${mode === "light" ? " active" : ""}`} onClick={() => setMode("light")}>
                    <Sun size={14} /> Light
                  </button>
                  <button className={`theme-mode-opt${mode === "dark" ? " active" : ""}`} onClick={() => setMode("dark")}>
                    <Moon size={14} /> Dark
                  </button>
                </div>
              </div>
              <div className="theme-picker-section">
                <span className="theme-picker-label">Accent Color</span>
                <div className="color-swatches">
                  {COLOR_SWATCHES.map(s => (
                    <div
                      key={s.key}
                      className={`color-swatch ${s.className}${accent === s.key ? " active" : ""}`}
                      onClick={() => setAccent(s.key)}
                      title={s.label}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Export */}
        <button className="btn btn-secondary">
          <Download size={14} /> Export
        </button>

        {/* Add Cart */}
        <button className="btn btn-primary" onClick={onAddCart}>
          <Plus size={14} /> Add Cart
        </button>
      </div>
    </header>
  );
}
