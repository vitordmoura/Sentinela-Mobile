import { useContext } from "react";
import { ProfileContext } from "@/contexts/ProfileContext";
export function useProfile() {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error("useProfile fora do ProfileProvider");
  return ctx;
}
