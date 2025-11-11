import React from "react";
import { Alert, Linking, TouchableOpacity, Text, StyleSheet } from "react-native";
import { useAppData } from "../context/AppDataContext";

export default function OpenTrackedAppButton({ appId, appName, url }) {
  const { isSoftBlockEnabled, dailyLimit, usage } = useAppData();
  const totalToday = (usage || []).reduce((a, u) => a + (u.minutesToday || 0), 0); // minutes

  const handlePress = () => {
    if (isSoftBlockEnabled && totalToday >= dailyLimit) {
      Alert.alert(
        "Mindful Pause",
        `You've hit your daily limit.\nOpen ${appName} anyway?`,
        [
          { text: "Cancel", style: "cancel" },
          { text: "Open", onPress: () => url && Linking.openURL(url) }
        ]
      );
      return;
    }
    if (url) Linking.openURL(url);
  };

  return (
    <TouchableOpacity style={styles.btn} onPress={handlePress}>
      <Text style={styles.txt}>Open {appName}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: { backgroundColor: "#111", padding: 14, borderRadius: 12 },
  txt: { color: "#fff", fontWeight: "700", textAlign: "center" },
});
