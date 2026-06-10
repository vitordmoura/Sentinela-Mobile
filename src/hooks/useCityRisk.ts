/**
 * Hook que busca clima + qualidade do ar para uma cidade e calcula os três
 * scores de risco. Retorna o CityRisk completo com loading/erro.
 */

import { useCallback, useEffect, useState } from "react";
import { fetchAirQuality } from "@/services/airQuality";
import { fetchWeather } from "@/services/weather";
import type { City, CityRisk } from "@/types";
import { calcDengue, calcEnvironmental, calcOverall, calcRespiratory } from "@/utils/riskEngine";

interface UseCityRiskResult {
  risk: CityRisk | null;
  loading: boolean;
  error: string | null;
  refresh: () => void;
}

export function useCityRisk(city: City): UseCityRiskResult {
  const [risk, setRisk] = useState<CityRisk | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [weather, airQuality] = await Promise.allSettled([
        fetchWeather(city.lat, city.lon),
        fetchAirQuality(city.name),
      ]);

      const w = weather.status === "fulfilled" ? weather.value : null;
      const a = airQuality.status === "fulfilled" ? airQuality.value : null;

      const environmental = calcEnvironmental(w, a);
      const dengue = calcDengue(w, city);
      const respiratory = calcRespiratory(w, a);
      const overall = calcOverall(environmental, dengue, respiratory);

      setRisk({ city, weather: w, airQuality: a, environmental, dengue, respiratory, overall, updatedAt: Date.now() });
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erro ao carregar dados.");
    } finally {
      setLoading(false);
    }
  }, [city]);

  useEffect(() => { load(); }, [load]);

  return { risk, loading, error, refresh: load };
}
