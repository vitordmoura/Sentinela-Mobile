export type ThemeMode = "light" | "dark";

export interface ThemeColors {
  bg: string;
  surface: string;
  surface2: string;
  border: string;
  borderMid: string;
  text: string;
  textMuted: string;
  textFaint: string;
  accent: string;
  accentDim: string;
  onAccent: string;
  success: string;
  warning: string;
  danger: string;
  /** Cores semânticas de risco */
  riskLow: string;
  riskModerate: string;
  riskHigh: string;
  riskCritical: string;
}

const DARK: ThemeColors = {
  bg: "#07090f",
  surface: "#0d1117",
  surface2: "#141b2d",
  border: "#1a2540",
  borderMid: "#243354",
  text: "#e8f0fe",
  textMuted: "#7a8fb5",
  textFaint: "#3d4f6e",
  accent: "#00d9b8",
  accentDim: "rgba(0,217,184,0.12)",
  onAccent: "#07090f",
  success: "#22c55e",
  warning: "#f59e0b",
  danger: "#ef4444",
  riskLow: "#22c55e",
  riskModerate: "#eab308",
  riskHigh: "#f97316",
  riskCritical: "#ef4444",
};

const LIGHT: ThemeColors = {
  bg: "#f0f7ff",
  surface: "#ffffff",
  surface2: "#e2edf8",
  border: "#c8dce8",
  borderMid: "#a8c4d8",
  text: "#0a1628",
  textMuted: "#4a6080",
  textFaint: "#8aa0b8",
  accent: "#0891b2",
  accentDim: "rgba(8,145,178,0.10)",
  onAccent: "#ffffff",
  success: "#16a34a",
  warning: "#d97706",
  danger: "#dc2626",
  riskLow: "#16a34a",
  riskModerate: "#ca8a04",
  riskHigh: "#ea580c",
  riskCritical: "#dc2626",
};

export const spacing = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 } as const;
export const radius = { sm: 8, md: 12, lg: 18, pill: 999 } as const;

export const typography = {
  display: { fontSize: 30, fontWeight: "800" as const, letterSpacing: -0.5 },
  h1: { fontSize: 22, fontWeight: "800" as const },
  h2: { fontSize: 18, fontWeight: "700" as const },
  h3: { fontSize: 15, fontWeight: "700" as const },
  body: { fontSize: 14, fontWeight: "400" as const },
  small: { fontSize: 12, fontWeight: "400" as const },
  mono: { fontSize: 11, letterSpacing: 0.8, fontFamily: "monospace" as const },
} as const;

export interface Theme {
  mode: ThemeMode;
  colors: ThemeColors;
  spacing: typeof spacing;
  radius: typeof radius;
  typography: typeof typography;
}

export function buildTheme(mode: ThemeMode): Theme {
  return { mode, colors: mode === "dark" ? DARK : LIGHT, spacing, radius, typography };
}

export function hexToRgba(hex: string, alpha: number): string {
  const c = hex.replace("#", "");
  return `rgba(${parseInt(c.slice(0,2),16)},${parseInt(c.slice(2,4),16)},${parseInt(c.slice(4,6),16)},${alpha})`;
}
