/**
 * Carrega os scores de risco para todas as cidades monitoradas em paralelo
 * (limitado a 5 simultâneas para não sobrecarregar as APIs).
 */

import { useCallback, useEffect, useState } from "react";
import { fetchAirQuality } from "@/services/airQuality";
import { fetchWeather } from "@/services/weather";
import type { CityRisk } from "@/types";
import { CITIES } from "@/utils/cities";
import { calcDengue, calcEnvironmental, calcOverall, calcRespiratory } from "@/utils/riskEngine";

async function loadCity(city: (typeof CITIES)[0]): Promise<CityRisk> {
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
  return { city, weather: w, airQuality: a, environmental, dengue, respiratory, overall, updatedAt: Date.now() };
}

async function pLimit<T>(tasks: (() => Promise<T>)[], limit: number): Promise<T[]> {
  const results: T[] = [];
  const queue = [...tasks];
  const workers = Array.from({ length: Math.min(limit, queue.length) }, async () => {
    while (queue.length) {
      const task = queue.shift();
      if (task) results.push(await task());
    }
  });
  await Promise.all(workers);
  return results;
}

interface UseAllCitiesRiskResult {
  data: CityRisk[];
  loading: boolean;
  refreshing: boolean;
  error: string | null;
  refresh: () => void;
}

export function useAllCitiesRisk(): UseAllCitiesRiskResult {
  const [data, setData] = useState<CityRisk[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async (isRefresh = false) => {
    isRefresh ? setRefreshing(true) : setLoading(true);
    setError(null);
    try {
      const tasks = CITIES.map((city) => () => loadCity(city));
      const results = await pLimit(tasks, 5);
      setData(results.sort((a, b) => b.overall.value - a.overall.value));
    } catch (e) {
      setError(e instanceof Error ? e.message : "Erro ao carregar.");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  return { data, loading, refreshing, error, refresh: () => load(true) };
}
