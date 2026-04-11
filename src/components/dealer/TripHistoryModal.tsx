"use client";
import { useState } from "react";
import { History, Download, ArrowLeft } from "lucide-react";
import TripReplayModal from "./TripReplayModal";

export interface Trip {
  id: number;
  startTime: string;
  endTime: string;
  from: string;
  to: string;
  distance: number;
  duration: string;
  avgSpeed: number;
  maxSpeed: number;
  distanceVariant: "green" | "blue";
}

const TRIPS: Trip[] = [
  { id: 1, startTime: "2:34 PM", endTime: "3:15 PM", from: "Showroom - Bay 3", to: "Demo Area North", distance: 2.3, duration: "41 min", avgSpeed: 14, maxSpeed: 19, distanceVariant: "green" },
  { id: 2, startTime: "11:20 AM", endTime: "11:45 AM", from: "Front Lot", to: "Bay 3", distance: 0.8, duration: "25 min", avgSpeed: 8, maxSpeed: 12, distanceVariant: "green" },
  { id: 3, startTime: "9:00 AM", endTime: "11:15 AM", from: "Dealership", to: "Country Club", distance: 8.7, duration: "2h 15m", avgSpeed: 16, maxSpeed: 23, distanceVariant: "blue" },
  { id: 4, startTime: "8:30 AM", endTime: "8:45 AM", from: "Charging Station", to: "Dealership", distance: 0.2, duration: "15 min", avgSpeed: 5, maxSpeed: 8, distanceVariant: "green" },
];

const DATE_FILTERS = ["Today", "Yesterday", "Last 7 Days", "This Month"];

interface Props {
  cartName: string;
  onClose: () => void;
  onBackToTracking: () => void;
}

export default function TripHistoryModal({ cartName, onClose, onBackToTracking }: Props) {
  const [activeFilter, setActiveFilter] = useState("Today");
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
  const [replayTrip, setReplayTrip] = useState<Trip | null>(null);

  return (
    <>
      <style>{`
        @keyframes thFadeIn {
          from { opacity: 0; transform: scale(0.97) translateY(8px); }
          to   { opacity: 1; transform: scale(1)    translateY(0); }
        }
        .th-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.6);
          z-index: 100004;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-main, 'Inter', system-ui, sans-serif);
        }
        .th-modal {
          box-sizing: border-box;
          width: calc(100vw - 920px);
          min-width: 560px;
          max-width: 880px;
          height: 598px;
          background: var(--bg-card);
          border: 1px solid var(--border);
          box-shadow: 0px 25px 50px rgba(0, 0, 0, 0.45);
          border-radius: 20px;
          overflow: hidden;
          animation: thFadeIn 0.2s ease;
          display: flex;
          flex-direction: column;
        }
        /* ── Header ── */
        .th-header {
          height: 77px;
          border-bottom: 1px solid var(--border);
          display: flex;
          align-items: center;
          padding: 0 24px;
          justify-content: space-between;
          flex-shrink: 0;
        }
        .th-header-left {
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .th-header-title {
          font-weight: 600;
          font-size: 18px;
          line-height: 22px;
          color: var(--text-primary);
          white-space: nowrap;
        }
        .th-cart-badge {
          background: #16a34a;
          border-radius: 6px;
          padding: 4px 10px;
          font-weight: 500;
          font-size: 12px;
          line-height: 15px;
          color: #fff;
          white-space: nowrap;
          margin-left: 6px;
        }
        .th-close-btn {
          width: 36px;
          height: 36px;
          background: var(--bg-elevated);
          border: 1px solid var(--border);
          border-radius: 8px;
          cursor: pointer;
          font-size: 18px;
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          transition: background 0.15s;
          line-height: 1;
        }
        .th-close-btn:hover { background: var(--bg-card-hover); color: var(--text-primary); }
        /* ── Body ── */
        .th-body {
          padding: 25px 25px 0;
          flex: 1;
          display: flex;
          flex-direction: column;
          overflow: hidden;
        }
        /* ── Date Filter ── */
        .th-filter-row {
          height: 37px;
          display: flex;
          gap: 6px;
          align-items: center;
          margin-bottom: 16px;
          flex-shrink: 0;
        }
        .th-filter-btn {
          height: 37px;
          padding: 0 16px;
          border-radius: 6px;
          font-size: 11px;
          font-weight: 500;
          cursor: pointer;
          border: 1px solid var(--border);
          font-family: inherit;
          white-space: nowrap;
          transition: all 0.15s;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .th-filter-btn.active {
          background: var(--accent, #3b82f6);
          color: #ffffff;
          border-color: var(--accent, #3b82f6);
        }
        .th-filter-btn:not(.active) {
          background: var(--bg-elevated);
          color: var(--text-muted);
        }
        .th-filter-btn:not(.active):hover {
          background: var(--bg-card-hover);
          color: var(--text-primary);
        }
        .th-export-btn {
          margin-left: auto;
          height: 37px;
          padding: 0 14px;
          border-radius: 6px;
          font-size: 12px;
          font-weight: 500;
          cursor: pointer;
          background: var(--bg-elevated);
          border: 1px solid var(--border);
          color: var(--text-muted);
          display: flex;
          align-items: center;
          gap: 6px;
          font-family: inherit;
          transition: all 0.15s;
        }
        .th-export-btn:hover { background: var(--bg-card-hover); color: var(--text-primary); }
        /* ── Summary Stats ── */
        .th-stats-row {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 0;
          height: 69px;
          margin-bottom: 16px;
          flex-shrink: 0;
        }
        .th-stat-card {
          border: 1px solid var(--border);
          border-radius: 12px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          margin: 0 3px;
          background: var(--bg-elevated);
        }
        .th-stat-card:first-child { margin-left: 0; }
        .th-stat-card:last-child  { margin-right: 0; }
        .th-stat-value {
          font-weight: 700;
          font-size: 24px;
          line-height: 29px;
          color: var(--text-primary);
          text-align: center;
        }
        .th-stat-label {
          font-size: 11px;
          color: var(--text-muted);
          margin-top: 2px;
          text-align: center;
        }
        /* ── Trip Table ── */
        .th-table-wrap {
          border: 1px solid var(--border);
          border-radius: 12px;
          overflow: hidden;
          flex: 1;
          display: flex;
          flex-direction: column;
          min-height: 0;
        }
        .th-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 13px;
        }
        .th-table thead tr {
          border-bottom: 1px solid var(--border);
          background: var(--bg-elevated);
        }
        .th-table th {
          padding: 10px 12px;
          text-align: left;
          font-weight: 600;
          font-size: 11px;
          line-height: 13px;
          color: var(--text-muted);
          white-space: nowrap;
        }
        .th-table th.right { text-align: right; }
        .th-table tbody tr {
          border-bottom: 1px solid var(--border);
          cursor: pointer;
          transition: background 0.1s;
        }
        .th-table tbody tr:last-child { border-bottom: none; }
        .th-table td {
          padding: 12px;
          color: var(--text-primary);
          font-size: 13px;
          vertical-align: middle;
        }
        .th-table td.right { text-align: right; }
        .th-time-main { font-weight: 500; font-size: 13px; color: var(--text-primary); }
        .th-time-end  { font-size: 11px; color: var(--text-muted); margin-top: 2px; }
        .th-dist-badge {
          display: inline-block;
          padding: 2px 8px;
          border-radius: 10px;
          font-weight: 500;
          font-size: 11px;
        }
        .th-dist-badge.green { background: rgba(16,185,129,0.15); color: #10b981; }
        .th-dist-badge.blue  { background: rgba(59,130,246,0.15);  color: #60a5fa; }
        /* ── Footer ── */
        .th-footer {
          height: 77px;
          border-top: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: flex-end;
          padding: 0 24px;
          gap: 12px;
          flex-shrink: 0;
        }
        .th-back-btn {
          box-sizing: border-box;
          height: 44px;
          padding: 0 20px 0 16px;
          background: var(--bg-elevated);
          border: 1px solid var(--border);
          box-shadow: 0px 1px 3px rgba(0,0,0,0.2);
          border-radius: 100px;
          font-weight: 600;
          font-size: 13.9px;
          color: var(--text-primary);
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          font-family: inherit;
          transition: opacity 0.15s;
        }
        .th-back-btn:hover { opacity: 0.8; }
        .th-close-footer-btn {
          height: 44px;
          padding: 0 24px;
          background: linear-gradient(117.06deg, #15803d 0%, #16a34a 50%, #22c55e 100%);
          box-shadow: 0px 2px 8px rgba(22, 163, 74, 0.25);
          border-radius: 100px;
          border: none;
          font-weight: 600;
          font-size: 13.9px;
          color: #ffffff;
          cursor: pointer;
          font-family: inherit;
          transition: opacity 0.15s;
        }
        .th-close-footer-btn:hover { opacity: 0.88; }
      `}</style>

      <div className="th-backdrop" onClick={onClose}>
        <div className="th-modal" onClick={e => e.stopPropagation()}>

          {/* ── Header ── */}
          <div className="th-header">
            <div className="th-header-left">
              <History size={20} color="var(--text-primary)" />
              <span className="th-header-title">Trip History</span>
              <span className="th-cart-badge">{cartName}</span>
            </div>
            <button className="th-close-btn" onClick={onClose}>&times;</button>
          </div>

          {/* ── Body ── */}
          <div className="th-body">

            {/* Date Filter */}
            <div className="th-filter-row">
              {DATE_FILTERS.map(f => (
                <button
                  key={f}
                  className={`th-filter-btn${activeFilter === f ? " active" : ""}`}
                  onClick={() => setActiveFilter(f)}
                >
                  {f}
                </button>
              ))}
              <button className="th-export-btn">
                <Download size={14} />
                Export
              </button>
            </div>

            {/* Summary Stats */}
            <div className="th-stats-row">
              {[
                { value: "8", label: "Trips Today" },
                { value: "18.6", label: "Miles" },
                { value: "4h 32m", label: "Active Time" },
                { value: "14", label: "Avg mph" },
              ].map((s, i) => (
                <div key={i} className="th-stat-card">
                  <div className="th-stat-value">{s.value}</div>
                  <div className="th-stat-label">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Trip List */}
            <div className="th-table-wrap">
              <table className="th-table">
                <thead>
                  <tr>
                    <th>TIME</th>
                    <th>FROM</th>
                    <th>TO</th>
                    <th className="right">DISTANCE</th>
                    <th className="right">DURATION</th>
                  </tr>
                </thead>
                <tbody>
                  {TRIPS.map(trip => (
                    <tr
                      key={trip.id}
                      style={{ background: hoveredRow === trip.id ? "var(--bg-elevated)" : "transparent" }}
                      onMouseEnter={() => setHoveredRow(trip.id)}
                      onMouseLeave={() => setHoveredRow(null)}
                      onClick={() => setReplayTrip(trip)}
                    >
                      <td>
                        <div className="th-time-main">{trip.startTime}</div>
                        <div className="th-time-end">{trip.endTime}</div>
                      </td>
                      <td>{trip.from}</td>
                      <td>{trip.to}</td>
                      <td className="right">
                        <span className={`th-dist-badge ${trip.distanceVariant}`}>
                          {trip.distance} mi
                        </span>
                      </td>
                      <td className="right" style={{ color: "var(--text-muted)" }}>{trip.duration}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* ── Footer ── */}
          <div className="th-footer">
            <button className="th-back-btn" onClick={onBackToTracking}>
              <ArrowLeft size={18} />
              Back to Tracking
            </button>
            <button className="th-close-footer-btn" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
      </div>

      {/* Trip Replay */}
      {replayTrip && (
        <TripReplayModal
          trip={replayTrip}
          onClose={() => setReplayTrip(null)}
          onBackToHistory={() => setReplayTrip(null)}
        />
      )}
    </>
  );
}
