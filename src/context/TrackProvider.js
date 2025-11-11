// ✅ COMPLETE UPDATED FILE — TrackProvider.js

import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { AppState } from "react-native";
import {
  addSeconds,
  getTodayUsage,
  incBreaks,
  totalSeconds,
  getBreaksCount,
} from "../services/tracking";

const TrackCtx = createContext(null);
export const useTrack = () => useContext(TrackCtx);

export default function TrackProvider({ children }) {
  // ✅ Tracks the currently active app
  const [runningAppId, setRunningAppId] = useState(null);

  // ✅ Daily usage map { instagram: 120, tiktok: 442, ... }
  const [usageMap, setUsageMap] = useState({});

  // ✅ Breaks taken today
  const [breaks, setBreaks] = useState(0);

  // ✅ NEW — user-selected affirmation categories
  const [affirmationCategories, setAffirmationCategories] = useState([]);

  // ✅ Internal refs
  const appState = useRef(AppState.currentState);
  const intervalRef = useRef(null);

  // ✅ Load initial usage + breaks
  useEffect(() => {
    (async () => {
      setUsageMap(await getTodayUsage());
      setBreaks(await getBreaksCount());
    })();
  }, []);

  // ✅ Auto-increment usage when an app is “running”
  useEffect(() => {
    clearInterval(intervalRef.current);
    if (!runningAppId) return;

    intervalRef.current = setInterval(async () => {
      const updated = await addSeconds(runningAppId, 1);
      setUsageMap(updated);
    }, 1000);

    return () => clearInterval(intervalRef.current);
  }, [runningAppId]);

  // ✅ Pause usage logging when app backgrounded
  useEffect(() => {
    const subscription = AppState.addEventListener("change", (next) => {
      if (appState.current === "active" && next !== "active") {
        clearInterval(intervalRef.current);
      }
      appState.current = next;
    });

    return () => subscription.remove();
  }, []);

  // ✅ Start tracking selected app
  const startSession = (appId) => {
    setRunningAppId(appId);
  };

  // ✅ Stop tracking & count a break
  const stopSession = async () => {
    if (runningAppId) {
      await incBreaks();
      setBreaks((prev) => prev + 1);
    }
    setRunningAppId(null);
  };

  // ✅ Compute total seconds from usage map
  const secondsToday = totalSeconds(usageMap);

  return (
    <TrackCtx.Provider
      value={{
        // Tracking data
        runningAppId,
        usageMap,
        secondsToday,
        breaks,

        // Tracking functions
        startSession,
        stopSession,

        // ✅ NEW: Affirmation category preferences
        affirmationCategories,
        setAffirmationCategories,
      }}
    >
      {children}
    </TrackCtx.Provider>
  );
}
