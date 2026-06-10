import type { AqiLevel, HealthCondition, RiskLevel } from "@/types";

export const RISK_LEVEL_LABEL: Record<RiskLevel, string> = {
  low: "Baixo",
  moderate: "Moderado",
  high: "Alto",
  critical: "Crítico",
};

export const RISK_LEVEL_EMOJI: Record<RiskLevel, string> = {
  low: "🟢",
  moderate: "🟡",
  high: "🟠",
  critical: "🔴",
};

export const AQI_LABEL: Record<AqiLevel, string> = {
  good: "Boa",
  moderate: "Moderada",
  sensitive: "Ruim p/ grupos sensíveis",
  unhealthy: "Ruim",
  very_unhealthy: "Muito ruim",
  hazardous: "Perigosa",
};

export const CONDITION_LABEL: Record<HealthCondition, string> = {
  asma: "Asma",
  bronquite: "Bronquite",
  dpoc: "DPOC",
  rinite: "Rinite",
  idoso: "Idoso (60+)",
  gestante: "Gestante",
  crianca: "Criança (< 5 anos)",
  diabetes: "Diabetes",
  cardiaco: "Cardíaco",
};

export const CONDITION_ICON: Record<HealthCondition, string> = {
  asma: "🫁",
  bronquite: "💨",
  dpoc: "🌬️",
  rinite: "🤧",
  idoso: "👴",
  gestante: "🤰",
  crianca: "👶",
  diabetes: "💉",
  cardiaco: "❤️",
};

export const WEATHER_CODE_LABEL: Record<number, { label: string; icon: string }> = {
  0:  { label: "Céu limpo",           icon: "☀️"  },
  1:  { label: "Predomínio de sol",    icon: "🌤️" },
  2:  { label: "Parcialmente nublado", icon: "⛅" },
  3:  { label: "Nublado",             icon: "☁️"  },
  45: { label: "Névoa",               icon: "🌫️" },
  51: { label: "Garoa",               icon: "🌦️" },
  61: { label: "Chuva fraca",         icon: "🌧️" },
  63: { label: "Chuva",              icon: "🌧️"  },
  65: { label: "Chuva forte",         icon: "🌧️" },
  80: { label: "Pancadas",            icon: "🌦️" },
  95: { label: "Tempestade",          icon: "⛈️" },
};
