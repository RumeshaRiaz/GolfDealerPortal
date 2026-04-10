"use client";
import { useState, useEffect } from "react";
import {
  CalendarPlus, Lightbulb, Sparkles, Settings, Calendar, Gauge,
  Car, Users, Mail, Info, Check, X
} from "lucide-react";

interface Props { onClose: () => void; }

const CART_MAKES = ["Club Car", "EZGO", "Yamaha", "Other"];

function calcCartCount(makes: boolean[], powertrain: string, yearFrom: string, yearTo: string) {
  const selectedMakes = makes.filter(Boolean).length;
  const makeMultiplier = selectedMakes === 4 ? 1 : selectedMakes === 3 ? 0.8 : selectedMakes === 2 ? 0.55 : selectedMakes === 1 ? 0.3 : 0;
  const powertrainMultiplier = powertrain === "lead-acid" ? 0.55 : powertrain === "lithium" ? 0.26 : powertrain === "gas" ? 0.19 : 1;
  let yearMultiplier = 1;
  if (yearFrom && yearTo) {
    const range = parseInt(yearTo) - parseInt(yearFrom) + 1;
    yearMultiplier = Math.min(1, range / 8);
  }
  return Math.max(0, Math.round(47 * makeMultiplier * powertrainMultiplier * yearMultiplier));
}

export default function AddScheduleModal({ onClose }: Props) {
  const [triggerType, setTriggerType] = useState<"calendar" | "mileage">("calendar");
  const [scheduleName, setScheduleName] = useState("");
  const [serviceType, setServiceType] = useState("");
  const [scheduleDate, setScheduleDate] = useState("");
  const [repeatType, setRepeatType] = useState("once");
  const [mileage, setMileage] = useState("");
  const [cartMakes, setCartMakes] = useState([true, true, true, true]);
  const [yearFrom, setYearFrom] = useState("");
  const [yearTo, setYearTo] = useState("");
  const [powertrain, setPowertrain] = useState("all");
  const [channelPush, setChannelPush] = useState(true);
  const [channelEmail, setChannelEmail] = useState(true);
  const [messageTemplate, setMessageTemplate] = useState("");

  const cartCount = calcCartCount(cartMakes, powertrain, yearFrom, yearTo);
  const countColor = cartCount === 0 ? "#ef4444" : cartCount < 10 ? "#f59e0b" : "#3b82f6";

  const applyAISuggestion = () => {
    setScheduleName("Battery Health Check Campaign");
    setServiceType("battery");
    setPowertrain("lead-acid");
    setYearFrom("2018");
    setYearTo("2022");
    setMessageTemplate("Hi {customer_name}, your golf cart battery is now over 2 years old. Schedule a free battery health check to ensure optimal performance and avoid unexpected issues. Book your appointment today!");
    alert("AI suggestion applied! Review and customize as needed.");
  };

  const previewMatchingCarts = () => {
    alert("Preview feature coming soon - will show list of matching carts");
  };

  const saveServiceSchedule = () => {
    if (!scheduleName.trim()) {
      alert("Please enter a schedule name");
      return;
    }
    if (!serviceType) {
      alert("Please select a service type");
      return;
    }
    const channels: string[] = [];
    if (channelPush) channels.push("Push");
    if (channelEmail) channels.push("Email");
    alert(`Creating schedule...\n\n"${scheduleName}" schedule created! ${cartCount} carts will receive reminders via ${channels.join(", ") || "no channels"}.`);
    onClose();
  };

  const toggleMake = (i: number) => {
    setCartMakes(prev => prev.map((v, idx) => idx === i ? !v : v));
  };

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  const inputStyle: React.CSSProperties = {
    width: "100%", padding: "12px 14px", background: "var(--bg-elevated)",
    border: "1px solid var(--border)", borderRadius: 10, color: "var(--text-primary)",
    fontSize: 14, boxSizing: "border-box", fontFamily: "var(--font-main)", outline: "none",
  };
  const labelStyle: React.CSSProperties = {
    display: "block", fontSize: 12, color: "var(--text-muted)", marginBottom: 6, fontWeight: 500,
  };

  return (
    <div
      style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 2000, overflowY: "auto", padding: "40px 20px" }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div
        style={{ maxWidth: 900, margin: "0 auto", background: "var(--bg-card)", borderRadius: 16, border: "1px solid var(--border)", overflow: "hidden", boxShadow: "0 25px 50px rgba(0,0,0,0.15)" }}
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ padding: "20px 24px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center", background: "var(--bg-elevated)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 48, height: 48, background: "linear-gradient(135deg, #8b5cf6, #6d28d9)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <CalendarPlus size={22} color="#fff" />
            </div>
            <div>
              <div style={{ fontSize: 18, fontWeight: 600, color: "var(--text-primary)" }}>Create Service Schedule</div>
              <div style={{ fontSize: 13, color: "var(--text-muted)" }}>Set up automated service reminders and campaigns</div>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{ background: "var(--bg-secondary)", border: "none", width: 36, height: 36, borderRadius: 8, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}
          >
            <X size={16} color="var(--text-muted)" />
          </button>
        </div>

        {/* AI Insight Banner */}
        <div style={{ padding: "12px 24px", background: "linear-gradient(135deg, rgba(139,92,246,0.08), rgba(99,102,241,0.03))", borderBottom: "1px solid rgba(139,92,246,0.15)", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Lightbulb size={16} color="#8b5cf6" style={{ flexShrink: 0 }} />
            <span style={{ fontSize: 13, color: "var(--text-muted)" }}>
              <strong style={{ color: "#7c3aed" }}>AI Insight:</strong> 23 customers have lead-acid batteries over 2 years old — ideal for a battery health check campaign
            </span>
          </div>
          <button
            onClick={applyAISuggestion}
            style={{ flexShrink: 0, display: "flex", alignItems: "center", gap: 6, background: "#7c3aed", border: "none", color: "#fff", padding: "8px 14px", borderRadius: 8, fontSize: 12, cursor: "pointer", fontWeight: 600, fontFamily: "var(--font-main)" }}
          >
            <Sparkles size={14} /> Apply
          </button>
        </div>

        {/* Body */}
        <div style={{ padding: 24 }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>

            {/* Left Column */}
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)", marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
                <Settings size={16} color="#8b5cf6" /> Schedule Details
              </div>

              {/* Schedule Name */}
              <div style={{ marginBottom: 16 }}>
                <label style={labelStyle}>Schedule Name</label>
                <input
                  type="text"
                  value={scheduleName}
                  onChange={e => setScheduleName(e.target.value)}
                  placeholder="e.g., Spring Battery Check"
                  style={inputStyle}
                />
              </div>

              {/* Service Type */}
              <div style={{ marginBottom: 16 }}>
                <label style={labelStyle}>Service Type</label>
                <select value={serviceType} onChange={e => setServiceType(e.target.value)} style={inputStyle}>
                  <option value="">Select service type...</option>
                  <option value="battery">Battery Service</option>
                  <option value="tire">Tire Service</option>
                  <option value="brake">Brake Inspection</option>
                  <option value="general">General Maintenance</option>
                  <option value="winterize">Winterization</option>
                  <option value="spring">Spring Prep</option>
                </select>
              </div>

              {/* Trigger Type */}
              <div style={{ marginBottom: 16 }}>
                <label style={labelStyle}>Trigger Type</label>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                  {/* Calendar */}
                  <div
                    onClick={() => setTriggerType("calendar")}
                    style={{
                      background: triggerType === "calendar" ? "rgba(139,92,246,0.1)" : "var(--bg-elevated)",
                      border: `2px solid ${triggerType === "calendar" ? "#8b5cf6" : "var(--border)"}`,
                      borderRadius: 10, padding: 14, cursor: "pointer", textAlign: "center",
                    }}
                  >
                    <Calendar size={22} color={triggerType === "calendar" ? "#8b5cf6" : "var(--text-muted)"} style={{ marginBottom: 6 }} />
                    <div style={{ fontSize: 13, color: triggerType === "calendar" ? "var(--text-primary)" : "var(--text-muted)", fontWeight: 500 }}>Calendar</div>
                    <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Fixed dates</div>
                  </div>
                  {/* Mileage */}
                  <div
                    onClick={() => setTriggerType("mileage")}
                    style={{
                      background: triggerType === "mileage" ? "rgba(139,92,246,0.1)" : "var(--bg-elevated)",
                      border: `2px solid ${triggerType === "mileage" ? "#8b5cf6" : "var(--border)"}`,
                      borderRadius: 10, padding: 14, cursor: "pointer", textAlign: "center",
                    }}
                  >
                    <Gauge size={22} color={triggerType === "mileage" ? "#8b5cf6" : "var(--text-muted)"} style={{ marginBottom: 6 }} />
                    <div style={{ fontSize: 13, color: triggerType === "mileage" ? "var(--text-primary)" : "var(--text-muted)", fontWeight: 500 }}>Mileage</div>
                    <div style={{ fontSize: 11, color: "var(--text-muted)" }}>Usage based</div>
                  </div>
                </div>
              </div>

              {/* Calendar Options */}
              {triggerType === "calendar" && (
                <>
                  <div style={{ marginBottom: 16 }}>
                    <label style={labelStyle}>Schedule Date</label>
                    <input type="date" value={scheduleDate} onChange={e => setScheduleDate(e.target.value)} style={inputStyle} />
                  </div>
                  <div style={{ marginBottom: 16 }}>
                    <label style={labelStyle}>Repeat</label>
                    <select value={repeatType} onChange={e => setRepeatType(e.target.value)} style={inputStyle}>
                      <option value="once">One Time</option>
                      <option value="monthly">Monthly</option>
                      <option value="quarterly">Quarterly</option>
                      <option value="biannual">Every 6 Months</option>
                      <option value="annual">Annually</option>
                    </select>
                  </div>
                </>
              )}

              {/* Mileage Options */}
              {triggerType === "mileage" && (
                <div style={{ marginBottom: 16 }}>
                  <label style={labelStyle}>Trigger at Miles</label>
                  <input
                    type="number"
                    value={mileage}
                    onChange={e => setMileage(e.target.value)}
                    placeholder="e.g., 500"
                    style={inputStyle}
                  />
                </div>
              )}
            </div>

            {/* Right Column */}
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)", marginBottom: 16, display: "flex", alignItems: "center", gap: 8 }}>
                <Car size={16} color="#3b82f6" /> Target Carts
              </div>

              {/* Cart Make */}
              <div style={{ marginBottom: 16 }}>
                <label style={labelStyle}>Cart Make</label>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {CART_MAKES.map((make, i) => (
                    <label
                      key={make}
                      style={{ display: "flex", alignItems: "center", gap: 6, background: "var(--bg-elevated)", border: "1px solid var(--border)", borderRadius: 8, padding: "8px 12px", cursor: "pointer", fontSize: 13, color: "var(--text-primary)" }}
                    >
                      <input
                        type="checkbox"
                        checked={cartMakes[i]}
                        onChange={() => toggleMake(i)}
                        style={{ accentColor: "#8b5cf6" }}
                      />
                      {make}
                    </label>
                  ))}
                </div>
              </div>

              {/* Year Range & Powertrain */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 16 }}>
                <div>
                  <label style={labelStyle}>Year Range</label>
                  <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
                    <input
                      type="number"
                      value={yearFrom}
                      onChange={e => setYearFrom(e.target.value)}
                      placeholder="2018"
                      min={2000} max={2025}
                      style={{ ...inputStyle, padding: "10px 12px", fontSize: 13 }}
                    />
                    <span style={{ color: "var(--text-muted)" }}>-</span>
                    <input
                      type="number"
                      value={yearTo}
                      onChange={e => setYearTo(e.target.value)}
                      placeholder="2025"
                      min={2000} max={2025}
                      style={{ ...inputStyle, padding: "10px 12px", fontSize: 13 }}
                    />
                  </div>
                </div>
                <div>
                  <label style={labelStyle}>Powertrain</label>
                  <select
                    value={powertrain}
                    onChange={e => setPowertrain(e.target.value)}
                    style={{ ...inputStyle, padding: "10px 12px", fontSize: 13 }}
                  >
                    <option value="all">All Types</option>
                    <option value="lead-acid">Lead-Acid</option>
                    <option value="lithium">Lithium</option>
                    <option value="gas">Gas</option>
                  </select>
                </div>
              </div>

              {/* Matching Carts */}
              <div style={{ background: "linear-gradient(135deg, rgba(59,130,246,0.08), rgba(59,130,246,0.03))", border: "1px solid rgba(59,130,246,0.2)", borderRadius: 10, padding: "12px 14px", marginBottom: 16, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 36, height: 36, background: "rgba(59,130,246,0.15)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Users size={16} color="#3b82f6" />
                  </div>
                  <div>
                    <div style={{ fontSize: 12, color: "var(--text-muted)" }}>Matching Carts</div>
                    <div style={{ fontSize: 18, fontWeight: 700, color: countColor }}>{cartCount} carts</div>
                  </div>
                </div>
                <button
                  onClick={previewMatchingCarts}
                  style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", color: "var(--text-secondary)", padding: "6px 12px", borderRadius: 6, fontSize: 12, cursor: "pointer", fontFamily: "var(--font-main)" }}
                >
                  Preview
                </button>
              </div>

              {/* Divider */}
              <div style={{ borderTop: "1px solid var(--border)", margin: "16px 0" }} />

              <div style={{ fontSize: 14, fontWeight: 600, color: "var(--text-primary)", marginBottom: 12, display: "flex", alignItems: "center", gap: 8 }}>
                <Mail size={16} color="#10b981" /> Notification Settings
              </div>

              {/* Channels */}
              <div style={{ marginBottom: 16 }}>
                <label style={labelStyle}>Notification Channels</label>
                <div style={{ display: "flex", gap: 10 }}>
                  <label style={{ display: "flex", alignItems: "center", gap: 8, background: "var(--bg-elevated)", border: "1px solid var(--border)", borderRadius: 8, padding: "10px 14px", cursor: "pointer" }}>
                    <input type="checkbox" checked={channelPush} onChange={() => setChannelPush(v => !v)} style={{ accentColor: "#8b5cf6" }} />
                    <span style={{ fontSize: 13, color: "var(--text-primary)" }}>Push</span>
                  </label>
                  <label style={{ display: "flex", alignItems: "center", gap: 8, background: "var(--bg-elevated)", border: "1px solid var(--border)", borderRadius: 8, padding: "10px 14px", cursor: "pointer" }}>
                    <input type="checkbox" checked={channelEmail} onChange={() => setChannelEmail(v => !v)} style={{ accentColor: "#8b5cf6" }} />
                    <span style={{ fontSize: 13, color: "var(--text-primary)" }}>Email</span>
                  </label>
                </div>
              </div>

              {/* Message Template */}
              <div>
                <label style={labelStyle}>Message Template</label>
                <textarea
                  value={messageTemplate}
                  onChange={e => setMessageTemplate(e.target.value)}
                  rows={3}
                  placeholder="Hi {customer_name}, it's time for your {service_type}..."
                  style={{ ...inputStyle, resize: "none" }}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div style={{ padding: "20px 24px", borderTop: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center", background: "var(--bg-elevated)" }}>
          <div style={{ fontSize: 12, color: "var(--text-muted)", display: "flex", alignItems: "center", gap: 6 }}>
            <Info size={14} color="var(--text-muted)" />
            Customers will receive reminders 7 days before scheduled service
          </div>
          <div style={{ display: "flex", gap: 12 }}>
            <button
              onClick={onClose}
              style={{ padding: "12px 24px", background: "var(--bg-card)", border: "1px solid var(--border)", borderRadius: 10, color: "var(--text-secondary)", fontSize: 14, fontWeight: 500, cursor: "pointer", fontFamily: "var(--font-main)" }}
            >
              Cancel
            </button>
            <button
              onClick={saveServiceSchedule}
              style={{ padding: "12px 24px", background: "linear-gradient(135deg, #8b5cf6, #6d28d9)", border: "none", borderRadius: 10, color: "#fff", fontSize: 14, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 8, fontFamily: "var(--font-main)" }}
            >
              <Check size={16} /> Create Schedule
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
