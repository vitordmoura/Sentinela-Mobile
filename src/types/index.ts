// --- Cidades brasileiras monitoradas ---

export interface City {
  id: string;
  name: string;
  state: string;
  lat: number;
  lon: number;
  population: number;
}

// --- Clima (Open-Meteo) ---

export interface WeatherData {
  temperatureC: number;
  humidity: number;
  precipitationMm: number;
  uvIndex: number;
  windKmh: number;
  weatherCode: number;
  isDay: boolean;
}

// --- Qualidade do ar (WAQI) ---

export type AqiLevel = "good" | "moderate" | "sensitive" | "unhealthy" | "very_unhealthy" | "hazardous";

export interface AirQualityData {
  aqi: number;
  level: AqiLevel;
  dominantPollutant: string;
  pm25: number;
  pm10: number;
  o3: number;
  no2: number;
}

// --- Focos de queimadas (NASA EONET) ---

export interface FireEvent {
  id: string;
  title: string;
  lat: number;
  lon: number;
  date: string;
}

// --- Motor de risco ---

export type RiskLevel = "low" | "moderate" | "high" | "critical";

export interface RiskScore {
  value: number;       // 0–100
  level: RiskLevel;
  label: string;
}

export interface CityRisk {
  city: City;
  weather: WeatherData | null;
  airQuality: AirQualityData | null;
  environmental: RiskScore;
  dengue: RiskScore;
  respiratory: RiskScore;
  overall: RiskScore;
  updatedAt: number;
}

// --- Alertas ---

export type AlertSeverity = "info" | "warning" | "danger" | "critical";

export interface Alert {
  id: string;
  title: string;
  message: string;
  severity: AlertSeverity;
  category: "respiratorio" | "dengue" | "ambiental" | "calor" | "queimada";
  cityId: string;
  cityName: string;
  createdAt: number;
  read: boolean;
}

// --- Perfil de saúde do usuário ---

export type HealthCondition =
  | "asma"
  | "bronquite"
  | "dpoc"
  | "rinite"
  | "idoso"
  | "gestante"
  | "crianca"
  | "diabetes"
  | "cardiaco";

export interface UserProfile {
  name: string;
  conditions: HealthCondition[];
  homeCityId: string | null;
  notificationsEnabled: boolean;
}

// --- Persistência ---

export interface FavoriteCity {
  city: City;
  savedAt: number;
}
