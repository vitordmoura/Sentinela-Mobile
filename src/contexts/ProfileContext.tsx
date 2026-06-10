import React, { createContext, useCallback, useEffect, useMemo, useState } from "react";
import { getItem, KEYS, setItem } from "@/storage/storage";
import type { HealthCondition, UserProfile } from "@/types";

const DEFAULT_PROFILE: UserProfile = {
  name: "",
  conditions: [],
  homeCityId: null,
  notificationsEnabled: true,
};

interface ProfileContextValue {
  profile: UserProfile;
  ready: boolean;
  setName: (n: string) => void;
  toggleCondition: (c: HealthCondition) => void;
  setHomeCity: (id: string | null) => void;
  toggleNotifications: () => void;
}

export const ProfileContext = createContext<ProfileContextValue | undefined>(undefined);

export function ProfileProvider({ children }: { children: React.ReactNode }) {
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    getItem<UserProfile>(KEYS.profile, DEFAULT_PROFILE).then((p) => { setProfile(p); setReady(true); });
  }, []);

  const save = (next: UserProfile) => { setProfile(next); void setItem(KEYS.profile, next); };

  const setName = useCallback((n: string) => { setProfile((p) => { const next = { ...p, name: n }; void setItem(KEYS.profile, next); return next; }); }, []);
  const toggleCondition = useCallback((c: HealthCondition) => {
    setProfile((p) => {
      const next = { ...p, conditions: p.conditions.includes(c) ? p.conditions.filter((x) => x !== c) : [...p.conditions, c] };
      void setItem(KEYS.profile, next); return next;
    });
  }, []);
  const setHomeCity = useCallback((id: string | null) => save({ ...profile, homeCityId: id }), [profile]);
  const toggleNotifications = useCallback(() => { setProfile((p) => { const next = { ...p, notificationsEnabled: !p.notificationsEnabled }; void setItem(KEYS.profile, next); return next; }); }, []);

  const value = useMemo(() => ({ profile, ready, setName, toggleCondition, setHomeCity, toggleNotifications }), [profile, ready, setName, toggleCondition, setHomeCity, toggleNotifications]);
  return <ProfileContext.Provider value={value}>{children}</ProfileContext.Provider>;
}
