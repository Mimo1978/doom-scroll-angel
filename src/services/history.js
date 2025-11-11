// src/services/history.js
import AsyncStorage from "@react-native-async-storage/async-storage";

export async function getAllUsageHistory() {
  const keys = await AsyncStorage.getAllKeys();
  const usageKeys = keys.filter(k => k.startsWith("usage:"));

  const entries = [];

  for (const k of usageKeys) {
    const date = k.replace("usage:", "");
    const raw = await AsyncStorage.getItem(k);

    if (!raw) continue;

    const map = JSON.parse(raw);
    const seconds = Object.values(map).reduce((a, b) => a + b, 0);

    entries.push({
      date,
      seconds,
      apps: map
    });
  }

  // Sort by date ASC
  return entries.sort((a, b) => a.date.localeCompare(b.date));
}
