import React, { createContext, useCallback, useEffect, useMemo, useState } from "react";
import { useColorScheme } from "react-native";
import { getItem, KEYS, setItem } from "@/storage/storage";
import { buildTheme, type Theme, type ThemeMode } from "@/theme";

interface ThemeContextValue {
  theme: Theme;
  mode: ThemeMode;
  ready: boolean;
  toggleMode: () => void;
  setMode: (m: ThemeMode) => void;
}

export const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const system = useColorScheme();
  const [mode, setModeState] = useState<ThemeMode>("dark");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    getItem<ThemeMode | null>(KEYS.themeMode, null).then((saved) => {
      setModeState(saved ?? (system === "light" ? "light" : "dark"));
      setReady(true);
    });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const setMode = useCallback((m: ThemeMode) => {
    setModeState(m);
    void setItem(KEYS.themeMode, m);
  }, []);

  const toggleMode = useCallback(() => {
    setModeState((prev) => { const next = prev === "dark" ? "light" : "dark"; void setItem(KEYS.themeMode, next); return next; });
  }, []);

  const theme = useMemo(() => buildTheme(mode), [mode]);
  const value = useMemo(() => ({ theme, mode, ready, setMode, toggleMode }), [theme, mode, ready, setMode, toggleMode]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}
