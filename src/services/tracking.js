import AsyncStorage from "@react-native-async-storage/async-storage";

const DATE_KEY = () => new Date().toISOString().slice(0, 10); // YYYY-MM-DD
const USAGE_KEY = (date = DATE_KEY()) => `usage:${date}`;      // per-day store
const BREAKS_KEY = (date = DATE_KEY()) => `breaks:${date}`;    // stops count

export async function getTodayUsage() {
  const raw = await AsyncStorage.getItem(USAGE_KEY());
  return raw ? JSON.parse(raw) : {}; // { appId: seconds, ... }
}

export async function setTodayUsage(map) {
  await AsyncStorage.setItem(USAGE_KEY(), JSON.stringify(map || {}));
}

export async function addSeconds(appId, seconds = 1) {
  if (!appId) return;
  const map = await getTodayUsage();
  map[appId] = (map[appId] || 0) + seconds;
  await setTodayUsage(map);
  return map;
}

export async function getBreaksCount() {
  const raw = await AsyncStorage.getItem(BREAKS_KEY());
  return raw ? Number(raw) : 0;
}

export async function incBreaks() {
  const n = (await getBreaksCount()) + 1;
  await AsyncStorage.setItem(BREAKS_KEY(), String(n));
  return n;
}

export function totalSeconds(map) {
  return Object.values(map || {}).reduce((a, b) => a + b, 0);
}
