// src/screens/StatsScreen.js

import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from "react-native";
import BackButton from "../components/BackButton";

const GOLD = "#E5C463";
const GOLD_OUTLINE = "#D4A73C";
const BLUE = "#1e3a8a";
const ANGEL_BG = "#E7ECF6";

/* ✅ STATIC ICON MAP */
const APP_ICONS = {
  instagram: require("../../assets/icons/instagram.png"),
  tiktok: require("../../assets/icons/tiktok.png"),
  youtube: require("../../assets/icons/youtube.png"),
  x: require("../../assets/icons/x.png"),
  facebook: require("../../assets/icons/facebook.png"),
  reddit: require("../../assets/icons/reddit.png"),
};

/* ✅ LABEL MAP */
const APP_LABELS = {
  instagram: "Instagram",
  tiktok: "TikTok",
  youtube: "YouTube",
  x: "X",
  facebook: "Facebook",
  reddit: "Reddit",
};

export default function StatsScreen({ navigation, route }) {
  const dailyLimit = route.params?.dailyLimit ?? 30;
  const elapsed = route.params?.elapsed ?? 0;
  const chosenApps = route.params?.chosenApps ?? [];

  const minutesToday = Math.floor(elapsed / 60);
  const minutesLeft = Math.max(0, dailyLimit - minutesToday);

  return (
    <View style={styles.container}>
      <BackButton />

      {/* HEADER */}
      <View style={styles.headerBox}>
        <Image
          source={require("../../assets/images/angel.png")}
          style={styles.angelIcon}
        />
        <Text style={styles.header}>Your Angel is Watching</Text>
      </View>

      <ScrollView
        contentContainerStyle={{ paddingBottom: 40 }}
        showsVerticalScrollIndicator={false}
      >
        {/* ✅ Today Bar */}
        <View style={styles.cardWide}>
          <Text style={styles.cardTitle}>Today</Text>

          <View style={styles.barWrap}>
            <View
              style={[
                styles.barFill,
                { width: `${Math.min(100, (minutesToday / dailyLimit) * 100)}%` },
              ]}
            />
          </View>

          <Text style={styles.barLabel}>
            {minutesToday} min used • {minutesLeft} min left
          </Text>
        </View>

        {/* ✅ Metrics Row */}
        <View style={styles.row}>
          <View style={styles.card}>
            <Text style={styles.metricLabel}>Minutes Today</Text>
            <Text style={styles.metricValue}>{minutesToday}</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.metricLabel}>Daily Limit</Text>
            <Text style={styles.metricValue}>{dailyLimit}</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.metricLabel}>Apps Tracked</Text>
            <Text style={styles.metricValue}>{chosenApps.length}</Text>
          </View>
        </View>

        {/* ✅ Buttons */}
        <View style={styles.row}>
          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() => navigation.navigate("Reports")}
          >
            <Text style={styles.actionText}>📊 View Reports</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() => navigation.navigate("AffirmationPreferences")}
          >
            <Text style={styles.actionText}>✨ Get Affirmations</Text>
          </TouchableOpacity>
        </View>

        {/* ✅ Today's Apps */}
        <View style={styles.cardWide}>
          <Text style={styles.cardTitle}>Today’s Apps</Text>

          <View style={styles.appsWrap}>
            {chosenApps.length === 0 ? (
              <Text style={{ color: "#556" }}>No apps selected.</Text>
            ) : (
              chosenApps.map((id) => (
                <View key={id} style={styles.appPill}>
                  <Image
                    source={APP_ICONS[id]}
                    style={{ width: 22, height: 22, marginRight: 8 }}
                  />
                  <Text style={{ fontWeight: "700", color: BLUE }}>
                    {APP_LABELS[id]}
                  </Text>
                </View>
              ))
            )}
          </View>
        </View>

        {/* ✅ Manage Apps */}
        <TouchableOpacity
          style={styles.manageBtn}
          onPress={() => navigation.navigate("AppSelection")}
        >
          <Text style={styles.manageText}>Manage Tracked Apps</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: ANGEL_BG,
    paddingHorizontal: 20,
    paddingTop: 40,
  },

  headerBox: {
    alignItems: "center",
    marginBottom: 15,
  },

  angelIcon: {
    width: 80,
    height: 80,
    marginBottom: 6,
  },

  header: {
    fontSize: 22,
    fontWeight: "800",
    color: BLUE,
    textAlign: "center",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
  },

  card: {
    flex: 1,
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 16,
    marginHorizontal: 5,
    borderWidth: 2,
    borderColor: GOLD_OUTLINE,
    shadowColor: GOLD,
    shadowOpacity: 0.15,
    shadowRadius: 12,
  },

  cardWide: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 18,
    marginBottom: 14,
    borderWidth: 2,
    borderColor: GOLD_OUTLINE,
    shadowColor: GOLD,
    shadowOpacity: 0.15,
    shadowRadius: 12,
  },

  cardTitle: {
    fontSize: 16,
    fontWeight: "800",
    marginBottom: 10,
    color: BLUE,
  },

  metricLabel: { color: "#666", fontWeight: "700", marginBottom: 6 },
  metricValue: { fontSize: 22, fontWeight: "900", color: BLUE },

  barWrap: {
    height: 14,
    borderRadius: 10,
    backgroundColor: "#EDE6CC",
    borderWidth: 1,
    borderColor: "#DCC89A",
    overflow: "hidden",
  },

  barFill: {
    height: "100%",
    backgroundColor: GOLD,
  },

  barLabel: {
    marginTop: 8,
    color: "#666",
    fontWeight: "700",
  },

  actionBtn: {
    flex: 1,
    backgroundColor: GOLD,
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: "center",
    marginHorizontal: 5,
    borderWidth: 2,
    borderColor: GOLD_OUTLINE,
  },

  actionText: {
    fontWeight: "800",
    color: "#000",
  },

  appsWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 10,
  },

  appPill: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF4D9",
    borderColor: GOLD_OUTLINE,
    borderWidth: 1,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },

  manageBtn: {
    marginTop: 10,
    borderColor: GOLD_OUTLINE,
    borderWidth: 2,
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
    backgroundColor: "#FFFFFF",
  },

  manageText: {
    fontWeight: "800",
    color: BLUE,
  },
});
