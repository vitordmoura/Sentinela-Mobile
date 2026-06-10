import React, { createContext, useCallback, useEffect, useMemo, useState } from "react";
import { getItem, KEYS, setItem } from "@/storage/storage";
import type { City, FavoriteCity } from "@/types";

interface FavoritesContextValue {
  favorites: FavoriteCity[];
  ready: boolean;
  isFavorite: (id: string) => boolean;
  toggleFavorite: (city: City) => void;
  clearFavorites: () => void;
}

export const FavoritesContext = createContext<FavoritesContextValue | undefined>(undefined);

export function FavoritesProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<FavoriteCity[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    getItem<FavoriteCity[]>(KEYS.favCities, []).then((f) => { setFavorites(f); setReady(true); });
  }, []);

  const isFavorite = useCallback((id: string) => favorites.some((f) => f.city.id === id), [favorites]);

  const toggleFavorite = useCallback((city: City) => {
    setFavorites((prev) => {
      const exists = prev.some((f) => f.city.id === city.id);
      const next = exists ? prev.filter((f) => f.city.id !== city.id) : [{ city, savedAt: Date.now() }, ...prev];
      void setItem(KEYS.favCities, next); return next;
    });
  }, []);

  const clearFavorites = useCallback(() => { setFavorites([]); void setItem(KEYS.favCities, []); }, []);

  const value = useMemo(() => ({ favorites, ready, isFavorite, toggleFavorite, clearFavorites }), [favorites, ready, isFavorite, toggleFavorite, clearFavorites]);
  return <FavoritesContext.Provider value={value}>{children}</FavoritesContext.Provider>;
}
