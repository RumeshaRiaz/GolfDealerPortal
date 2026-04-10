"use client";
import React, { createContext, useContext, useState, useEffect } from "react";

export type AccentColor = "emerald" | "blue" | "teal" | "coral" | "purple" | "gold";
export type ThemeMode = "dark" | "light";

interface ThemeContextType {
  mode: ThemeMode;
  accent: AccentColor;
  setMode: (m: ThemeMode) => void;
  setAccent: (a: AccentColor) => void;
  toggleMode: () => void;
}

const ThemeContext = createContext<ThemeContextType | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [mode, setModeState] = useState<ThemeMode>("dark");
  const [accent, setAccentState] = useState<AccentColor>("emerald");

  const setMode = (m: ThemeMode) => {
    setModeState(m);
    document.documentElement.setAttribute("data-mode", m);
    localStorage.setItem("ch-mode", m);
  };

  const setAccent = (a: AccentColor) => {
    setAccentState(a);
    document.documentElement.setAttribute("data-color", a === "emerald" ? "" : a);
    localStorage.setItem("ch-accent", a);
  };

  const toggleMode = () => setMode(mode === "dark" ? "light" : "dark");

  useEffect(() => {
    const savedMode = (localStorage.getItem("ch-mode") as ThemeMode) || "dark";
    const savedAccent = (localStorage.getItem("ch-accent") as AccentColor) || "emerald";
    setModeState(savedMode);
    setAccentState(savedAccent);
    document.documentElement.setAttribute("data-mode", savedMode);
    if (savedAccent !== "emerald") {
      document.documentElement.setAttribute("data-color", savedAccent);
    }
  }, []);

  return (
    <ThemeContext.Provider value={{ mode, accent, setMode, setAccent, toggleMode }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used within ThemeProvider");
  return ctx;
}
