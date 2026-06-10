import { useContext } from "react";
import { FavoritesContext } from "@/contexts/FavoritesContext";
export function useFavorites() {
  const ctx = useContext(FavoritesContext);
  if (!ctx) throw new Error("useFavorites fora do FavoritesProvider");
  return ctx;
}
