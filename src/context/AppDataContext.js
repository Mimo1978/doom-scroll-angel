import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const AppDataContext = createContext(null);

const STORAGE_KEY = "appdata:v1";

export function AppDataProvider({ children }) {
  const [hydrated, setHydrated] = useState(false);

  // Core state
  const [dailyLimit, setDailyLimit] = useState(60); // minutes
  const [chosenApps, setChosenApps] = useState([]); // ["tiktok","instagram","youtube"]
  const [usage, setUsage] = useState([]); // [{appId, appName, minutesToday, history7d:[{dateISO, minutes}]}]
  const [breaks, setBreaks] = useState(0);
  const [isSoftBlockEnabled, setSoftBlock] = useState(true);

  // Derived
  const usageMap = useMemo(() => {
    const m = {};
    (usage || []).forEach(u => { m[u.appId] = (u.minutesToday || 0) * 60; });
    return m; // seconds per app (for compatibility with your old code)
  }, [usage]);

  const secondsToday = useMemo(
    () => (usage || []).reduce((acc, u) => acc + (u.minutesToday || 0) * 60, 0),
    [usage]
  );

  const mindfulnessScore = useMemo(() => {
    // lightweight example: higher score if under goal and took breaks
    const mins = Math.floor(secondsToday / 60);
    const goal = Math.max(dailyLimit, 1);
    const under = Math.max(0, goal - mins);
    return Math.min(100, Math.round((under / goal) * 70 + Math.min(breaks, 5) * 6));
  }, [secondsToday, dailyLimit, breaks]);

  // Persist / hydrate
  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const data = JSON.parse(raw);
          if (data.dailyLimit != null) setDailyLimit(data.dailyLimit);
          if (Array.isArray(data.chosenApps)) setChosenApps(data.chosenApps);
          if (Array.isArray(data.usage)) setUsage(data.usage);
          if (typeof data.breaks === "number") setBreaks(data.breaks);
          if (typeof data.isSoftBlockEnabled === "boolean") setSoftBlock(data.isSoftBlockEnabled);
        }
      } catch (e) {
        console.warn("Hydrate error", e);
      } finally {
        setHydrated(true);
      }
    })();
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const payload = {
      dailyLimit,
      chosenApps,
      usage,
      breaks,
      isSoftBlockEnabled,
    };
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(payload)).catch(() => {});
  }, [hydrated, dailyLimit, chosenApps, usage, breaks, isSoftBlockEnabled]);

  const value = {
    hydrated,
    dailyLimit, setDailyLimit,
    chosenApps, setChosenApps,
    usage, setUsage,
    breaks, setBreaks, incrementBreaks: () => setBreaks(b => b + 1),
    isSoftBlockEnabled, setSoftBlock,
    usageMap,
    secondsToday,
    mindfulnessScore,
  };

  return <AppDataContext.Provider value={value}>{children}</AppDataContext.Provider>;
}

export function useAppData() {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error("useAppData must be used inside AppDataProvider");
  return ctx;
}
