"use client";
import { Moon, Sun, X } from "lucide-react";
import { useTheme, AccentColor } from "@/context/ThemeContext";

interface ThemePanelProps {
  onClose: () => void;
}

const ACCENTS: { key: AccentColor; label: string; className: string }[] = [
  { key: "emerald", label: "Emerald", className: "swatch-emerald" },
  { key: "blue",    label: "Blue",    className: "swatch-blue"    },
  { key: "teal",    label: "Teal",    className: "swatch-teal"    },
  { key: "coral",   label: "Coral",   className: "swatch-coral"   },
  { key: "purple",  label: "Purple",  className: "swatch-purple"  },
  { key: "gold",    label: "Gold",    className: "swatch-gold"    },
];

export default function ThemePanel({ onClose }: ThemePanelProps) {
  const { mode, accent, setMode, setAccent } = useTheme();

  return (
    <div className="theme-panel-overlay" onClick={onClose}>
      <div className="theme-panel" onClick={e => e.stopPropagation()}>
        <div className="theme-panel-header">
          <span className="theme-panel-title">Appearance</span>
          <button className="theme-panel-close" onClick={onClose}>
            <X size={14} />
          </button>
        </div>
        <div className="theme-panel-body">
          <div className="theme-section-label">Mode</div>
          <div className="mode-toggle-row">
            <button
              className={`mode-btn ${mode === "dark" ? "active" : ""}`}
              onClick={() => setMode("dark")}
            >
              <Moon size={18} />
              <span>Dark</span>
            </button>
            <button
              className={`mode-btn ${mode === "light" ? "active" : ""}`}
              onClick={() => setMode("light")}
            >
              <Sun size={18} />
              <span>Light</span>
            </button>
          </div>

          <div className="theme-section-label" style={{ marginBottom: 10 }}>Accent Color</div>
          <div className="color-swatches">
            {ACCENTS.map(({ key, label, className }) => (
              <div
                key={key}
                className={`color-swatch ${className} ${accent === key ? "active" : ""}`}
                title={label}
                onClick={() => setAccent(key)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
