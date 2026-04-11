"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import dynamic from "next/dynamic";
import { PlayCircle, ArrowLeft, Download, Rewind, FastForward, Play, Pause } from "lucide-react";
import type { Trip } from "./TripHistoryModal";

const TripReplayMap = dynamic(() => import("./TripReplayMap"), { ssr: false });

interface Props {
  trip: Trip;
  onClose: () => void;
  onBackToHistory: () => void;
}

const SIM_DURATION = 20;

export default function TripReplayModal({ trip, onClose, onBackToHistory }: Props) {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const [speed, setSpeed] = useState(1);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const simSpeed = useCallback(() => {
    const p = progress / 100;
    if (p < 0.15) return Math.round((p / 0.15) * trip.avgSpeed);
    if (p < 0.5)  return trip.avgSpeed + Math.round(((p - 0.15) / 0.35) * (trip.maxSpeed - trip.avgSpeed));
    if (p < 0.85) return trip.maxSpeed - Math.round(((p - 0.5) / 0.35) * (trip.maxSpeed - trip.avgSpeed));
    return Math.round(((1 - p) / 0.15) * trip.avgSpeed);
  }, [progress, trip]);

  useEffect(() => {
    if (playing) {
      intervalRef.current = setInterval(() => {
        setProgress(p => { if (p >= 100) { setPlaying(false); return 100; } return Math.min(p + (100 / SIM_DURATION) * 0.1 * speed, 100); });
        setElapsed(e => Math.min(e + 0.1 * speed, SIM_DURATION));
      }, 100);
    } else {
      if (intervalRef.current) clearInterval(intervalRef.current);
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [playing, speed]);

  const skip = (secs: number) => {
    const delta = (secs / SIM_DURATION) * 100;
    setProgress(p => Math.max(0, Math.min(100, p + delta)));
    setElapsed(e => Math.max(0, Math.min(SIM_DURATION, e + secs)));
  };

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, "0")}`;
  };

  return (
    <>
      <style>{`
        @keyframes trFadeIn {
          from { opacity: 0; transform: scale(0.97) translateY(8px); }
          to   { opacity: 1; transform: scale(1)    translateY(0); }
        }
        .tr-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.7);
          z-index: 100006;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-main, 'Inter', system-ui, sans-serif);
        }
        .tr-modal {
          box-sizing: border-box;
          width: calc(100vw - 1020px);
          min-width: 520px;
          max-width: 900px;
          height: 676px;
          background: var(--bg-card);
          border: 1px solid var(--border);
          box-shadow: 0px 25px 50px rgba(0, 0, 0, 0.45);
          border-radius: 20px;
          overflow: hidden;
          animation: trFadeIn 0.2s ease;
          display: flex;
          flex-direction: column;
        }
        /* Header */
        .tr-header {
          height: 77px;
          border-bottom: 1px solid var(--border);
          display: flex;
          align-items: center;
          padding: 0 24px;
          justify-content: space-between;
          flex-shrink: 0;
        }
        .tr-header-left { display: flex; align-items: center; gap: 6px; }
        .tr-header-title { font-weight: 600; font-size: 18px; color: var(--text-primary); }
        .tr-time-badge {
          background: #16a34a;
          border-radius: 6px;
          padding: 4px 10px;
          font-weight: 500;
          font-size: 12px;
          color: #fff;
          margin-left: 6px;
          white-space: nowrap;
        }
        .tr-close-btn {
          width: 36px; height: 36px;
          background: var(--bg-elevated);
          border: 1px solid var(--border);
          border-radius: 8px;
          cursor: pointer;
          font-size: 18px;
          color: var(--text-secondary);
          display: flex; align-items: center; justify-content: center;
          transition: background 0.15s;
          flex-shrink: 0;
        }
        .tr-close-btn:hover { background: var(--bg-card-hover); color: var(--text-primary); }
        /* Map area */
        .tr-map-area {
          height: 320px;
          position: relative;
          background: var(--bg-elevated);
          flex-shrink: 0;
        }
        .tr-map-inner { position: absolute; inset: 0; z-index: 1; }
        /* Trip info overlay */
        .tr-info-overlay {
          position: absolute;
          top: 12px; left: 12px; right: 12px;
          display: flex;
          gap: 8px;
          z-index: 1000;
          pointer-events: none;
        }
        .tr-loc-pill {
          flex: 1;
          background: var(--bg-overlay, rgba(21,28,39,0.95));
          backdrop-filter: blur(8px);
          border: 1px solid var(--border);
          box-shadow: 0 2px 8px rgba(0,0,0,0.25);
          border-radius: 10px;
          padding: 10px 12px;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .tr-loc-icon {
          width: 24px; height: 24px;
          border-radius: 6px;
          display: flex; align-items: center; justify-content: center;
          flex-shrink: 0;
        }
        .tr-loc-icon.green { background: rgba(22,163,74,0.2); }
        .tr-loc-icon.blue  { background: rgba(37,99,235,0.2); }
        .tr-loc-sub  { font-size: 10px; color: var(--text-muted); }
        .tr-loc-name { font-size: 12px; font-weight: 600; color: var(--text-primary); }
        /* Zoom controls */
        .tr-zoom {
          position: absolute;
          top: 70px; right: 12px;
          display: flex; flex-direction: column; gap: 4px;
          z-index: 1000;
        }
        .tr-zoom-btn {
          width: 32px; height: 32px;
          background: var(--bg-overlay, rgba(21,28,39,0.95));
          border: 1px solid var(--border);
          box-shadow: 0 2px 8px rgba(0,0,0,0.2);
          border-radius: 6px;
          color: var(--text-primary);
          font-size: 16px;
          cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          padding: 0;
          transition: background 0.15s;
        }
        .tr-zoom-btn:hover { background: var(--bg-elevated); }
        /* Speed + progress pill */
        .tr-speed-pill {
          position: absolute;
          bottom: 12px; left: 12px;
          background: var(--bg-overlay, rgba(21,28,39,0.95));
          backdrop-filter: blur(8px);
          border: 1px solid var(--border);
          box-shadow: 0 2px 8px rgba(0,0,0,0.2);
          border-radius: 10px;
          padding: 8px 14px;
          z-index: 1000;
          display: flex;
          align-items: center;
          gap: 10px;
        }
        .tr-speed-value { font-size: 20px; font-weight: 700; color: var(--text-primary); line-height: 1.1; }
        .tr-speed-label { font-size: 10px; color: var(--text-muted); }
        .tr-divider-v   { width: 1px; height: 30px; background: var(--border); }
        .tr-progress-label { font-size: 14px; font-weight: 600; color: #3b82f6; }
        /* Playback controls */
        .tr-playback {
          padding: 16px 20px;
          background: var(--bg-card);
          border-top: 1px solid var(--border);
          flex-shrink: 0;
        }
        .tr-progress-row { margin-bottom: 16px; }
        .tr-progress-times {
          display: flex;
          justify-content: space-between;
          margin-bottom: 6px;
          font-size: 11px;
          color: var(--text-muted);
        }
        .tr-progress-track {
          position: relative;
          height: 8px;
          background: var(--bg-elevated);
          border-radius: 4px;
          cursor: pointer;
        }
        .tr-progress-fill {
          position: absolute;
          left: 0; top: 0; height: 100%;
          background: linear-gradient(90deg, #3b82f6, #2563eb);
          border-radius: 4px;
          transition: width 0.1s;
        }
        .tr-scrubber {
          position: absolute;
          top: 50%;
          transform: translate(-50%, -50%);
          width: 16px; height: 16px;
          background: var(--bg-card);
          border: 2px solid #3b82f6;
          border-radius: 50%;
          box-shadow: 0 2px 6px rgba(0,0,0,0.3);
          cursor: grab;
          z-index: 2;
        }
        .tr-controls-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
        }
        .tr-skip-btn {
          width: 40px; height: 40px;
          background: var(--bg-elevated);
          border: 1px solid var(--border);
          border-radius: 10px;
          cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          color: var(--text-secondary);
          transition: background 0.15s;
        }
        .tr-skip-btn:hover { background: var(--bg-card-hover); }
        .tr-play-btn {
          width: 56px; height: 56px;
          background: linear-gradient(135deg, #3b82f6, #2563eb);
          box-shadow: 0 4px 12px rgba(59,130,246,0.35);
          border: none;
          border-radius: 50%;
          cursor: pointer;
          display: flex; align-items: center; justify-content: center;
          color: #fff;
          transition: opacity 0.15s;
        }
        .tr-play-btn:hover { opacity: 0.88; }
        .tr-speed-label-text { font-size: 12px; color: var(--text-muted); }
        .tr-speed-select {
          padding: 6px 10px;
          background: var(--bg-elevated);
          border: 1px solid var(--border);
          border-radius: 6px;
          font-size: 12px;
          color: var(--text-primary);
          cursor: pointer;
          font-family: inherit;
        }
        /* Trip Stats */
        .tr-stats-row {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1px;
          background: var(--border);
          border-top: 1px solid var(--border);
          flex-shrink: 0;
        }
        .tr-stat-cell {
          background: var(--bg-card);
          padding: 14px;
          text-align: center;
        }
        .tr-stat-cell-value { font-size: 20px; font-weight: 700; color: var(--text-primary); line-height: 1.2; }
        .tr-stat-cell-label { font-size: 11px; color: var(--text-muted); margin-top: 2px; }
        /* Footer */
        .tr-footer {
          height: 77px;
          border-top: 1px solid var(--border);
          display: flex;
          align-items: center;
          justify-content: flex-end;
          padding: 0 24px;
          gap: 12px;
          flex-shrink: 0;
        }
        .tr-back-btn {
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
          display: flex; align-items: center; gap: 8px;
          font-family: inherit;
          transition: opacity 0.15s;
        }
        .tr-back-btn:hover { opacity: 0.8; }
        .tr-export-btn {
          height: 44px;
          padding: 0 20px 0 16px;
          background: linear-gradient(104.73deg, #15803d 0%, #16a34a 50%, #22c55e 100%);
          box-shadow: 0px 2px 8px rgba(22,163,74,0.25);
          border-radius: 100px;
          border: none;
          font-weight: 600;
          font-size: 13.8px;
          color: #ffffff;
          cursor: pointer;
          display: flex; align-items: center; gap: 8px;
          font-family: inherit;
          transition: opacity 0.15s;
        }
        .tr-export-btn:hover { opacity: 0.88; }
      `}</style>

      <div className="tr-backdrop" onClick={onClose}>
        <div className="tr-modal" onClick={e => e.stopPropagation()}>

          {/* Header */}
          <div className="tr-header">
            <div className="tr-header-left">
              <PlayCircle size={20} color="#3b82f6" />
              <span className="tr-header-title">Trip Replay</span>
              <span className="tr-time-badge">{trip.startTime} - {trip.endTime}</span>
            </div>
            <button className="tr-close-btn" onClick={onClose}>&times;</button>
          </div>

          {/* Map */}
          <div className="tr-map-area">
            <div className="tr-map-inner">
              <TripReplayMap progress={progress} fromLabel={trip.from} toLabel={trip.to} />
            </div>

            {/* Start / End overlays */}
            <div className="tr-info-overlay">
              <div className="tr-loc-pill">
                <div className="tr-loc-icon green">
                  <Play size={12} color="#16a34a" />
                </div>
                <div>
                  <div className="tr-loc-sub">Start</div>
                  <div className="tr-loc-name">{trip.from}</div>
                </div>
              </div>
              <div className="tr-loc-pill">
                <div className="tr-loc-icon blue">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#60a5fa" strokeWidth="2">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <div>
                  <div className="tr-loc-sub">End</div>
                  <div className="tr-loc-name">{trip.to}</div>
                </div>
              </div>
            </div>

            {/* Zoom */}
            <div className="tr-zoom">
              <button className="tr-zoom-btn">+</button>
              <button className="tr-zoom-btn">−</button>
            </div>

            {/* Speed + progress */}
            <div className="tr-speed-pill">
              <div>
                <div className="tr-speed-label">Speed</div>
                <div className="tr-speed-value">
                  {simSpeed()} <span style={{ fontSize: 12, color: "var(--text-muted)", fontWeight: 400 }}>mph</span>
                </div>
              </div>
              <div className="tr-divider-v" />
              <div>
                <div className="tr-speed-label">Progress</div>
                <div className="tr-progress-label">{Math.round(progress)}%</div>
              </div>
            </div>
          </div>

          {/* Playback Controls */}
          <div className="tr-playback">
            <div className="tr-progress-row">
              <div className="tr-progress-times">
                <span>{formatTime(elapsed)}</span>
                <span>{formatTime(SIM_DURATION)}</span>
              </div>
              <div
                className="tr-progress-track"
                onClick={e => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  const pct = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                  setProgress(pct * 100);
                  setElapsed(pct * SIM_DURATION);
                }}
              >
                <div className="tr-progress-fill" style={{ width: `${progress}%` }} />
                <div className="tr-scrubber" style={{ left: `${progress}%` }} />
              </div>
            </div>

            <div className="tr-controls-row">
              <button className="tr-skip-btn" onClick={() => skip(-10)}>
                <Rewind size={18} />
              </button>
              <button
                className="tr-play-btn"
                onClick={() => {
                  if (progress >= 100) { setProgress(0); setElapsed(0); }
                  setPlaying(p => !p);
                }}
              >
                {playing ? <Pause size={24} /> : <Play size={24} style={{ marginLeft: 2 }} />}
              </button>
              <button className="tr-skip-btn" onClick={() => skip(10)}>
                <FastForward size={18} />
              </button>
              <div className="tr-divider-v" style={{ margin: "0 8px" }} />
              <span className="tr-speed-label-text">Speed:</span>
              <select
                className="tr-speed-select"
                value={speed}
                onChange={e => setSpeed(Number(e.target.value))}
              >
                <option value={0.5}>0.5x</option>
                <option value={1}>1x</option>
                <option value={2}>2x</option>
                <option value={4}>4x</option>
              </select>
            </div>
          </div>

          {/* Trip Stats */}
          <div className="tr-stats-row">
            {[
              { value: `${trip.distance}`, label: "Miles" },
              { value: trip.duration, label: "Duration" },
              { value: `${trip.avgSpeed}`, label: "Avg MPH" },
              { value: `${trip.maxSpeed}`, label: "Max MPH" },
            ].map((s, i) => (
              <div key={i} className="tr-stat-cell">
                <div className="tr-stat-cell-value">{s.value}</div>
                <div className="tr-stat-cell-label">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Footer */}
          <div className="tr-footer">
            <button className="tr-back-btn" onClick={onBackToHistory}>
              <ArrowLeft size={18} />
              Back to History
            </button>
            <button className="tr-export-btn">
              <Download size={18} />
              Export Report
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
