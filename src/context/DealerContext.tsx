"use client";
import React, { createContext, useContext, useState } from "react";

export type DealerSection =
  | "dashboard"
  | "fleet"
  | "activity-log"
  | "team-analytics"
  | "earnings"
  | "service"
  | "faults"
  | "inventory"
  | "promotions"
  | "ai-revenue"
  | "settings"
  | "training"
  | "support";

interface DealerContextType {
  activeSection: DealerSection;
  setSection: (s: DealerSection) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (v: boolean) => void;
  settingsTab: string;
  setSettingsTab: (tab: string) => void;
}

const DealerContext = createContext<DealerContextType | null>(null);

export function DealerProvider({ children }: { children: React.ReactNode }) {
  const [activeSection, setActiveSection] = useState<DealerSection>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [settingsTab, setSettingsTab] = useState("profile");

  const setSection = (s: DealerSection) => {
    setActiveSection(s);
    setSidebarOpen(false);
  };

  return (
    <DealerContext.Provider value={{ activeSection, setSection, sidebarOpen, setSidebarOpen, settingsTab, setSettingsTab }}>
      {children}
    </DealerContext.Provider>
  );
}

export function useDealer() {
  const ctx = useContext(DealerContext);
  if (!ctx) throw new Error("useDealer must be used within DealerProvider");
  return ctx;
}
