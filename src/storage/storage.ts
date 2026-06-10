import AsyncStorage from "@react-native-async-storage/async-storage";

export const KEYS = {
  themeMode: "@sentinela/theme-mode",
  profile: "@sentinela/profile",
  favCities: "@sentinela/fav-cities",
  alerts: "@sentinela/alerts",
  waqiToken: "@sentinela/waqi-token",
} as const;

export async function getItem<T>(key: string, fallback: T): Promise<T> {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (raw == null) return fallback;
    return JSON.parse(raw) as T;
  } catch { return fallback; }
}

export async function setItem<T>(key: string, value: T): Promise<void> {
  try { await AsyncStorage.setItem(key, JSON.stringify(value)); } catch { /* best-effort */ }
}

export async function removeItem(key: string): Promise<void> {
  try { await AsyncStorage.removeItem(key); } catch { /* best-effort */ }
}

export async function clearAll(): Promise<void> {
  try { await AsyncStorage.multiRemove(Object.values(KEYS)); } catch { /* best-effort */ }
}
