"use client";
import { useState } from "react";
import { useDealer, DealerSection } from "@/context/DealerContext";
import {
  Activity, Download, AlertCircle, Lock, Moon, MapPinOff, ChevronRight,
  AlertTriangle, Bell, BarChart3, Search, Hash, RefreshCw, ChevronLeft,
  Radar, Sliders, PackagePlus, Pencil, Eye, Clock, Cpu
} from "lucide-react";

/* ── Severity overview cards ── */
const SEVERITY_CARDS = [
  {
    label: "Critical", count: 8, color: "#dc2626", sub: "Immobilize • Recovery • Siren",
    svg: (
      <svg viewBox="0 0 80 80" style={{ width: "100%", height: "100%" }}>
        <circle cx="40" cy="40" r="38" fill="none" stroke="rgba(220,38,38,0.1)" strokeWidth="4"/>
        <circle cx="40" cy="40" r="32" fill="rgba(220,38,38,0.08)" stroke="#dc2626" strokeWidth="2.5" strokeDasharray="8 4"/>
        <path d="M40 18 L54 24 L54 38 C54 48 48 56 40 60 C32 56 26 48 26 38 L26 24 Z" fill="none" stroke="#dc2626" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M34 34 L46 46 M46 34 L34 46" stroke="#dc2626" strokeWidth="2.5" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    label: "High", count: 24, color: "#f59e0b", sub: "Alerts • Geofence • Parameters",
    svg: (
      <svg viewBox="0 0 80 80" style={{ width: "100%", height: "100%" }}>
        <circle cx="40" cy="40" r="38" fill="none" stroke="rgba(245,158,11,0.1)" strokeWidth="4"/>
        <circle cx="40" cy="40" r="32" fill="rgba(245,158,11,0.08)" stroke="#f59e0b" strokeWidth="2.5" strokeDasharray="8 4"/>
        <path d="M40 20 C32 20 26 26 26 34 L26 44 L22 50 L58 50 L54 44 L54 34 C54 26 48 20 40 20 Z" fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M34 50 L34 52 C34 55 37 58 40 58 C43 58 46 55 46 52 L46 50" fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M18 34 C16 30 16 26 18 22" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" opacity="0.5"/>
        <path d="M62 34 C64 30 64 26 62 22" fill="none" stroke="#f59e0b" strokeWidth="2" strokeLinecap="round" opacity="0.5"/>
      </svg>
    ),
  },
  {
    label: "Medium", count: 76, color: "#3b82f6", sub: "Installs • Config • Edits",
    svg: (
      <svg viewBox="0 0 80 80" style={{ width: "100%", height: "100%" }}>
        <circle cx="40" cy="40" r="38" fill="none" stroke="rgba(59,130,246,0.1)" strokeWidth="4"/>
        <circle cx="40" cy="40" r="32" fill="rgba(59,130,246,0.08)" stroke="#3b82f6" strokeWidth="2.5" strokeDasharray="8 4"/>
        <circle cx="40" cy="40" r="10" fill="none" stroke="#3b82f6" strokeWidth="2.5"/>
        <path d="M40 22 L40 28 M40 52 L40 58 M22 40 L28 40 M52 40 L58 40 M27 27 L31 31 M49 49 L53 53 M53 27 L49 31 M31 49 L27 53" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round"/>
        <path d="M36 40 L44 40 M40 36 L40 44" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    ),
  },
  {
    label: "Low", count: 48, color: "#64748b", sub: "Views • Updates • Info",
    svg: (
      <svg viewBox="0 0 80 80" style={{ width: "100%", height: "100%" }}>
        <circle cx="40" cy="40" r="38" fill="none" stroke="rgba(100,116,139,0.1)" strokeWidth="4"/>
        <circle cx="40" cy="40" r="32" fill="rgba(100,116,139,0.06)" stroke="#64748b" strokeWidth="2.5" strokeDasharray="8 4"/>
        <ellipse cx="40" cy="40" rx="18" ry="12" fill="none" stroke="#64748b" strokeWidth="2.5"/>
        <circle cx="40" cy="40" r="6" fill="none" stroke="#64748b" strokeWidth="2.5"/>
        <circle cx="40" cy="40" r="2" fill="#64748b"/>
        <circle cx="20" cy="34" r="2" fill="#64748b" opacity="0.4"/>
        <circle cx="60" cy="46" r="2" fill="#64748b" opacity="0.4"/>
      </svg>
    ),
  },
];

/* ── Needs Attention items ── */
const ATTENTION_ITEMS = [
  {
    icon: <Lock size={24} color="#fff" />,
    bg: "linear-gradient(135deg, #dc2626, #b91c1c)",
    shadow: "0 4px 12px rgba(220,38,38,0.3)",
    borderBg: "linear-gradient(135deg, rgba(220,38,38,0.08), rgba(220,38,38,0.02))",
    borderColor: "rgba(220,38,38,0.15)",
    title: "Cart Immobilized",
    titleColor: "#dc2626",
    badge: "CRITICAL",
    badgeBg: "#dc2626",
    badgeColor: "#fff",
    desc: "Cart #47 immobilized at Hole 12 after geofence breach",
    time: "9:15 AM",
    status: "✓ Resolved 11:32",
    statusColor: "#16a34a",
  },
  {
    icon: <Moon size={24} color="#fff" />,
    bg: "linear-gradient(135deg, #f59e0b, #d97706)",
    shadow: "0 4px 12px rgba(245,158,11,0.3)",
    borderBg: "linear-gradient(135deg, rgba(245,158,11,0.08), rgba(245,158,11,0.02))",
    borderColor: "rgba(245,158,11,0.15)",
    title: "After Hours Movement",
    titleColor: "#d97706",
    badge: "3 CARTS",
    badgeBg: "rgba(245,158,11,0.15)",
    badgeColor: "#d97706",
    desc: "Carts #12, #23, #47 moved between 2-3 AM",
    time: "2:47 AM",
    status: "⚠ Needs review",
    statusColor: "#f59e0b",
  },
  {
    icon: <MapPinOff size={24} color="#fff" />,
    bg: "linear-gradient(135deg, #db2777, #be185d)",
    shadow: "0 4px 12px rgba(219,39,119,0.3)",
    borderBg: "linear-gradient(135deg, rgba(219,39,119,0.08), rgba(219,39,119,0.02))",
    borderColor: "rgba(219,39,119,0.15)",
    title: "Geofence Breaches",
    titleColor: "#db2777",
    badge: "7 CARTS",
    badgeBg: "rgba(219,39,119,0.15)",
    badgeColor: "#db2777",
    desc: "Multiple carts entered restricted maintenance area",
    time: "1:45 PM",
    status: "✓ All returned",
    statusColor: "#16a34a",
  },
];

/* ── Team members ── */
const TEAM = [
  { initials: "DM", name: "Dave Mitchell", role: "Owner • Last active 5m ago", count: 12, color: "#3b82f6", grad: "linear-gradient(135deg, #3b82f6, #1d4ed8)" },
  { initials: "JS", name: "Jake Stevens", role: "Lead Tech • Last active 12m ago", count: 8, color: "#10b981", grad: "linear-gradient(135deg, #10b981, #059669)" },
  { initials: "MT", name: "Mike Thompson", role: "Technician • Last active 1h ago", count: 5, color: "#f59e0b", grad: "linear-gradient(135deg, #f59e0b, #d97706)" },
];

/* ── Quick actions ── */
const QUICK_ACTIONS = [
  { icon: <AlertTriangle size={22} color="#fff" />, grad: "linear-gradient(135deg, #dc2626, #b91c1c)", bg: "linear-gradient(135deg, rgba(220,38,38,0.1), rgba(220,38,38,0.05))", border: "rgba(220,38,38,0.2)", title: "View Critical", titleColor: "#dc2626", sub: "8 need attention" },
  { icon: <Bell size={22} color="#fff" />, grad: "linear-gradient(135deg, #f59e0b, #d97706)", bg: "linear-gradient(135deg, rgba(245,158,11,0.1), rgba(245,158,11,0.05))", border: "rgba(245,158,11,0.2)", title: "View Alerts", titleColor: "#d97706", sub: "3 unacknowledged" },
  { icon: <Download size={22} color="#fff" />, grad: "linear-gradient(135deg, #3b82f6, #1d4ed8)", bg: "var(--bg-card)", border: "var(--border)", title: "Export Report", titleColor: "var(--text-primary)", sub: "Download CSV/PDF" },
  { icon: <BarChart3 size={22} color="#fff" />, grad: "linear-gradient(135deg, #8b5cf6, #6d28d9)", bg: "var(--bg-card)", border: "var(--border)", title: "Team Analytics", titleColor: "var(--text-primary)", sub: "Full performance data", nav: "team-analytics" as DealerSection },
];

/* ── Activity timeline rows ── */
interface ActivityRow {
  severity: string;
  time: string;
  ago: string;
  icon: React.ReactNode;
  iconBg: string;
  iconShadow: string;
  title: string;
  titleBadge?: string;
  titleBadgeBg?: string;
  titleBadgeColor?: string;
  desc: string | React.ReactNode;
  cartName: string;
  cartSerial: string;
  userInitials: string;
  userGrad: string;
  userName: string;
  userBadge: string;
  userBadgeBg: string;
  userBadgeColor: string;
  isSystem?: boolean;
  typeBadge: string;
  typeBg: string;
  typeColor: string;
}

const ACTIVITY_ROWS: ActivityRow[] = [
  {
    severity: "critical",
    time: "Today, 2:47 AM", ago: "6 hours ago",
    icon: <Radar size={24} color="#7c3aed" />,
    iconBg: "linear-gradient(135deg, rgba(124,58,237,0.2), rgba(124,58,237,0.1))",
    iconShadow: "0 4px 12px rgba(124,58,237,0.2)",
    title: "Recovery Mode Enabled",
    titleBadge: "CRITICAL", titleBadgeBg: "linear-gradient(135deg, #dc2626, #b91c1c)", titleBadgeColor: "#fff",
    desc: "30-second GPS tracking activated for theft recovery",
    cartName: "Rental Cart #1", cartSerial: "CC24-78432",
    userInitials: "DM", userGrad: "linear-gradient(135deg, #3b82f6, #1d4ed8)", userName: "Dave M.",
    userBadge: "Owner", userBadgeBg: "linear-gradient(135deg, rgba(220,38,38,0.15), rgba(220,38,38,0.1))", userBadgeColor: "#dc2626",
    typeBadge: "SECURITY", typeBg: "linear-gradient(135deg, rgba(124,58,237,0.2), rgba(124,58,237,0.1))", typeColor: "#7c3aed",
  },
  {
    severity: "critical",
    time: "Today, 9:15 AM", ago: "3 hours ago",
    icon: <Lock size={24} color="#dc2626" />,
    iconBg: "linear-gradient(135deg, rgba(239,68,68,0.2), rgba(239,68,68,0.1))",
    iconShadow: "0 4px 12px rgba(239,68,68,0.2)",
    title: "Cart Immobilized",
    titleBadge: "CRITICAL", titleBadgeBg: "linear-gradient(135deg, #dc2626, #b91c1c)", titleBadgeColor: "#fff",
    desc: "Remotely disabled motor controller via portal",
    cartName: "Demo - Onward", cartSerial: "CC24-91205",
    userInitials: "DM", userGrad: "linear-gradient(135deg, #3b82f6, #1d4ed8)", userName: "Dave M.",
    userBadge: "Owner", userBadgeBg: "linear-gradient(135deg, rgba(220,38,38,0.15), rgba(220,38,38,0.1))", userBadgeColor: "#dc2626",
    typeBadge: "SECURITY", typeBg: "linear-gradient(135deg, rgba(239,68,68,0.2), rgba(239,68,68,0.1))", typeColor: "#dc2626",
  },
  {
    severity: "high",
    time: "Today, 2:47 AM", ago: "6 hours ago",
    icon: <Moon size={20} color="#d97706" />,
    iconBg: "linear-gradient(135deg, rgba(245,158,11,0.2), rgba(245,158,11,0.1))",
    iconShadow: "0 4px 12px rgba(245,158,11,0.2)",
    title: "After Hours Movement",
    titleBadge: "HIGH", titleBadgeBg: "linear-gradient(135deg, #f59e0b, #d97706)", titleBadgeColor: "#fff",
    desc: "Cart moved outside business hours (6PM - 7AM)",
    cartName: "Rental Cart #3", cartSerial: "CC24-55891",
    userInitials: "", userName: "System", isSystem: true,
    userGrad: "linear-gradient(135deg, #f59e0b, #d97706)",
    userBadge: "Auto", userBadgeBg: "linear-gradient(135deg, rgba(100,116,139,0.15), rgba(100,116,139,0.1))", userBadgeColor: "#64748b",
    typeBadge: "ALERT", typeBg: "linear-gradient(135deg, rgba(245,158,11,0.2), rgba(245,158,11,0.1))", typeColor: "#d97706",
  },
  {
    severity: "high",
    time: "Today, 10:30 AM", ago: "2 hours ago",
    icon: <Sliders size={20} color="#d97706" />,
    iconBg: "linear-gradient(135deg, rgba(245,158,11,0.2), rgba(245,158,11,0.1))",
    iconShadow: "0 4px 12px rgba(245,158,11,0.2)",
    title: "Speed Limit Changed",
    titleBadge: "HIGH", titleBadgeBg: "linear-gradient(135deg, #f59e0b, #d97706)", titleBadgeColor: "#fff",
    desc: <span>Max speed changed from <span style={{ textDecoration: "line-through" }}>19 mph</span> → <strong>15 mph</strong></span>,
    cartName: "Fleet Default", cartSerial: "All Carts",
    userInitials: "DM", userGrad: "linear-gradient(135deg, #3b82f6, #1d4ed8)", userName: "Dave M.",
    userBadge: "Owner", userBadgeBg: "linear-gradient(135deg, rgba(220,38,38,0.15), rgba(220,38,38,0.1))", userBadgeColor: "#dc2626",
    typeBadge: "CONFIG", typeBg: "linear-gradient(135deg, rgba(245,158,11,0.2), rgba(245,158,11,0.1))", typeColor: "#d97706",
  },
  {
    severity: "medium",
    time: "Today, 11:45 AM", ago: "1 hour ago",
    icon: <PackagePlus size={20} color="#16a34a" />,
    iconBg: "linear-gradient(135deg, rgba(34,197,94,0.2), rgba(34,197,94,0.1))",
    iconShadow: "0 4px 12px rgba(34,197,94,0.2)",
    title: "New Device Installed",
    desc: <span>Customer: <strong>John Davidson</strong> • Transferred ownership</span>,
    cartName: "Club Car Tempo 2024", cartSerial: "CC24-78501",
    userInitials: "JS", userGrad: "linear-gradient(135deg, #10b981, #059669)", userName: "Jake S.",
    userBadge: "Lead", userBadgeBg: "linear-gradient(135deg, rgba(59,130,246,0.15), rgba(59,130,246,0.1))", userBadgeColor: "#2563eb",
    typeBadge: "INSTALL", typeBg: "linear-gradient(135deg, rgba(34,197,94,0.2), rgba(34,197,94,0.1))", typeColor: "#16a34a",
  },
  {
    severity: "medium",
    time: "Today, 1:15 PM", ago: "45 min ago",
    icon: <Pencil size={20} color="#2563eb" />,
    iconBg: "linear-gradient(135deg, rgba(59,130,246,0.2), rgba(59,130,246,0.1))",
    iconShadow: "0 4px 12px rgba(59,130,246,0.2)",
    title: "Cart Renamed",
    desc: <span><span style={{ textDecoration: "line-through" }}>Cart #47</span> → <strong>VIP Shuttle - Gold</strong></span>,
    cartName: "VIP Shuttle - Gold", cartSerial: "EZ24-00147",
    userInitials: "MT", userGrad: "linear-gradient(135deg, #f59e0b, #d97706)", userName: "Mike T.",
    userBadge: "Tech", userBadgeBg: "linear-gradient(135deg, rgba(34,197,94,0.15), rgba(34,197,94,0.1))", userBadgeColor: "#16a34a",
    typeBadge: "EDIT", typeBg: "linear-gradient(135deg, rgba(59,130,246,0.2), rgba(59,130,246,0.1))", typeColor: "#2563eb",
  },
  {
    severity: "low",
    time: "Today, 1:20 PM", ago: "40 min ago",
    icon: <Hash size={20} color="#64748b" />,
    iconBg: "linear-gradient(135deg, rgba(100,116,139,0.15), rgba(100,116,139,0.1))",
    iconShadow: "0 4px 12px rgba(100,116,139,0.15)",
    title: "Serial Number Added",
    desc: <span>VIN: <strong style={{ fontFamily: "monospace" }}>1G1YY22G965109876</strong></span>,
    cartName: "VIP Shuttle - Gold", cartSerial: "EZ24-00147",
    userInitials: "MT", userGrad: "linear-gradient(135deg, #f59e0b, #d97706)", userName: "Mike T.",
    userBadge: "Tech", userBadgeBg: "linear-gradient(135deg, rgba(34,197,94,0.15), rgba(34,197,94,0.1))", userBadgeColor: "#16a34a",
    typeBadge: "EDIT", typeBg: "linear-gradient(135deg, rgba(100,116,139,0.15), rgba(100,116,139,0.1))", typeColor: "#64748b",
  },
  {
    severity: "high",
    time: "Today, 1:45 PM", ago: "30 min ago",
    icon: <MapPinOff size={20} color="#db2777" />,
    iconBg: "linear-gradient(135deg, rgba(219,39,119,0.2), rgba(219,39,119,0.1))",
    iconShadow: "0 4px 12px rgba(219,39,119,0.2)",
    title: "Left Safe Zone",
    titleBadge: "HIGH", titleBadgeBg: "linear-gradient(135deg, #f59e0b, #d97706)", titleBadgeColor: "#fff",
    desc: <span>Exited <strong>&quot;Dealership Lot&quot;</strong> geofence boundary</span>,
    cartName: "Rental Cart #2", cartSerial: "EZ24-55891",
    userInitials: "", userName: "System", isSystem: true,
    userGrad: "linear-gradient(135deg, #f59e0b, #d97706)",
    userBadge: "Auto", userBadgeBg: "linear-gradient(135deg, rgba(100,116,139,0.15), rgba(100,116,139,0.1))", userBadgeColor: "#64748b",
    typeBadge: "GEOFENCE", typeBg: "linear-gradient(135deg, rgba(219,39,119,0.2), rgba(219,39,119,0.1))", typeColor: "#db2777",
  },
  {
    severity: "medium",
    time: "Yesterday, 5:30 PM", ago: "19 hours ago",
    icon: <Clock size={20} color="#7c3aed" />,
    iconBg: "linear-gradient(135deg, rgba(124,58,237,0.2), rgba(124,58,237,0.1))",
    iconShadow: "0 4px 12px rgba(124,58,237,0.2)",
    title: "After Hours Window Changed",
    desc: <span><span style={{ textDecoration: "line-through" }}>5:00 PM - 8:00 AM</span> → <strong>6:00 PM - 7:00 AM</strong></span>,
    cartName: "Fleet Settings", cartSerial: "Global",
    userInitials: "DM", userGrad: "linear-gradient(135deg, #3b82f6, #1d4ed8)", userName: "Dave M.",
    userBadge: "Owner", userBadgeBg: "linear-gradient(135deg, rgba(220,38,38,0.15), rgba(220,38,38,0.1))", userBadgeColor: "#dc2626",
    typeBadge: "CONFIG", typeBg: "linear-gradient(135deg, rgba(124,58,237,0.2), rgba(124,58,237,0.1))", typeColor: "#7c3aed",
  },
  {
    severity: "low",
    time: "Yesterday, 4:00 PM", ago: "20 hours ago",
    icon: <Eye size={20} color="#64748b" />,
    iconBg: "linear-gradient(135deg, rgba(100,116,139,0.15), rgba(100,116,139,0.1))",
    iconShadow: "0 4px 12px rgba(100,116,139,0.1)",
    title: "Cart Details Viewed",
    desc: "Accessed full cart details and history",
    cartName: "Demo - Onward", cartSerial: "CC24-91205",
    userInitials: "SL", userGrad: "linear-gradient(135deg, #8b5cf6, #6d28d9)", userName: "Sam L.",
    userBadge: "View", userBadgeBg: "linear-gradient(135deg, rgba(100,116,139,0.15), rgba(100,116,139,0.1))", userBadgeColor: "#64748b",
    typeBadge: "VIEW", typeBg: "linear-gradient(135deg, rgba(100,116,139,0.15), rgba(100,116,139,0.1))", typeColor: "#64748b",
  },
];

const SEVERITY_BORDERS: Record<string, string> = {
  critical: "3px solid #dc2626",
  high: "3px solid #f59e0b",
  medium: "3px solid #3b82f6",
  low: "3px solid #94a3b8",
};

export default function ActivityLogSection() {
  const { setSection } = useDealer();
  const [typeFilter, setTypeFilter] = useState("");
  const [dateFilter, setDateFilter] = useState("30days");
  const [userFilter, setUserFilter] = useState("");
  const [searchEvent, setSearchEvent] = useState("");
  const [searchSerial, setSearchSerial] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const TYPE_LABELS: Record<string, string> = { install: "Installs", security: "Security", alert: "Alerts", config: "Config", removal: "Removals" };
  const DATE_LABELS: Record<string, string> = { today: "Today", "7days": "Last 7 days", month: "This month", custom: "Custom range" };
  const USER_LABELS: Record<string, string> = { dave: "Dave Mitchell", jake: "Jake Stevens", mike: "Mike Thompson", sam: "Sam Lee", system: "System" };
  const RESULT_COUNTS: Record<string, number> = { "": 156, install: 47, security: 24, alert: 18, config: 12, removal: 8 };

  const hasFilters = typeFilter !== "" || (dateFilter !== "30days") || userFilter !== "" || searchEvent !== "" || searchSerial !== "";
  const resultCount = RESULT_COUNTS[typeFilter] || 156;

  const clearAllFilters = () => {
    setTypeFilter("");
    setDateFilter("30days");
    setUserFilter("");
    setSearchEvent("");
    setSearchSerial("");
  };

  const chips: { label: string; onRemove: () => void }[] = [];
  if (typeFilter) chips.push({ label: `Type: ${TYPE_LABELS[typeFilter]}`, onRemove: () => setTypeFilter("") });
  if (dateFilter && dateFilter !== "30days") chips.push({ label: `Date: ${DATE_LABELS[dateFilter]}`, onRemove: () => setDateFilter("30days") });
  if (userFilter) chips.push({ label: `User: ${USER_LABELS[userFilter]}`, onRemove: () => setUserFilter("") });
  if (searchEvent) chips.push({ label: `Search: "${searchEvent}"`, onRemove: () => setSearchEvent("") });
  if (searchSerial) chips.push({ label: `Serial: "${searchSerial}"`, onRemove: () => setSearchSerial("") });

  return (
    <div>
      {/* ── CSS for animations ── */}
      <style>{`
        .al-activity-row { transition: all 0.2s; cursor: pointer; animation: al-slideIn 0.3s ease-out forwards; opacity: 0; }
        .al-activity-row:hover { background: var(--bg-elevated); transform: translateX(4px); }
        .al-activity-row .al-activity-icon { transition: transform 0.2s; }
        .al-activity-row:hover .al-activity-icon { transform: scale(1.1); }
        @keyframes al-slideIn { from { opacity: 0; transform: translateX(-10px); } to { opacity: 1; transform: translateX(0); } }
        .al-activity-row:nth-child(1) { animation-delay: 0.05s; }
        .al-activity-row:nth-child(2) { animation-delay: 0.1s; }
        .al-activity-row:nth-child(3) { animation-delay: 0.15s; }
        .al-activity-row:nth-child(4) { animation-delay: 0.2s; }
        .al-activity-row:nth-child(5) { animation-delay: 0.25s; }
        .al-activity-row:nth-child(6) { animation-delay: 0.3s; }
        .al-activity-row:nth-child(7) { animation-delay: 0.35s; }
        .al-activity-row:nth-child(8) { animation-delay: 0.4s; }
        .al-activity-row:nth-child(9) { animation-delay: 0.45s; }
        .al-activity-row:nth-child(10) { animation-delay: 0.5s; }
        .al-severity-card { cursor: pointer; text-align: center; padding: 24px 16px; border-radius: 20px; background: var(--bg-card); border: 2px solid transparent; transition: all 0.3s; position: relative; }
        .al-severity-card:hover { transform: translateY(-4px) scale(1.02); }
        .al-attention-item { transition: all 0.2s; cursor: pointer; }
        .al-attention-item:hover { transform: translateX(4px); }
        .al-team-row { transition: all 0.2s; cursor: pointer; }
        .al-team-row:hover { transform: translateX(4px); }
        .al-qa-btn { transition: all 0.2s; cursor: pointer; }
        .al-qa-btn:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(0,0,0,0.1); }
      `}</style>

      {/* ── Page Header ── */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 22, fontWeight: 800, color: "var(--text-primary)", margin: 0 }}>Activity Log</h1>
          <p style={{ fontSize: 13, color: "var(--text-muted)", margin: "4px 0 0" }}>Complete audit trail of all fleet events and actions</p>
        </div>
        <button className="btn btn-secondary" style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <Download size={15} /> Export
        </button>
      </div>

      {/* ── Activity Overview ── */}
      <div className="section-card" style={{ padding: 0, marginBottom: 20, overflow: "hidden", background: "linear-gradient(135deg, var(--bg-elevated) 0%, var(--bg-card) 100%)" }}>
        {/* Header with big number */}
        <div style={{ padding: "24px 28px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid var(--border)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ width: 56, height: 56, background: "linear-gradient(135deg, var(--accent), #1d4ed8)", borderRadius: 16, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 8px 24px rgba(37,99,235,0.3)" }}>
              <Activity size={28} color="#fff" />
            </div>
            <div>
              <h2 style={{ fontSize: 22, fontWeight: 800, color: "var(--text-primary)", margin: 0 }}>Activity Overview</h2>
              <p style={{ fontSize: 13, color: "var(--text-muted)", margin: "4px 0 0" }}>What&apos;s been happening across your fleet</p>
            </div>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 48, fontWeight: 900, color: "var(--text-primary)", lineHeight: 1 }}>156</div>
            <div style={{ fontSize: 12, color: "var(--text-muted)", fontWeight: 500 }}>total events</div>
          </div>
        </div>

        {/* Severity Cards */}
        <div style={{ padding: 28, display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 20 }}>
          {SEVERITY_CARDS.map(s => (
            <div key={s.label} className="al-severity-card"
              onMouseOver={e => { (e.currentTarget.style.borderColor = s.color); (e.currentTarget.style.boxShadow = `0 12px 32px ${s.color}33`); }}
              onMouseOut={e => { (e.currentTarget.style.borderColor = "transparent"); (e.currentTarget.style.boxShadow = "none"); (e.currentTarget.style.transform = ""); }}
            >
              <div style={{ position: "relative", width: 80, height: 80, margin: "0 auto 16px" }}>
                {s.svg}
                {s.label === "Critical" && (
                  <div style={{ position: "absolute", inset: 0, border: `2px solid ${s.color}`, borderRadius: "50%", animation: "pulse 2s infinite", opacity: 0.3 }} />
                )}
              </div>
              <div style={{ fontSize: 36, fontWeight: 900, color: s.color, lineHeight: 1 }}>{s.count}</div>
              <div style={{ fontSize: 14, fontWeight: 700, color: s.color, marginTop: 4, textTransform: "uppercase", letterSpacing: 1 }}>{s.label}</div>
              <div style={{ fontSize: 11, color: "var(--text-muted)", marginTop: 6 }}>{s.sub}</div>
            </div>
          ))}
        </div>

        {/* Needs Attention */}
        <div style={{ padding: "28px 32px", background: "var(--bg-card)", borderTop: "1px solid var(--border)" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <AlertCircle size={22} color="#dc2626" />
              <h3 style={{ fontSize: 18, fontWeight: 700, color: "var(--text-primary)", margin: 0 }}>Needs Attention</h3>
              <span style={{ fontSize: 14, padding: "4px 10px", background: "rgba(220,38,38,0.1)", color: "#dc2626", borderRadius: 6, fontWeight: 600 }}>3 items</span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 12px", background: "linear-gradient(135deg, rgba(34,197,94,0.1), rgba(34,197,94,0.05))", borderRadius: 8, border: "1px solid rgba(34,197,94,0.2)" }}>
              <span style={{ width: 10, height: 10, background: "#22c55e", borderRadius: "50%", animation: "pulse 2s infinite", display: "inline-block" }} />
              <span style={{ fontSize: 14, fontWeight: 600, color: "#16a34a" }}>Live</span>
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            {ATTENTION_ITEMS.map((item, i) => (
              <div key={i} className="al-attention-item" style={{ display: "flex", alignItems: "center", gap: 14, padding: "16px 20px", background: item.borderBg, borderRadius: 12, border: `1px solid ${item.borderColor}` }}>
                <div style={{ width: 48, height: 48, background: item.bg, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, boxShadow: item.shadow }}>
                  {item.icon}
                </div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontSize: 16, fontWeight: 700, color: item.titleColor }}>{item.title}</span>
                    <span style={{ fontSize: 12, padding: "3px 10px", background: item.badgeBg, color: item.badgeColor, borderRadius: 5, fontWeight: 700 }}>{item.badge}</span>
                  </div>
                  <div style={{ fontSize: 14, color: "var(--text-muted)", marginTop: 4 }}>{item.desc}</div>
                </div>
                <div style={{ textAlign: "right", flexShrink: 0 }}>
                  <div style={{ fontSize: 15, fontWeight: 600, color: "var(--text-primary)" }}>{item.time}</div>
                  <div style={{ fontSize: 13, color: item.statusColor, fontWeight: 500 }}>{item.status}</div>
                </div>
                <ChevronRight size={20} color="var(--text-muted)" />
              </div>
            ))}
          </div>
        </div>

        {/* Team Activity & Quick Actions */}
        <div style={{ padding: "28px 32px", background: "linear-gradient(135deg, var(--bg-elevated), var(--bg-card))", borderTop: "1px solid var(--border)", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 28 }}>
          {/* Team Activity */}
          <div>
            <h4 style={{ fontSize: 15, fontWeight: 700, color: "var(--text-muted)", margin: "0 0 18px", textTransform: "uppercase", letterSpacing: 0.5 }}>Team Activity Today</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {TEAM.map(t => (
                <div key={t.initials} className="al-team-row" style={{ display: "flex", alignItems: "center", gap: 14, padding: 14, background: "var(--bg-card)", borderRadius: 12 }}>
                  <div style={{ width: 48, height: 48, background: t.grad, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 16, fontWeight: 700 }}>{t.initials}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 16, fontWeight: 600, color: "var(--text-primary)" }}>{t.name}</div>
                    <div style={{ fontSize: 14, color: "var(--text-muted)" }}>{t.role}</div>
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontSize: 28, fontWeight: 800, color: t.color }}>{t.count}</div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)" }}>actions</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Actions */}
          <div>
            <h4 style={{ fontSize: 15, fontWeight: 700, color: "var(--text-muted)", margin: "0 0 18px", textTransform: "uppercase", letterSpacing: 0.5 }}>Quick Actions</h4>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              {QUICK_ACTIONS.map((qa, i) => (
                <button key={i} className="al-qa-btn" onClick={() => qa.nav && setSection(qa.nav)}
                  style={{ display: "flex", alignItems: "center", gap: 12, padding: "16px 18px", background: qa.bg, border: `1px solid ${qa.border}`, borderRadius: 12 }}>
                  <div style={{ width: 42, height: 42, background: qa.grad, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {qa.icon}
                  </div>
                  <div style={{ textAlign: "left" }}>
                    <div style={{ fontSize: 15, fontWeight: 700, color: qa.titleColor }}>{qa.title}</div>
                    <div style={{ fontSize: 13, color: "var(--text-muted)" }}>{qa.sub}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ── Filter Bar ── */}
      <div className="section-card" style={{ marginBottom: 0, padding: 0, overflow: "hidden", borderRadius: "12px 12px 0 0" }}>
        {/* Filter Row */}
        <div style={{ padding: "18px 20px", display: "flex", alignItems: "center", gap: 20, flexWrap: "wrap", borderBottom: "1px solid var(--border)", background: "var(--bg-card)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <label style={{ fontSize: 14, fontWeight: 600, color: "var(--text-muted)" }}>Type</label>
            <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)}
              style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", color: "var(--text-primary)", padding: "10px 14px", borderRadius: 8, fontSize: 15, minWidth: 150, fontFamily: "var(--font-main)" }}>
              <option value="">All Events</option>
              <option value="install">Installs</option>
              <option value="security">Security</option>
              <option value="alert">Alerts</option>
              <option value="config">Config</option>
              <option value="removal">Removals</option>
            </select>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <label style={{ fontSize: 14, fontWeight: 600, color: "var(--text-muted)" }}>Date</label>
            <select value={dateFilter} onChange={e => setDateFilter(e.target.value)}
              style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", color: "var(--text-primary)", padding: "10px 14px", borderRadius: 8, fontSize: 15, minWidth: 140, fontFamily: "var(--font-main)" }}>
              <option value="today">Today</option>
              <option value="7days">Last 7 days</option>
              <option value="30days">Last 30 days</option>
              <option value="month">This month</option>
              <option value="custom">Custom</option>
            </select>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <label style={{ fontSize: 14, fontWeight: 600, color: "var(--text-muted)" }}>User</label>
            <select value={userFilter} onChange={e => setUserFilter(e.target.value)}
              style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", color: "var(--text-primary)", padding: "10px 14px", borderRadius: 8, fontSize: 15, minWidth: 160, fontFamily: "var(--font-main)" }}>
              <option value="">All Users</option>
              <option value="dave">Dave Mitchell</option>
              <option value="jake">Jake Stevens</option>
              <option value="mike">Mike Thompson</option>
              <option value="sam">Sam Lee</option>
              <option value="system">System (Auto)</option>
            </select>
          </div>
          <div style={{ flex: 1 }} />
          <div style={{ position: "relative", width: 220 }}>
            <Search size={18} style={{ position: "absolute", left: 12, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
            <input type="text" placeholder="Search events..." value={searchEvent} onChange={e => setSearchEvent(e.target.value)}
              style={{ width: "100%", padding: "10px 14px 10px 40px", border: "1px solid var(--border)", borderRadius: 8, fontSize: 15, background: "var(--bg-elevated)", color: "var(--text-primary)", fontFamily: "var(--font-main)" }} />
          </div>
        </div>

        {/* Active Filters */}
        {hasFilters && (
          <div style={{ padding: "12px 20px", background: "var(--bg-elevated)", display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap", borderBottom: "1px solid var(--border)" }}>
            <span style={{ fontSize: 14, color: "var(--text-muted)", fontWeight: 500 }}>Active:</span>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {chips.map((c, i) => (
                <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 6, background: "var(--accent)", color: "#fff", padding: "4px 10px 4px 12px", borderRadius: 20, fontSize: 12, fontWeight: 500 }}>
                  {c.label}
                  <button onClick={c.onRemove} style={{ background: "rgba(255,255,255,0.2)", border: "none", width: 16, height: 16, borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", color: "#fff", fontSize: 14, lineHeight: 1 }}>&times;</button>
                </span>
              ))}
            </div>
            <button onClick={clearAllFilters} style={{ marginLeft: "auto", background: "none", border: "none", color: "var(--accent)", fontSize: 14, fontWeight: 600, cursor: "pointer", padding: "6px 10px", fontFamily: "var(--font-main)" }}>Clear all</button>
          </div>
        )}

        {/* Results Summary */}
        <div style={{ padding: "14px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", background: "linear-gradient(90deg, rgba(37,99,235,0.06), var(--bg-card))" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 15, color: "var(--text-primary)" }}>Showing <strong>{resultCount}</strong> events</span>
            <span style={{ fontSize: 14, color: "var(--text-muted)" }}>• Last updated: just now</span>
          </div>
          <button style={{ background: "none", border: "none", color: "var(--accent)", fontSize: 14, fontWeight: 500, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, fontFamily: "var(--font-main)" }}>
            <RefreshCw size={16} /> Refresh
          </button>
        </div>
      </div>

      {/* ── Activity Timeline ── */}
      <div className="section-card" style={{ padding: 0, overflow: "hidden", borderRadius: "0 0 12px 12px", marginTop: -1 }}>
        {/* Table Header */}
        <div style={{ display: "grid", gridTemplateColumns: "150px 1fr 220px 200px 130px", gap: 16, padding: "16px 24px", background: "var(--bg-elevated)", borderBottom: "1px solid var(--border)", fontSize: 13, fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: 0.5 }}>
          <div>Time</div>
          <div>Event</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <span>Cart / Details</span>
            <div style={{ position: "relative" }}>
              <input type="text" placeholder="Search Serial/VIN..." value={searchSerial} onChange={e => setSearchSerial(e.target.value)}
                style={{ width: "100%", padding: "8px 10px 8px 32px", border: "1px solid var(--border)", borderRadius: 6, fontSize: 14, background: "var(--bg-card)", color: "var(--text-primary)", fontWeight: 400, textTransform: "none", fontFamily: "var(--font-main)" }} />
              <Hash size={14} style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "var(--text-muted)" }} />
            </div>
          </div>
          <div>User / Permission</div>
          <div>Type</div>
        </div>

        {/* Rows */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          {ACTIVITY_ROWS.map((r, i) => (
            <div key={i} className="al-activity-row" style={{ display: "grid", gridTemplateColumns: "150px 1fr 220px 200px 130px", gap: 16, padding: "18px 24px", borderBottom: "1px solid var(--border)", alignItems: "center", borderLeft: SEVERITY_BORDERS[r.severity] }}>
              {/* Time */}
              <div>
                <div style={{ fontSize: 15, fontWeight: 600, color: "var(--text-primary)" }}>{r.time}</div>
                <div style={{ fontSize: r.severity === "critical" ? 13 : 11, color: "var(--text-muted)" }}>{r.ago}</div>
              </div>
              {/* Event */}
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div className="al-activity-icon" style={{ width: 48, height: 48, background: r.iconBg, borderRadius: r.severity === "critical" ? 12 : 10, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: r.iconShadow }}>
                  {r.icon}
                </div>
                <div>
                  <div style={{ fontWeight: 600, fontSize: r.severity === "critical" ? 16 : 14, color: "var(--text-primary)", display: "flex", alignItems: "center", gap: 10 }}>
                    {r.title}
                    {r.titleBadge && (
                      <span style={{ background: r.titleBadgeBg, color: r.titleBadgeColor, fontSize: r.severity === "critical" ? 11 : 9, padding: r.severity === "critical" ? "3px 8px" : "2px 6px", borderRadius: r.severity === "critical" ? 5 : 4, fontWeight: 700 }}>{r.titleBadge}</span>
                    )}
                  </div>
                  <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 2 }}>{r.desc}</div>
                </div>
              </div>
              {/* Cart */}
              <div>
                <div style={{ fontWeight: 600, fontSize: r.severity === "critical" ? 15 : 13 }}>{r.cartName}</div>
                <div style={{ fontSize: r.severity === "critical" ? 13 : 12, color: "var(--text-muted)", fontFamily: "'SF Mono', monospace", background: "var(--bg-elevated)", padding: r.severity === "critical" ? "4px 8px" : "2px 6px", borderRadius: r.severity === "critical" ? 5 : 4, display: "inline-block", marginTop: r.severity === "critical" ? 4 : 2 }}>{r.cartSerial}</div>
              </div>
              {/* User */}
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: r.severity === "critical" ? 10 : 8 }}>
                  <div style={{ width: 38, height: 38, background: r.userGrad, borderRadius: r.severity === "critical" ? 10 : 8, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: r.isSystem ? undefined : (r.severity === "critical" ? 13 : 11), fontWeight: 700, boxShadow: `0 2px 8px ${r.userGrad.includes("#3b82f6") ? "rgba(59,130,246,0.3)" : r.userGrad.includes("#10b981") ? "rgba(16,185,129,0.3)" : r.userGrad.includes("#f59e0b") ? "rgba(245,158,11,0.3)" : r.userGrad.includes("#8b5cf6") ? "rgba(139,92,246,0.3)" : "rgba(0,0,0,0.1)"}` }}>
                    {r.isSystem ? <Cpu size={14} /> : r.userInitials}
                  </div>
                  <div>
                    <div style={{ fontSize: r.severity === "critical" ? 15 : 13, fontWeight: 500 }}>{r.userName}</div>
                    <span style={{ fontSize: r.severity === "critical" ? 12 : 9, padding: r.severity === "critical" ? "3px 8px" : "2px 5px", borderRadius: 4, fontWeight: 600, textTransform: "uppercase", letterSpacing: 0.3, background: r.userBadgeBg, color: r.userBadgeColor }}>{r.userBadge}</span>
                  </div>
                </div>
              </div>
              {/* Type */}
              <div>
                <span style={{ background: r.typeBg, color: r.typeColor, padding: r.severity === "critical" ? "8px 14px" : "6px 12px", borderRadius: 8, fontSize: 13, fontWeight: 700, display: "inline-block" }}>{r.typeBadge}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Pagination */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 20px", background: "var(--bg-elevated)", borderTop: "1px solid var(--border)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ fontSize: 13, color: "var(--text-muted)" }}>Showing <strong style={{ color: "var(--text-primary)" }}>1-10</strong> of <strong style={{ color: "var(--text-primary)" }}>156</strong> events</span>
            <select style={{ background: "var(--bg-card)", border: "1px solid var(--border)", color: "var(--text-primary)", padding: "6px 10px", borderRadius: 6, fontSize: 12, fontFamily: "var(--font-main)" }}>
              <option>10 per page</option>
              <option>25 per page</option>
              <option>50 per page</option>
              <option>100 per page</option>
            </select>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <button style={{ width: 36, height: 36, background: "var(--bg-elevated)", color: "var(--text-muted)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <ChevronLeft size={16} />
            </button>
            {[1, 2, 3].map(p => (
              <button key={p} onClick={() => setCurrentPage(p)}
                style={{ width: 36, height: 36, background: currentPage === p ? "var(--accent)" : "var(--bg-card)", color: currentPage === p ? "#fff" : "var(--text-primary)", border: currentPage === p ? "none" : "1px solid var(--border)", borderRadius: 8, fontSize: 13, fontWeight: currentPage === p ? 600 : 400, cursor: "pointer" }}>
                {p}
              </button>
            ))}
            <span style={{ padding: "0 8px", color: "var(--text-muted)" }}>...</span>
            <button onClick={() => setCurrentPage(16)}
              style={{ width: 36, height: 36, background: currentPage === 16 ? "var(--accent)" : "var(--bg-card)", color: currentPage === 16 ? "#fff" : "var(--text-primary)", border: currentPage === 16 ? "none" : "1px solid var(--border)", borderRadius: 8, fontSize: 13, cursor: "pointer" }}>
              16
            </button>
            <button style={{ width: 36, height: 36, background: "var(--bg-elevated)", color: "var(--text-muted)", border: "1px solid var(--border)", borderRadius: 8, fontSize: 13, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
