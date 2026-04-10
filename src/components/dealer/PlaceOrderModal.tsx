"use client";
import { useState, useEffect } from "react";

interface Props { onClose: () => void; }

const QTY_OPTIONS = [
  { value: 10,  label: "10 units - $700",                   price: 700,  savings: null },
  { value: 25,  label: "25 units - $1,500 (SAVE $250)",     price: 1500, savings: 250  },
  { value: 50,  label: "50 units - $3,000 (SAVE $500)",     price: 3000, savings: 500  },
  { value: 100, label: "100 units - $5,000 (SAVE $2,000)",  price: 5000, savings: 2000 },
];

const SHIPPING_OPTIONS = [
  { label: "Standard (5-7 business days) - Free",    extra: 0  },
  { label: "Expedited (2-3 business days) - $25",    extra: 25 },
  { label: "Overnight - $75",                        extra: 75 },
];

export default function PlaceOrderModal({ onClose }: Props) {
  const [qtyIdx, setQtyIdx] = useState(1); // 25 units selected by default
  const [shippingIdx, setShippingIdx] = useState(0);

  const qty = QTY_OPTIONS[qtyIdx];
  const ship = SHIPPING_OPTIONS[shippingIdx];
  const total = qty.price + ship.extra;

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [onClose]);

  const submitOrder = () => {
    onClose();
    alert(`Order Confirmed!\n\nYour order for ${qty.value} tracker units has been placed.\n\nOrder #ORD-2024-157\nEstimated delivery: Dec 28, 2024`);
  };

  return (
    <div
      className="modal-overlay active"
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="modal">
        <div className="modal-header">
          <h3 className="modal-title">📦 Place Order</h3>
          <button className="modal-close" onClick={onClose}>&times;</button>
        </div>

        <div className="modal-body">
          <div className="form-section">
            <div className="form-section-title">Order Details</div>

            <div className="form-group">
              <label className="form-label">Quantity</label>
              <select
                className="form-input"
                value={qtyIdx}
                onChange={e => setQtyIdx(Number(e.target.value))}
              >
                {QTY_OPTIONS.map((o, i) => (
                  <option key={o.value} value={i}>{o.label}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Shipping Address</label>
              <input
                type="text"
                className="form-input"
                defaultValue="Sunshine Golf Carts, 1234 Commerce Dr, Tampa, FL 33601"
              />
            </div>

            <div className="form-group">
              <label className="form-label">Shipping Speed</label>
              <select
                className="form-input"
                value={shippingIdx}
                onChange={e => setShippingIdx(Number(e.target.value))}
              >
                {SHIPPING_OPTIONS.map((o, i) => (
                  <option key={i} value={i}>{o.label}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Order Summary */}
          <div style={{ background: "var(--bg-elevated)", border: "1px solid var(--border)", borderRadius: 8, padding: 16, marginTop: 16 }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <span style={{ color: "var(--text-muted)" }}>Subtotal ({qty.value} units)</span>
              <span style={{ color: "var(--text-primary)" }}>${qty.price.toLocaleString()}.00</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8 }}>
              <span style={{ color: "var(--text-muted)" }}>Shipping</span>
              <span style={{ color: ship.extra === 0 ? "#4ade80" : "var(--text-primary)" }}>
                {ship.extra === 0 ? "Free" : `$${ship.extra}`}
              </span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", paddingTop: 8, borderTop: "1px solid var(--border)", fontWeight: 600 }}>
              <span style={{ color: "var(--text-primary)" }}>Total</span>
              <span style={{ color: "#4ade80" }}>${total.toLocaleString()}.00</span>
            </div>
          </div>

          <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 12 }}>
            💳 Payment will be charged to your account ending in •••• 8842
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn btn-primary" onClick={submitOrder}>Confirm Order</button>
        </div>
      </div>
    </div>
  );
}
