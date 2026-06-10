/**
 * Motor de cálculo de risco à saúde pública do Sentinela.
 *
 * Calcula três scores independentes (0–100) a partir de dados reais:
 *  - Score Ambiental   → temperatura, umidade, qualidade do ar, UV, queimadas
 *  - Score Dengue      → clima + sazonalidade + histórico simulado por cidade
 *  - Score Respiratório → qualidade do ar + clima seco + queimadas próximas
 *
 * E um Score Geral que combina os três com pesos.
 */

import type { AirQualityData, City, RiskLevel, RiskScore, WeatherData } from "@/types";

// Mês atual (1–12) — usado para sazonalidade.
function currentMonth(): number {
  return new Date().getMonth() + 1;
}

/** Classifica o score numérico em um nível semântico. */
function toLevel(score: number): RiskLevel {
  if (score < 30) return "low";
  if (score < 55) return "moderate";
  if (score < 75) return "high";
  return "critical";
}

const LEVEL_LABEL: Record<RiskLevel, string> = {
  low: "Baixo", moderate: "Moderado", high: "Alto", critical: "Crítico",
};

function makeScore(raw: number): RiskScore {
  const value = Math.max(0, Math.min(100, Math.round(raw)));
  const level = toLevel(value);
  return { value, level, label: LEVEL_LABEL[level] };
}

// ---------------------------------------------------------------------------
// Score Ambiental
// ---------------------------------------------------------------------------

export function calcEnvironmental(
  weather: WeatherData | null,
  air: AirQualityData | null,
): RiskScore {
  if (!weather && !air) return makeScore(0);
  let pts = 0;

  if (weather) {
    const { temperatureC, humidity, uvIndex, precipitationMm } = weather;
    // Temperatura
    if (temperatureC >= 38)      pts += 28;
    else if (temperatureC >= 35) pts += 20;
    else if (temperatureC >= 32) pts += 12;
    // Umidade baixa (seca → material particulado + queimadas)
    if (humidity < 20)      pts += 22;
    else if (humidity < 30) pts += 14;
    else if (humidity < 40) pts += 7;
    // UV alto
    if (uvIndex >= 11)     pts += 14;
    else if (uvIndex >= 8) pts += 8;
    // Seca prolongada (sem chuva → focos de queimada)
    if (precipitationMm < 1) pts += 10;
  }

  if (air) {
    const { aqi } = air;
    if (aqi >= 200)      pts += 30;
    else if (aqi >= 150) pts += 22;
    else if (aqi >= 100) pts += 14;
    else if (aqi >= 50)  pts += 6;
  }

  return makeScore(pts);
}

// ---------------------------------------------------------------------------
// Score Dengue
// ---------------------------------------------------------------------------

/**
 * Histórico base (endemia) de cada cidade — penaliza cidades com alta carga
 * histórica de dengue (estimativa relativa à média nacional).
 */
const DENGUE_BASE: Record<string, number> = {
  "brasilia": 20, "goiania": 18, "campo-grande": 18, "cuiaba": 18,
  "belo-horizonte": 15, "rio-de-janeiro": 14, "sao-paulo": 12,
  "recife": 12, "salvador": 10, "fortaleza": 10, "teresina": 14,
  "joao-pessoa": 10, "maceio": 12, "natal": 8, "manaus": 8,
  "belem": 8, "porto-velho": 10, "curitiba": 5, "porto-alegre": 4,
  "florianopolis": 4,
};

export function calcDengue(
  weather: WeatherData | null,
  city: City,
): RiskScore {
  if (!weather) return makeScore(DENGUE_BASE[city.id] ?? 5);
  let pts = DENGUE_BASE[city.id] ?? 5;

  const { temperatureC, humidity, precipitationMm } = weather;
  const month = currentMonth();

  // Temperatura ótima para Aedes aegypti (25–32°C)
  if (temperatureC >= 25 && temperatureC <= 32) pts += 28;
  else if (temperatureC > 32 && temperatureC <= 36) pts += 18;
  else if (temperatureC < 18 || temperatureC > 38) pts -= 10;

  // Umidade alta
  if (humidity >= 70) pts += 18;
  else if (humidity >= 55) pts += 10;

  // Chuva recente (água parada)
  if (precipitationMm >= 5 && precipitationMm <= 40) pts += 22;
  else if (precipitationMm > 40) pts += 12;

  // Sazonalidade: novembro-abril é época de dengue no Brasil
  if ([11, 12, 1, 2, 3, 4].includes(month)) pts += 16;
  else if ([5, 10].includes(month)) pts += 6;

  return makeScore(pts);
}

// ---------------------------------------------------------------------------
// Score Respiratório
// ---------------------------------------------------------------------------

export function calcRespiratory(
  weather: WeatherData | null,
  air: AirQualityData | null,
): RiskScore {
  if (!weather && !air) return makeScore(0);
  let pts = 0;
  const month = currentMonth();

  if (air) {
    const { aqi } = air;
    if (aqi >= 200)      pts += 35;
    else if (aqi >= 150) pts += 25;
    else if (aqi >= 100) pts += 16;
    else if (aqi >= 50)  pts += 8;
  }

  if (weather) {
    const { humidity, precipitationMm, temperatureC } = weather;
    // Ar seco → irritação das vias aéreas
    if (humidity < 20)      pts += 22;
    else if (humidity < 30) pts += 14;
    else if (humidity < 40) pts += 7;
    // Chuva zero → acúmulo de poluentes e fumaça
    if (precipitationMm < 1) pts += 8;
    // Frente fria (temperatura baixa → vírus respiratórios)
    if (temperatureC < 15) pts += 14;
    else if (temperatureC < 20) pts += 8;
  }

  // Época de influenza/bronquiolite: junho-setembro
  if ([6, 7, 8, 9].includes(month)) pts += 12;

  return makeScore(pts);
}

// ---------------------------------------------------------------------------
// Score Geral
// ---------------------------------------------------------------------------

export function calcOverall(
  env: RiskScore,
  dengue: RiskScore,
  resp: RiskScore,
): RiskScore {
  const max = Math.max(env.value, dengue.value, resp.value);
  const avg = (env.value + dengue.value + resp.value) / 3;
  const value = max * 0.55 + avg * 0.45;
  return makeScore(value);
}
