/**
 * Gera alertas personalizados com base no perfil de saúde e nos scores de risco.
 * Cada condição do usuário amplifica determinados riscos e gera mensagens específicas.
 */

import type { Alert, AlertSeverity, CityRisk, HealthCondition, RiskLevel, UserProfile } from "@/types";

let alertIdCounter = 1;

function severityFromLevel(level: RiskLevel): AlertSeverity {
  const map: Record<RiskLevel, AlertSeverity> = {
    low: "info", moderate: "warning", high: "danger", critical: "critical",
  };
  return map[level];
}

/** Retorna alertas relevantes para o perfil do usuário na cidade dada. */
export function generateAlerts(risk: CityRisk, profile: UserProfile): Alert[] {
  const alerts: Alert[] = [];
  const { city, environmental, dengue, respiratory, airQuality, weather } = risk;
  const conds = profile.conditions;
  const now = Date.now();

  // --- Alertas respiratórios ---
  const hasResp = conds.some((c) =>
    ["asma", "bronquite", "dpoc", "rinite", "idoso", "gestante", "crianca", "cardiaco"].includes(c),
  );

  if (respiratory.level !== "low") {
    const isHighRisk = hasResp && respiratory.level !== "moderate";
    alerts.push({
      id: String(alertIdCounter++),
      title: "Risco respiratório detectado",
      message: airQuality
        ? `Qualidade do ar: ${airQuality.aqi} AQI (${airQuality.level}). ${isHighRisk ? "Seu perfil indica risco elevado. " : ""}Reduza atividades ao ar livre${respiratory.level === "critical" ? " e mantenha janelas fechadas" : ""}.`
        : "Umidade baixa pode irritar as vias aéreas. Mantenha-se hidratado.",
      severity: isHighRisk
        ? (respiratory.level === "high" ? "danger" : "critical")
        : severityFromLevel(respiratory.level),
      category: "respiratorio",
      cityId: city.id,
      cityName: city.name,
      createdAt: now - Math.floor(Math.random() * 3600000),
      read: false,
    });
  }

  // --- Alertas de dengue ---
  if (dengue.level !== "low") {
    alerts.push({
      id: String(alertIdCounter++),
      title: "Risco de dengue elevado",
      message: `${city.name} tem score de dengue em ${dengue.value}/100. ${
        weather && weather.precipitationMm > 5
          ? "Chuvas recentes favorecem criadouros do Aedes aegypti. "
          : ""
      }Elimine água parada e use repelente.`,
      severity: severityFromLevel(dengue.level),
      category: "dengue",
      cityId: city.id,
      cityName: city.name,
      createdAt: now - Math.floor(Math.random() * 7200000),
      read: false,
    });
  }

  // --- Alertas de calor ---
  if (weather && weather.temperatureC >= 35) {
    const vulnerable = conds.some((c) => ["idoso", "gestante", "crianca", "cardiaco", "diabetes"].includes(c));
    if (vulnerable || weather.temperatureC >= 38) {
      alerts.push({
        id: String(alertIdCounter++),
        title: "Onda de calor",
        message: `Temperatura atual: ${Math.round(weather.temperatureC)}°C. ${
          vulnerable ? "Seu perfil indica vulnerabilidade ao calor. " : ""
        }Beba água frequentemente, evite exposição entre 10h e 16h.`,
        severity: weather.temperatureC >= 38 ? "critical" : "danger",
        category: "calor",
        cityId: city.id,
        cityName: city.name,
        createdAt: now - Math.floor(Math.random() * 1800000),
        read: false,
      });
    }
  }

  // --- Alertas ambientais ---
  if (environmental.level === "high" || environmental.level === "critical") {
    alerts.push({
      id: String(alertIdCounter++),
      title: "Condições ambientais críticas",
      message: `Score ambiental de ${environmental.value}/100 em ${city.name}. ${
        weather && weather.humidity < 25
          ? `Umidade: ${Math.round(weather.humidity)}% — risco elevado de queimadas e poluição. `
          : ""
      }Fique atento aos boletins da defesa civil.`,
      severity: severityFromLevel(environmental.level),
      category: "ambiental",
      cityId: city.id,
      cityName: city.name,
      createdAt: now - Math.floor(Math.random() * 5400000),
      read: false,
    });
  }

  // Limita a 4 alertas por cidade para não sobrecarregar
  return alerts.slice(0, 4);
}

/** Retorna o rótulo da condição amplificada pelo alert (para personalização). */
export function conditionLabel(c: HealthCondition): string {
  const map: Partial<Record<HealthCondition, string>> = {
    asma: "asmático(a)",
    bronquite: "com bronquite",
    dpoc: "com DPOC",
    rinite: "com rinite",
    idoso: "idoso(a)",
    gestante: "gestante",
    crianca: "criança",
  };
  return map[c] ?? c;
}
