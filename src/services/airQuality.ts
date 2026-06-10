/**
 * Serviço de qualidade do ar — World Air Quality Index (WAQI).
 * Usa o token "demo" (público, rate-limited). O usuário pode configurar
 * um token próprio em https://aqicn.org/api/.
 */

import type { AirQualityData, AqiLevel } from "@/types";
import { createHttp } from "./http";

const http = createHttp("https://api.waqi.info");

function aqiToLevel(aqi: number): AqiLevel {
  if (aqi <= 50)  return "good";
  if (aqi <= 100) return "moderate";
  if (aqi <= 150) return "sensitive";
  if (aqi <= 200) return "unhealthy";
  if (aqi <= 300) return "very_unhealthy";
  return "hazardous";
}

export async function fetchAirQuality(
  cityName: string,
  token = "demo",
): Promise<AirQualityData> {
  const slug = cityName.toLowerCase().replace(/\s+/g, "-").normalize("NFD").replace(/[̀-ͯ]/g, "");
  const { data } = await http.get(`/feed/${slug}/?token=${token}`);

  if (data.status !== "ok") throw new Error("Dados de qualidade do ar indisponíveis.");

  const aqi = Number(data.data.aqi) || 0;
  const iaqi = data.data.iaqi || {};
  return {
    aqi,
    level: aqiToLevel(aqi),
    dominantPollutant: data.data.dominantpol || "pm25",
    pm25: Number(iaqi.pm25?.v ?? 0),
    pm10: Number(iaqi.pm10?.v ?? 0),
    o3:   Number(iaqi.o3?.v   ?? 0),
    no2:  Number(iaqi.no2?.v  ?? 0),
  };
}
