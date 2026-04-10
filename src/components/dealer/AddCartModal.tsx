"use client";
import { useState, useRef } from "react";
import {
  Plus, X, Building2, User, ChevronRight, CheckCircle, CreditCard,
  UserCheck, Lightbulb, Package, Check, Car, Zap, Battery, Fuel,
  Calendar, Eye, Wrench, ArrowLeft, ArrowRight, Camera, Mail,
  TrendingUp, Coins
} from "lucide-react";

interface AddCartModalProps {
  open: boolean;
  onClose: () => void;
}

const MODELS_BY_BRAND: Record<string, string[]> = {
  clubcar: ["Tempo", "Onward", "Precedent", "Villager", "Carryall"],
  ezgo:    ["RXV", "TXT", "Liberty", "Express", "Valor"],
  yamaha:  ["Drive2", "Drive", "G29", "Concierge"],
  icon:    ["i40", "i60", "i80"],
  star:    ["Sirius", "Capella", "Classic"],
};

const INVENTORY = [
  { id: "CT-2024-00892", added: "Added Dec 15" },
  { id: "CT-2024-00891", added: "Added Dec 15" },
  { id: "CT-2024-00890", added: "Added Dec 14" },
  { id: "CT-2024-00889", added: "Added Dec 14" },
];

const YEARS = ["2025","2024","2023","2022","2021","2020","2019","2018"];

export default function AddCartModal({ open, onClose }: AddCartModalProps) {
  const [step, setStep] = useState(1);
  const [installType, setInstallType] = useState<"fleet" | "customer">("fleet");
  const [deviceId, setDeviceId] = useState("");
  const [selectedDevice, setSelectedDevice] = useState("CT-2024-00892");
  const [inventoryFilter, setInventoryFilter] = useState("");
  const [brand, setBrand] = useState("");
  const [model, setModel] = useState("");
  const [year, setYear] = useState("");
  const [color, setColor] = useState("");
  const [powertrain, setPowertrain] = useState<"lithium"|"lead"|"gas">("lithium");
  const [serialNo, setSerialNo] = useState("");
  const [vin, setVin] = useState("");
  const [nickname, setNickname] = useState("");
  const [fleetType, setFleetType] = useState<"rental"|"demo"|"shop"|"inventory">("rental");
  const [photoUrl, setPhotoUrl] = useState("");
  const [customBrand, setCustomBrand] = useState("");
  const [showCustomBrand, setShowCustomBrand] = useState(false);
  const [customModel, setCustomModel] = useState("");
  const [showCustomModel, setShowCustomModel] = useState(false);
  const [customYear, setCustomYear] = useState("");
  const [showCustomYear, setShowCustomYear] = useState(false);
  const [custEmail, setCustEmail] = useState("");
  const [custFirst, setCustFirst] = useState("");
  const [custLast, setCustLast] = useState("");
  const [custPhone, setCustPhone] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  if (!open) return null;

  const totalSteps = installType === "fleet" ? 4 : 5;

  const handleClose = () => {
    setStep(1); setInstallType("fleet"); setDeviceId(""); setSelectedDevice("CT-2024-00892");
    setInventoryFilter(""); setBrand(""); setModel(""); setYear(""); setColor("");
    setPowertrain("lithium"); setSerialNo(""); setVin(""); setNickname(""); setFleetType("rental");
    setPhotoUrl(""); setCustomBrand(""); setShowCustomBrand(false); setCustomModel("");
    setShowCustomModel(false); setCustomYear(""); setShowCustomYear(false);
    setCustEmail(""); setCustFirst(""); setCustLast(""); setCustPhone("");
    onClose();
  };

  const selectInstallType = (type: "fleet" | "customer") => {
    setInstallType(type);
    setStep(2);
  };

  const selectDevice = (id: string) => {
    setSelectedDevice(id);
    setDeviceId(id);
    setStep(3);
  };

  const next = () => {
    if (step === 2 && !selectedDevice) { setSelectedDevice(deviceId || "CT-2024-00892"); }
    if (installType === "fleet" && step === 3) { setStep(5); return; }
    setStep(s => Math.min(s + 1, 5));
  };

  const back = () => setStep(s => Math.max(s - 1, 1));

  const getStepTitle = () => {
    if (step === 1) return "Install New Tracker";
    if (step === 2) return "Select Device";
    if (step === 3) return "Cart Details";
    if (step === 4) return "Customer Information";
    return "Install Complete!";
  };

  // Progress bar: steps 1-4 displayed (step 5 = all filled)
  const progressFilled = step >= 5 ? 4 : step - 1;

  const ptStyle = (key: "lithium"|"lead"|"gas") => ({
    background: powertrain === key ? (key === "lithium" ? "linear-gradient(135deg,#dcfce7,#bbf7d0)" : key === "lead" ? "linear-gradient(135deg,#dbeafe,#bfdbfe)" : "linear-gradient(135deg,#ffedd5,#fed7aa)") : "#fff",
    border: `2px solid ${powertrain === key ? (key === "lithium" ? "#22c55e" : key === "lead" ? "#3b82f6" : "#f97316") : "#e2e8f0"}`,
    borderRadius: 10, padding: "12px 8px", textAlign: "center" as const, cursor: "pointer",
  });

  const fleetBtnStyle = (key: string) => ({
    background: fleetType === key ? "linear-gradient(135deg,#dbeafe,#bfdbfe)" : "#fff",
    border: `2px solid ${fleetType === key ? "#3b82f6" : "#e2e8f0"}`,
    borderRadius: 10, padding: 12, textAlign: "center" as const, cursor: "pointer",
  });

  const models = brand && MODELS_BY_BRAND[brand] ? MODELS_BY_BRAND[brand] : [];
  const filtered = INVENTORY.filter(i => i.id.toLowerCase().includes(inventoryFilter.toLowerCase()));

  return (
    <div style={{
      position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", zIndex: 9999,
      display: "flex", alignItems: "center", justifyContent: "center", padding: 16,
    }} onClick={(e) => e.target === e.currentTarget && handleClose()}>
      <div style={{
        width: "100%", maxWidth: 640, background: "linear-gradient(180deg,#f8fafc 0%,#f1f5f9 100%)",
        borderRadius: 16, overflow: "hidden", maxHeight: "95vh", display: "flex", flexDirection: "column",
        boxShadow: "0 25px 60px rgba(0,0,0,0.25)",
      }}>
        {/* Header */}
        <div style={{ padding: "16px 24px", display: "flex", alignItems: "center", gap: 12, background: "#fff", borderBottom: "1px solid #e2e8f0" }}>
          <div style={{ flex: 1 }}>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: "#0f172a", margin: 0 }}>{getStepTitle()}</h3>
          </div>
          <div style={{ width: 36, height: 36, background: "linear-gradient(135deg,#22c55e,#16a34a)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Plus size={18} color="#fff" />
          </div>
          <button onClick={handleClose} style={{ background: "#f1f5f9", border: "none", color: "#64748b", width: 32, height: 32, borderRadius: 8, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18 }}>
            <X size={16} />
          </button>
        </div>

        {/* Progress Bar */}
        {step < 5 && (
          <div style={{ display: "flex", gap: 4, padding: "12px 24px", background: "#fff", borderBottom: "1px solid #e2e8f0" }}>
            {[1,2,3,4].map(i => (
              <div key={i} style={{ flex: 1, height: 5, background: i <= progressFilled ? "linear-gradient(90deg,#22c55e,#16a34a)" : "#e2e8f0", borderRadius: 3, transition: "background 0.3s" }} />
            ))}
          </div>
        )}

        {/* Body */}
        <div style={{ flex: 1, overflowY: "auto", padding: 24, maxHeight: 520 }}>

          {/* STEP 1: Who is this for? */}
          {step === 1 && (
            <div>
              <div style={{ textAlign: "center", marginBottom: 20 }}>
                <div style={{ fontSize: 20, fontWeight: 700, color: "#0f172a" }}>Who is this cart for?</div>
                <div style={{ fontSize: 13, color: "#64748b", marginTop: 6 }}>This determines billing and visibility</div>
              </div>

              {/* My Dealership */}
              <div onClick={() => selectInstallType("fleet")} style={{ background: "linear-gradient(135deg,#3b82f6 0%,#1d4ed8 100%)", borderRadius: 16, padding: 20, cursor: "pointer", marginBottom: 12, boxShadow: "0 4px 16px rgba(59,130,246,0.25)", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: -20, right: -20, width: 80, height: 80, background: "rgba(255,255,255,0.1)", borderRadius: "50%" }} />
                <div style={{ display: "flex", alignItems: "center", gap: 14, position: "relative", zIndex: 1 }}>
                  <div style={{ width: 56, height: 56, background: "rgba(255,255,255,0.2)", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Building2 size={28} color="#fff" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 17, marginBottom: 4, color: "#fff" }}>My Dealership</div>
                    <div style={{ fontSize: 13, color: "rgba(255,255,255,0.85)" }}>Rental, demo, or shop cart</div>
                  </div>
                  <ChevronRight size={18} color="rgba(255,255,255,0.7)" />
                </div>
                <div style={{ marginTop: 14, paddingTop: 14, borderTop: "1px solid rgba(255,255,255,0.2)", display: "flex", gap: 20, fontSize: 12, color: "rgba(255,255,255,0.9)", position: "relative", zIndex: 1 }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 6 }}><CheckCircle size={14} /> Full control</span>
                  <span style={{ display: "flex", alignItems: "center", gap: 6 }}><CreditCard size={14} /> You pay</span>
                </div>
              </div>

              {/* Customer */}
              <div onClick={() => selectInstallType("customer")} style={{ background: "linear-gradient(135deg,#10b981 0%,#059669 100%)", borderRadius: 16, padding: 20, cursor: "pointer", boxShadow: "0 4px 16px rgba(16,185,129,0.25)", position: "relative", overflow: "hidden" }}>
                <div style={{ position: "absolute", top: -20, right: -20, width: 80, height: 80, background: "rgba(255,255,255,0.1)", borderRadius: "50%" }} />
                <div style={{ display: "flex", alignItems: "center", gap: 14, position: "relative", zIndex: 1 }}>
                  <div style={{ width: 56, height: 56, background: "rgba(255,255,255,0.2)", borderRadius: 14, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <User size={28} color="#fff" />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 17, marginBottom: 4, color: "#fff" }}>Customer</div>
                    <div style={{ fontSize: 13, color: "rgba(255,255,255,0.85)" }}>Cart sold to customer</div>
                  </div>
                  <ChevronRight size={18} color="rgba(255,255,255,0.7)" />
                </div>
                <div style={{ marginTop: 14, paddingTop: 14, borderTop: "1px solid rgba(255,255,255,0.2)", display: "flex", gap: 20, fontSize: 12, color: "rgba(255,255,255,0.9)", position: "relative", zIndex: 1 }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 6 }}><UserCheck size={14} /> Customer pays</span>
                  <span style={{ display: "flex", alignItems: "center", gap: 6 }}><Coins size={14} /> You earn 10%</span>
                </div>
              </div>

              {/* Tip */}
              <div style={{ marginTop: 16, background: "linear-gradient(135deg,#fef3c7,#fde68a)", border: "1px solid #fcd34d", borderRadius: 12, padding: 14 }}>
                <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <div style={{ width: 28, height: 28, background: "linear-gradient(135deg,#f59e0b,#d97706)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Lightbulb size={14} color="#fff" />
                  </div>
                  <div style={{ fontSize: 12, color: "#92400e", lineHeight: 1.5 }}>
                    <strong style={{ color: "#78350f" }}>Tip:</strong> Use "My Dealership" for rentals, demos, or shop carts. Use "Customer" for carts you're selling.
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Select Device */}
          {step === 2 && (
            <div>
              <div style={{ textAlign: "center", marginBottom: 16 }}>
                <div style={{ fontSize: 20, fontWeight: 700, color: "#0f172a" }}>Select Device</div>
                <div style={{ fontSize: 13, color: "#64748b", marginTop: 6 }}>Scan or enter device ID</div>
              </div>

              {/* Badge */}
              <div style={{ background: "linear-gradient(135deg,#dbeafe,#bfdbfe)", border: "1px solid #93c5fd", borderRadius: 10, padding: "10px 14px", marginBottom: 16, display: "flex", alignItems: "center", gap: 10 }}>
                <div style={{ width: 38, height: 38, background: `linear-gradient(135deg,${installType==="fleet"?"#3b82f6,#1d4ed8":"#10b981,#059669"})`, borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  {installType === "fleet" ? <Building2 size={16} color="#fff" /> : <User size={16} color="#fff" />}
                </div>
                <span style={{ fontSize: 13, fontWeight: 600, color: "#1e40af" }}>
                  {installType === "fleet" ? "For My Dealership" : "For Customer"}
                </span>
              </div>

              {/* Device ID Input */}
              <div style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 13, fontWeight: 600, color: "#0f172a", display: "block", marginBottom: 6 }}>Enter Device ID</label>
                <input
                  type="text"
                  value={inventoryFilter}
                  onChange={e => { setInventoryFilter(e.target.value); setDeviceId(e.target.value); }}
                  placeholder="CT-2024-XXXXX"
                  style={{ width: "100%", background: "#fff", border: "1px solid #e2e8f0", borderRadius: 10, padding: "10px 14px", color: "#0f172a", fontSize: 14, fontFamily: "monospace", boxSizing: "border-box" }}
                />
                <div style={{ fontSize: 11, color: "#64748b", marginTop: 4 }}>Type to search or enter new device ID</div>
              </div>

              {/* Inventory List */}
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <label style={{ fontSize: 13, fontWeight: 600, color: "#0f172a" }}>Or Select from Inventory</label>
                  <span style={{ fontSize: 12, color: "#64748b", background: "#f1f5f9", padding: "4px 10px", borderRadius: 20 }}>23 in stock</span>
                </div>
                <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 14, maxHeight: 200, overflowY: "auto", boxShadow: "0 1px 3px rgba(0,0,0,0.04)" }}>
                  {filtered.map((item, i) => (
                    <div key={item.id} onClick={() => selectDevice(item.id)} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 16px", cursor: "pointer", borderBottom: i < filtered.length - 1 ? "1px solid #f1f5f9" : "none", background: selectedDevice === item.id ? "#f0fdf4" : "#fff", transition: "background 0.15s" }} onMouseOver={e => { if (selectedDevice !== item.id) e.currentTarget.style.background = "#f8fafc"; }} onMouseOut={e => { if (selectedDevice !== item.id) e.currentTarget.style.background = "#fff"; }}>
                      <div style={{ width: 40, height: 40, background: "linear-gradient(135deg,#f1f5f9,#e2e8f0)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Package size={18} color="#475569" />
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontFamily: "monospace", fontSize: 13, fontWeight: 600, color: "#0f172a" }}>{item.id}</div>
                        <div style={{ fontSize: 11, color: "#64748b" }}>{item.added}</div>
                      </div>
                      <span style={{ color: "#22c55e", fontSize: 12, fontWeight: 600 }}>
                        {selectedDevice === item.id ? "✓ Selected" : "Select"}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Cart Details */}
          {step === 3 && (
            <div>
              <div style={{ textAlign: "center", marginBottom: 16 }}>
                <div style={{ fontSize: 20, fontWeight: 700, color: "#0f172a" }}>Cart Details</div>
                <div style={{ fontSize: 13, color: "#64748b", marginTop: 6 }}>Enter cart information</div>
              </div>

              {/* Device Verified Badge */}
              <div style={{ background: "linear-gradient(135deg,#dcfce7,#bbf7d0)", borderRadius: 12, padding: "12px 16px", marginBottom: 16, display: "flex", alignItems: "center", gap: 12, border: "1px solid #86efac" }}>
                <div style={{ width: 36, height: 36, background: "linear-gradient(135deg,#22c55e,#16a34a)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Check size={18} color="#fff" />
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: "#166534" }}>Device Verified</div>
                  <div style={{ fontSize: 12, color: "#15803d", fontFamily: "monospace" }}>{selectedDevice || deviceId || "CT-2024-00892"}</div>
                </div>
              </div>

              {/* Brand + Model */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, color: "#0f172a", display: "block", marginBottom: 6 }}>Brand *</label>
                  <select value={brand} onChange={e => { if (e.target.value === "_add") { setShowCustomBrand(true); setBrand(""); } else { setBrand(e.target.value); setShowCustomBrand(false); setModel(""); setShowCustomModel(false); } }} style={{ width: "100%", background: "#fff", border: "1px solid #e2e8f0", borderRadius: 10, padding: "10px 12px", color: "#0f172a", fontSize: 14 }}>
                    <option value="">Select...</option>
                    <option value="clubcar">Club Car</option>
                    <option value="ezgo">E-Z-GO</option>
                    <option value="yamaha">Yamaha</option>
                    <option value="icon">Icon</option>
                    <option value="star">Star EV</option>
                    <option value="_add">+ Add New</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, color: "#0f172a", display: "block", marginBottom: 6 }}>Model *</label>
                  <select value={model} onChange={e => { if (e.target.value === "_add") { setShowCustomModel(true); setModel(""); } else { setModel(e.target.value); setShowCustomModel(false); } }} style={{ width: "100%", background: "#fff", border: "1px solid #e2e8f0", borderRadius: 10, padding: "10px 12px", color: "#0f172a", fontSize: 14 }}>
                    <option value="">{brand ? "Select..." : "Select brand first..."}</option>
                    {models.map(m => <option key={m} value={m}>{m}</option>)}
                    {brand && <option value="_add">+ Add New</option>}
                  </select>
                </div>
              </div>

              {/* Custom Brand Input */}
              {showCustomBrand && (
                <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
                  <input type="text" value={customBrand} onChange={e => setCustomBrand(e.target.value)} placeholder="Enter brand name" style={{ flex: 1, background: "#fff", border: "1px solid #e2e8f0", borderRadius: 10, padding: "10px 12px", color: "#0f172a", fontSize: 14 }} />
                  <button onClick={() => { if (customBrand) { setBrand(customBrand); setShowCustomBrand(false); } }} className="btn btn-primary" style={{ whiteSpace: "nowrap" }}>Add</button>
                </div>
              )}

              {/* Custom Model Input */}
              {showCustomModel && (
                <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
                  <input type="text" value={customModel} onChange={e => setCustomModel(e.target.value)} placeholder="Enter model name" style={{ flex: 1, background: "#fff", border: "1px solid #e2e8f0", borderRadius: 10, padding: "10px 12px", color: "#0f172a", fontSize: 14 }} />
                  <button onClick={() => { if (customModel) { setModel(customModel); setShowCustomModel(false); } }} className="btn btn-primary" style={{ whiteSpace: "nowrap" }}>Add</button>
                </div>
              )}

              {/* Year + Color */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, color: "#0f172a", display: "block", marginBottom: 6 }}>Year *</label>
                  <select value={year} onChange={e => { if (e.target.value === "_add") { setShowCustomYear(true); setYear(""); } else { setYear(e.target.value); setShowCustomYear(false); } }} style={{ width: "100%", background: "#fff", border: "1px solid #e2e8f0", borderRadius: 10, padding: "10px 12px", color: "#0f172a", fontSize: 14 }}>
                    <option value="">Select...</option>
                    {YEARS.map(y => <option key={y}>{y}</option>)}
                    <option value="_add">+ Add New</option>
                  </select>
                </div>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, color: "#0f172a", display: "block", marginBottom: 6 }}>Color</label>
                  <input type="text" value={color} onChange={e => setColor(e.target.value)} placeholder="e.g., White" style={{ width: "100%", background: "#fff", border: "1px solid #e2e8f0", borderRadius: 10, padding: "10px 12px", color: "#0f172a", fontSize: 14, boxSizing: "border-box" }} />
                </div>
              </div>

              {/* Custom Year */}
              {showCustomYear && (
                <div style={{ display: "flex", gap: 8, marginBottom: 12 }}>
                  <input type="text" value={customYear} onChange={e => setCustomYear(e.target.value)} placeholder="e.g., 2015" style={{ width: 100, background: "#fff", border: "1px solid #e2e8f0", borderRadius: 10, padding: "10px 12px", color: "#0f172a", fontSize: 14 }} />
                  <button onClick={() => { if (customYear) { setYear(customYear); setShowCustomYear(false); } }} className="btn btn-primary" style={{ whiteSpace: "nowrap" }}>Add</button>
                </div>
              )}

              {/* Powertrain */}
              <div style={{ marginBottom: 12 }}>
                <label style={{ fontSize: 12, fontWeight: 600, color: "#0f172a", display: "block", marginBottom: 8 }}>Powertrain *</label>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>
                  <div onClick={() => setPowertrain("lithium")} style={ptStyle("lithium")}>
                    <Zap size={18} color={powertrain === "lithium" ? "#16a34a" : "#64748b"} />
                    <div style={{ fontSize: 11, fontWeight: 600, color: powertrain === "lithium" ? "#16a34a" : "#64748b", marginTop: 4 }}>Lithium</div>
                  </div>
                  <div onClick={() => setPowertrain("lead")} style={ptStyle("lead")}>
                    <Battery size={18} color={powertrain === "lead" ? "#3b82f6" : "#64748b"} />
                    <div style={{ fontSize: 11, fontWeight: 600, color: powertrain === "lead" ? "#3b82f6" : "#64748b", marginTop: 4 }}>Lead-Acid</div>
                  </div>
                  <div onClick={() => setPowertrain("gas")} style={ptStyle("gas")}>
                    <Fuel size={18} color={powertrain === "gas" ? "#f97316" : "#64748b"} />
                    <div style={{ fontSize: 11, fontWeight: 600, color: powertrain === "gas" ? "#f97316" : "#64748b", marginTop: 4 }}>Gas</div>
                  </div>
                </div>
              </div>

              {/* Serial + VIN */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, color: "#0f172a", display: "block", marginBottom: 6 }}>Serial # *</label>
                  <input type="text" value={serialNo} onChange={e => setSerialNo(e.target.value)} placeholder="Manufacturer serial" style={{ width: "100%", background: "#fff", border: "1px solid #e2e8f0", borderRadius: 10, padding: "10px 12px", color: "#0f172a", fontSize: 14, fontFamily: "monospace", boxSizing: "border-box" }} />
                </div>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, color: "#0f172a", display: "block", marginBottom: 6 }}>VIN</label>
                  <input type="text" value={vin} onChange={e => setVin(e.target.value)} placeholder="If applicable" style={{ width: "100%", background: "#fff", border: "1px solid #e2e8f0", borderRadius: 10, padding: "10px 12px", color: "#0f172a", fontSize: 14, fontFamily: "monospace", boxSizing: "border-box" }} />
                </div>
              </div>

              {/* Nickname */}
              <div style={{ marginBottom: 12 }}>
                <label style={{ fontSize: 12, fontWeight: 600, color: "#0f172a", display: "block", marginBottom: 6 }}>Cart Nickname</label>
                <input type="text" value={nickname} onChange={e => setNickname(e.target.value)} placeholder="e.g., Rental Cart #3" style={{ width: "100%", background: "#fff", border: "1px solid #e2e8f0", borderRadius: 10, padding: "10px 12px", color: "#0f172a", fontSize: 14, boxSizing: "border-box" }} />
              </div>

              {/* Photo Upload */}
              <div style={{ marginBottom: 12 }}>
                <label style={{ fontSize: 12, fontWeight: 600, color: "#0f172a", display: "block", marginBottom: 6 }}>Cart Photo</label>
                <div onClick={() => fileRef.current?.click()} style={{ background: "#fff", border: "2px dashed #cbd5e1", borderRadius: 12, padding: 20, textAlign: "center", cursor: "pointer", transition: "border-color 0.2s" }} onMouseOver={e => e.currentTarget.style.borderColor = "#3b82f6"} onMouseOut={e => e.currentTarget.style.borderColor = "#cbd5e1"}>
                  {photoUrl ? (
                    <img src={photoUrl} alt="Cart" style={{ maxWidth: "100%", maxHeight: 80, borderRadius: 6 }} />
                  ) : (
                    <>
                      <div style={{ width: 48, height: 48, background: "linear-gradient(135deg,#f1f5f9,#e2e8f0)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 8px" }}>
                        <Camera size={20} color="#475569" />
                      </div>
                      <div style={{ fontSize: 13, color: "#475569", fontWeight: 500 }}>Click to add photo</div>
                      <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 4 }}>Optional</div>
                    </>
                  )}
                  <input ref={fileRef} type="file" accept="image/*" style={{ display: "none" }} onChange={e => { const f = e.target.files?.[0]; if (f) setPhotoUrl(URL.createObjectURL(f)); }} />
                </div>
              </div>

              {/* Fleet Type (only for fleet installs) */}
              {installType === "fleet" && (
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, color: "#0f172a", display: "block", marginBottom: 8 }}>Fleet Cart Type *</label>
                  <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                    {[
                      { key: "rental", label: "Rental", icon: <Calendar size={18} color={fleetType==="rental"?"#2563eb":"#64748b"} /> },
                      { key: "demo",   label: "Demo",   icon: <Eye     size={18} color={fleetType==="demo"  ?"#2563eb":"#64748b"} /> },
                      { key: "shop",   label: "Shop",   icon: <Wrench  size={18} color={fleetType==="shop"  ?"#2563eb":"#64748b"} /> },
                      { key: "inventory", label: "Inventory", icon: <Package size={18} color={fleetType==="inventory"?"#2563eb":"#64748b"} /> },
                    ].map(ft => (
                      <div key={ft.key} onClick={() => setFleetType(ft.key as typeof fleetType)} style={fleetBtnStyle(ft.key)}>
                        <div style={{ marginBottom: 4 }}>{ft.icon}</div>
                        <div style={{ fontSize: 12, fontWeight: 600, color: fleetType === ft.key ? "#1e40af" : "#64748b" }}>{ft.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 4: Customer Info */}
          {step === 4 && installType === "customer" && (
            <div>
              <div style={{ textAlign: "center", marginBottom: 16 }}>
                <div style={{ fontSize: 20, fontWeight: 700, color: "#0f172a" }}>Customer Information</div>
                <div style={{ fontSize: 13, color: "#64748b", marginTop: 6 }}>Enter customer details</div>
              </div>

              <div style={{ marginBottom: 12 }}>
                <label style={{ fontSize: 12, fontWeight: 600, color: "#0f172a", display: "block", marginBottom: 6 }}>Customer Email *</label>
                <input type="email" value={custEmail} onChange={e => setCustEmail(e.target.value)} placeholder="customer@email.com" style={{ width: "100%", background: "#fff", border: "1px solid #e2e8f0", borderRadius: 10, padding: "10px 12px", color: "#0f172a", fontSize: 14, boxSizing: "border-box" }} />
                <div style={{ fontSize: 11, color: "#64748b", marginTop: 4 }}>Customer will receive app download link & instant access</div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginBottom: 12 }}>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, color: "#0f172a", display: "block", marginBottom: 6 }}>First Name *</label>
                  <input type="text" value={custFirst} onChange={e => setCustFirst(e.target.value)} placeholder="John" style={{ width: "100%", background: "#fff", border: "1px solid #e2e8f0", borderRadius: 10, padding: "10px 12px", color: "#0f172a", fontSize: 14, boxSizing: "border-box" }} />
                </div>
                <div>
                  <label style={{ fontSize: 12, fontWeight: 600, color: "#0f172a", display: "block", marginBottom: 6 }}>Last Name *</label>
                  <input type="text" value={custLast} onChange={e => setCustLast(e.target.value)} placeholder="Smith" style={{ width: "100%", background: "#fff", border: "1px solid #e2e8f0", borderRadius: 10, padding: "10px 12px", color: "#0f172a", fontSize: 14, boxSizing: "border-box" }} />
                </div>
              </div>

              <div style={{ marginBottom: 16 }}>
                <label style={{ fontSize: 12, fontWeight: 600, color: "#0f172a", display: "block", marginBottom: 6 }}>Phone</label>
                <input type="tel" value={custPhone} onChange={e => setCustPhone(e.target.value)} placeholder="(555) 123-4567" style={{ width: "100%", background: "#fff", border: "1px solid #e2e8f0", borderRadius: 10, padding: "10px 12px", color: "#0f172a", fontSize: 14, boxSizing: "border-box" }} />
                <div style={{ fontSize: 11, color: "#64748b", marginTop: 4 }}>For SMS alerts if they opt in</div>
              </div>

              {/* Info box */}
              <div style={{ background: "linear-gradient(135deg,#dcfce7,#bbf7d0)", borderRadius: 12, padding: 14, border: "1px solid #86efac" }}>
                <div style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
                  <div style={{ width: 32, height: 32, background: "linear-gradient(135deg,#22c55e,#16a34a)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    <Mail size={14} color="#fff" />
                  </div>
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 13, color: "#166534", marginBottom: 4 }}>What happens next?</div>
                    <div style={{ fontSize: 12, color: "#15803d", lineHeight: 1.5 }}>
                      Customer will receive an email to download the CartHawk app and complete their subscription setup. You'll earn 10% monthly once they activate.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: Success */}
          {step === 5 && (
            <div style={{ textAlign: "center", padding: "20px 0" }}>
              {/* Green check circle */}
              <div style={{ width: 90, height: 90, background: "linear-gradient(135deg,#22c55e,#16a34a)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 24px", boxShadow: "0 8px 32px rgba(34,197,94,0.35)" }}>
                <Check size={48} color="#fff" strokeWidth={3} />
              </div>
              <h2 style={{ fontSize: 26, fontWeight: 700, color: "#0f172a", margin: "0 0 8px" }}>Install Complete!</h2>
              <p style={{ fontSize: 14, color: "#64748b", margin: "0 0 24px" }}>
                {installType === "customer" ? `${custFirst} ${custLast} will receive an email shortly` : "Tracker is now active and ready to use"}
              </p>

              {/* Cart Info Card */}
              <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, padding: 18, textAlign: "left", marginBottom: 16, boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: 14, paddingBottom: 14, borderBottom: "1px solid #f1f5f9", marginBottom: 14 }}>
                  <div style={{ width: 50, height: 50, background: "linear-gradient(135deg,#dbeafe,#bfdbfe)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Car size={24} color="#2563eb" />
                  </div>
                  <div>
                    <div style={{ fontSize: 11, color: "#64748b" }}>Cart Installed</div>
                    <div style={{ fontSize: 16, fontWeight: 600, color: "#0f172a" }}>
                      {brand && model && year ? `${brand === "clubcar" ? "Club Car" : brand === "ezgo" ? "E-Z-GO" : brand} ${model} ${year}` : "Club Car Onward 2024"}
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                  <span style={{ fontSize: 13, color: "#64748b" }}>Device ID</span>
                  <span style={{ fontSize: 13, fontWeight: 500, color: "#0f172a", fontFamily: "monospace" }}>{selectedDevice || "CT-2024-00892"}</span>
                </div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ fontSize: 13, color: "#64748b" }}>Status</span>
                  <span style={{ fontSize: 12, fontWeight: 600, color: "#fff", background: "linear-gradient(135deg,#22c55e,#16a34a)", padding: "3px 10px", borderRadius: 20 }}>Active</span>
                </div>
              </div>

              {/* Fleet card */}
              {installType === "fleet" && (
                <div style={{ background: "linear-gradient(135deg,#dbeafe,#bfdbfe)", border: "1px solid #93c5fd", borderRadius: 16, padding: 16, textAlign: "left" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                    <div style={{ width: 36, height: 36, background: "linear-gradient(135deg,#3b82f6,#1d4ed8)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <Building2 size={18} color="#fff" />
                    </div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: "#1e40af" }}>Added to Your Fleet</div>
                      <div style={{ fontSize: 11, color: "#3b82f6" }}>Subscription billed to your account</div>
                    </div>
                  </div>
                  <div style={{ background: "rgba(255,255,255,0.6)", borderRadius: 10, padding: 12 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
                      <Lightbulb size={16} color="#b45309" />
                      <span style={{ fontSize: 12, fontWeight: 600, color: "#92400e" }}>Future Earnings Tip</span>
                    </div>
                    <div style={{ fontSize: 12, color: "#1e40af", lineHeight: 1.5 }}>
                      When you sell or transfer this cart to a customer, you'll earn <strong>10% recurring commission</strong> on their subscription!
                    </div>
                    <div style={{ display: "flex", gap: 6, marginTop: 10, flexWrap: "wrap" }}>
                      <span style={{ fontSize: 10, background: "rgba(34,197,94,0.15)", color: "#166534", padding: "4px 8px", borderRadius: 6, fontWeight: 500 }}>Basic: $2/mo</span>
                      <span style={{ fontSize: 10, background: "rgba(34,197,94,0.15)", color: "#166534", padding: "4px 8px", borderRadius: 6, fontWeight: 500 }}>+ Immobilizer: $2.50/mo</span>
                      <span style={{ fontSize: 10, background: "rgba(34,197,94,0.15)", color: "#166534", padding: "4px 8px", borderRadius: 6, fontWeight: 500 }}>Full: $3/mo</span>
                    </div>
                  </div>
                </div>
              )}

              {/* Customer cards */}
              {installType === "customer" && (
                <>
                  <div style={{ background: "linear-gradient(135deg,#dbeafe,#bfdbfe)", border: "1px solid #93c5fd", borderRadius: 16, padding: 16, textAlign: "left", marginBottom: 16 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                      <div style={{ width: 38, height: 38, background: "linear-gradient(135deg,#3b82f6,#1d4ed8)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center" }}>
                        <Mail size={16} color="#fff" />
                      </div>
                      <span style={{ fontSize: 14, fontWeight: 600, color: "#1e40af" }}>Customer Notified</span>
                    </div>
                    <div style={{ fontSize: 12, color: "#1e40af", lineHeight: 1.6 }}>An email has been sent with:</div>
                    {["App download link", "Instant cart access", "Your dealership contact info"].map(item => (
                      <div key={item} style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 6 }}>
                        <CheckCircle size={14} color="#1d4ed8" />
                        <span style={{ fontSize: 12, color: "#1e40af" }}>{item}</span>
                      </div>
                    ))}
                  </div>
                  <div style={{ background: "#fff", border: "1px solid #e2e8f0", borderRadius: 16, overflow: "hidden", textAlign: "left" }}>
                    <div style={{ padding: "14px 16px", borderBottom: "1px solid #f1f5f9", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                        <div style={{ width: 36, height: 36, background: "linear-gradient(135deg,#22c55e,#16a34a)", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center" }}>
                          <Coins size={18} color="#fff" />
                        </div>
                        <div>
                          <div style={{ fontSize: 11, color: "#64748b" }}>Your Commission</div>
                          <div style={{ fontSize: 15, fontWeight: 700, color: "#166534" }}>$2.00/month</div>
                        </div>
                      </div>
                      <span style={{ fontSize: 11, color: "#64748b", background: "#f1f5f9", padding: "4px 8px", borderRadius: 6 }}>10% of Basic</span>
                    </div>
                    <div style={{ padding: "14px 16px", background: "linear-gradient(135deg,#fef3c7,#fde68a)" }}>
                      <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 10 }}>
                        <TrendingUp size={16} color="#b45309" />
                        <span style={{ fontSize: 13, fontWeight: 600, color: "#92400e" }}>Boost Your Earnings</span>
                      </div>
                      <div style={{ fontSize: 12, color: "#78350f", lineHeight: 1.5, marginBottom: 12 }}>Recommend premium features to earn more!</div>
                      <div style={{ display: "flex", gap: 8 }}>
                        <div style={{ flex: 1, background: "rgba(255,255,255,0.7)", borderRadius: 8, padding: 10, textAlign: "center" }}>
                          <div style={{ fontSize: 10, color: "#92400e", marginBottom: 2 }}>+ Immobilizer</div>
                          <div style={{ fontSize: 14, fontWeight: 700, color: "#78350f" }}>+$0.50/mo</div>
                        </div>
                        <div style={{ flex: 1, background: "rgba(255,255,255,0.7)", borderRadius: 8, padding: 10, textAlign: "center" }}>
                          <div style={{ fontSize: 10, color: "#92400e", marginBottom: 2 }}>+ Full Package</div>
                          <div style={{ fontSize: 14, fontWeight: 700, color: "#78350f" }}>+$1.00/mo</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div style={{ padding: "16px 24px", background: "#fff", borderTop: "1px solid #e2e8f0", display: "flex", justifyContent: step === 5 ? "flex-start" : "space-between", alignItems: "center" }}>
          {step > 1 && step < 5 && (
            <button onClick={back} style={{ background: "#f1f5f9", border: "none", color: "#475569", padding: "10px 16px", borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
              <ArrowLeft size={16} /> Back
            </button>
          )}
          <div style={{ display: "flex", gap: 8 }}>
            {step < 5 ? (
              <>
                <button onClick={handleClose} style={{ background: "#f1f5f9", border: "none", color: "#475569", padding: "10px 20px", borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: "pointer" }}>Cancel</button>
                <button onClick={next} style={{ background: "linear-gradient(135deg,#22c55e,#16a34a)", border: "none", color: "#fff", padding: "10px 20px", borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, boxShadow: "0 4px 12px rgba(34,197,94,0.25)" }}>
                  {step === 3 && installType === "customer" ? "Next" : step === 3 || step === 4 ? "Install" : "Next"} <ArrowRight size={16} />
                </button>
              </>
            ) : (
              <>
                <button onClick={handleClose} style={{ background: "#f1f5f9", border: "none", color: "#475569", padding: "10px 20px", borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: "pointer" }}>Close</button>
                <button onClick={() => { setStep(1); setInstallType("fleet"); setDeviceId(""); setSelectedDevice("CT-2024-00892"); setInventoryFilter(""); setBrand(""); setModel(""); setYear(""); setColor(""); setPowertrain("lithium"); setSerialNo(""); setVin(""); setNickname(""); setFleetType("rental"); setPhotoUrl(""); setCustomBrand(""); setShowCustomBrand(false); setCustomModel(""); setShowCustomModel(false); setCustomYear(""); setShowCustomYear(false); setCustEmail(""); setCustFirst(""); setCustLast(""); setCustPhone(""); }} style={{ background: "linear-gradient(135deg,#22c55e,#16a34a)", border: "none", color: "#fff", padding: "10px 20px", borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 6, boxShadow: "0 4px 12px rgba(34,197,94,0.25)" }}>
                  <Plus size={16} /> Install Another
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
