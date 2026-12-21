"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { Sun, Moon, Gauge, Sparkles } from "lucide-react";
import styles from "./AppearanceControls.module.css";

type Preferences = { light: boolean; low: boolean };
const AppearanceContext = createContext({
  light: false, low: false, toggleLight: () => {}, toggleLow: () => {},
});
export const useAppearance = () => useContext(AppearanceContext);

export function AppearanceProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState<Preferences>({ light: false, low: false });
  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("cl-appearance") || "{}");
      setPrefs({ light: saved.light === true, low: saved.low === true });
    } catch { /* Storage can be unavailable. */ }
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = prefs.light ? "light" : "original";
    document.documentElement.dataset.graphics = prefs.low ? "low" : "normal";
  }, [prefs]);
  function update(key: keyof Preferences) {
    const next = { ...prefs, [key]: !prefs[key] };
    setPrefs(next);
    try { localStorage.setItem("cl-appearance", JSON.stringify(next)); } catch { /* Optional persistence. */ }
  }
  return <AppearanceContext.Provider value={{
    ...prefs, toggleLight: () => update("light"), toggleLow: () => update("low"),
  }}>{children}</AppearanceContext.Provider>;
}

export function AppearanceControls() {
  const { light, low, toggleLight, toggleLow } = useAppearance();
  return <div className={`appearance-controls ${styles.controls}`} aria-label="Preferências visuais">
    <button type="button" onClick={toggleLight} aria-pressed={light}
      aria-label="Tema branco" title={light ? "Tema original" : "Tema branco"}>
      {light ? <Moon size={16} /> : <Sun size={16} />}
    </button>
    <button type="button" onClick={toggleLow} aria-pressed={low}
      aria-label="Gráficos reduzidos" title={low ? "Gráficos normais" : "Gráficos reduzidos"}>
      {low ? <Gauge size={16} /> : <Sparkles size={16} />}
    </button>
  </div>;
}

export function GlobalAppearanceControls() {
  const path = usePathname();
  return path === "/sobre" ? null : <div className={`global-appearance ${styles.global}`}><AppearanceControls /></div>;
}
