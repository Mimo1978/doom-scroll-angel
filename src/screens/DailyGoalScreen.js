import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import BackButton from "../components/BackButton";

const GOLD = "#E5C463";
const GOLD_OUTLINE = "#D4A73C";
const GOLD_TINT = "#FFF4D9";
const BLUE = "#1e3a8a";
const ANGEL_BG = "#E7ECF6";

export default function DailyGoalScreen({ navigation, route }) {
  const chosenApps = route?.params?.chosenApps ?? [];
  const [selectedGoal, setSelectedGoal] = useState(null);

  const appIcons = {
    instagram: require("../../assets/icons/instagram.png"),
    tiktok: require("../../assets/icons/tiktok.png"),
    youtube: require("../../assets/icons/youtube.png"),
    x: require("../../assets/icons/x.png"),
    facebook: require("../../assets/icons/facebook.png"),
    reddit: require("../../assets/icons/reddit.png"),
  };

  // ✅ Expanded time options
  const goals = [10, 20, 30, 45, 60, 90, 120, 180];

  return (
    <View style={styles.container}>
      <BackButton />

      <Image
        source={require("../../assets/images/angel.png")}
        style={styles.angel}
        resizeMode="contain"
      />

      <View style={styles.card}>
        <Text style={styles.title}>How long do you want to scroll?</Text>

        <Text style={styles.subtitle}>Set a mindful daily limit for:</Text>

        <View style={styles.appsRow}>
          {chosenApps.map((app) => (
            <View key={app} style={styles.appIconWrap}>
              <Image source={appIcons[app]} style={styles.appIcon} />
            </View>
          ))}
        </View>

        <View style={styles.grid}>
          {goals.map((g) => (
            <TouchableOpacity
              key={g}
              onPress={() => setSelectedGoal(g)}
              style={[
                styles.goalBtn,
                selectedGoal === g && styles.goalBtnActive,
              ]}
            >
              <Text
                style={[
                  styles.goalText,
                  selectedGoal === g && styles.goalTextActive,
                ]}
              >
                {g} min
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={[styles.continue, !selectedGoal && { opacity: 0.4 }]}
          disabled={!selectedGoal}
          onPress={() =>
            navigation.navigate("Home", {
              dailyLimit: selectedGoal,
              chosenApps,
            })
          }
        >
          <Text style={styles.continueText}>Continue ✨</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: ANGEL_BG,
    paddingHorizontal: 20,
    paddingTop: 60,
  },

  angel: {
    width: 150,
    height: 150,
    alignSelf: "center",
    marginBottom: 15,
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 25,
    paddingVertical: 35,
    paddingHorizontal: 24,
    shadowColor: BLUE,
    shadowOpacity: 0.12,
    shadowRadius: 14,
    elevation: 6,
    alignItems: "center",
  },

  title: {
    fontSize: 22,
    fontWeight: "800",
    marginBottom: 5,
    color: BLUE,
    textAlign: "center",
  },

  subtitle: {
    fontSize: 16,
    fontWeight: "700",
    color: GOLD,
    marginBottom: 15,
    textAlign: "center",
  },

  appsRow: {
    flexDirection: "row",
    marginBottom: 28,
    justifyContent: "center",
    flexWrap: "wrap",
  },

  appIconWrap: {
    backgroundColor: GOLD_TINT,
    borderRadius: 16,
    padding: 10,
    marginHorizontal: 6,
    borderWidth: 2,
    borderColor: GOLD_OUTLINE,
  },

  appIcon: {
    width: 40,
    height: 40,
  },

  grid: {
    flexDirection: "row",
    justifyContent: "center",
    flexWrap: "wrap",
    marginBottom: 30,
  },

  goalBtn: {
    backgroundColor: "#F4EFE6",
    paddingVertical: 16,
    paddingHorizontal: 26,
    borderRadius: 14,
    margin: 8,
  },

  goalBtnActive: {
    backgroundColor: GOLD,
    borderWidth: 2,
    borderColor: GOLD_OUTLINE,
  },

  goalText: {
    fontSize: 18,
    fontWeight: "600",
    color: "#444",
  },

  goalTextActive: {
    color: "#000",
    fontWeight: "800",
  },

  continue: {
    backgroundColor: GOLD,
    paddingVertical: 16,
    borderRadius: 14,
    width: "100%",
    alignItems: "center",
  },

  continueText: {
    fontSize: 18,
    fontWeight: "800",
    color: "#000",
  },
});
