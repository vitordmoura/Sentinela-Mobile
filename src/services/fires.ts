/**
 * Focos de queimadas — NASA EONET (Earth Observatory Natural Event Tracker).
 * API pública, sem autenticação necessária.
 */

import type { FireEvent } from "@/types";
import { createHttp } from "./http";

const http = createHttp("https://eonet.gsfc.nasa.gov");

export async function fetchActiveFires(limit = 30): Promise<FireEvent[]> {
  const { data } = await http.get("/api/v3/events", {
    params: { category: "wildfires", status: "open", limit },
  });

  const events: FireEvent[] = [];
  for (const event of data?.events ?? []) {
    const geo = event.geometry?.[0];
    if (!geo?.coordinates) continue;
    events.push({
      id: String(event.id),
      title: String(event.title),
      lat: Number(geo.coordinates[1]),
      lon: Number(geo.coordinates[0]),
      date: String(event.geometry[0].date ?? ""),
    });
  }
  return events;
}

/** Conta focos de queimadas num raio (em graus) de uma coordenada. */
export function countNearbyFires(fires: FireEvent[], lat: number, lon: number, radiusDeg = 5): number {
  return fires.filter(
    (f) => Math.abs(f.lat - lat) <= radiusDeg && Math.abs(f.lon - lon) <= radiusDeg,
  ).length;
}
