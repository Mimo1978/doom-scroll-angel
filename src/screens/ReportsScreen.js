import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Dimensions,
} from "react-native";

import BackButton from "../components/BackButton";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { BarChart, LineChart } from "react-native-chart-kit";

const GOLD = "#E5C463";
const BLUE = "#1e3a8a";
const ANGEL_BG = "#E7ECF6";

const screenWidth = Dimensions.get("window").width;

export default function ReportsScreen() {
  const [history, setHistory] = useState(null); // ✅ null prevents early render

  useEffect(() => {
    loadHistory();
  }, []);

  async function loadHistory() {
    try {
      const raw = await AsyncStorage.getItem("usageHistory");

      if (!raw) {
        const fake = [
          { date: "2025-11-03", minutesSaved: 15 },
          { date: "2025-11-04", minutesSaved: 10 },
          { date: "2025-11-05", minutesSaved: 25 },
          { date: "2025-11-06", minutesSaved: 8 },
          { date: "2025-11-07", minutesSaved: 30 },
          { date: "2025-11-08", minutesSaved: 12 },
          { date: "2025-11-09", minutesSaved: 18 },
        ];
        await AsyncStorage.setItem("usageHistory", JSON.stringify(fake));
        setHistory(fake);
        return;
      }

      setHistory(JSON.parse(raw));
    } catch (e) {
      console.log("History Load Error:", e);
      setHistory([]);
    }
  }

  // ✅ Prevent charts from loading before data is ready
  if (!history) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading reports…</Text>
      </View>
    );
  }

  const labels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const rawValues = history.map((h) => h.minutesSaved ?? 0);

  // ✅ Replace invalid values with safe numbers
  const dataValues = rawValues.map((v) =>
    typeof v === "number" && isFinite(v) && v >= 0 ? v : 0
  );

  const total = dataValues.reduce((a, b) => a + b, 0);
  const avg = Math.round(total / 7);
  const best = Math.max(...dataValues);

  const chartWidth = screenWidth - 60;

  return (
    <View style={styles.container}>
      <BackButton />

      <View style={styles.headerBox}>
        <Image
          source={require("../../assets/images/angel.png")}
          style={styles.angelIcon}
        />
        <Text style={styles.title}>Reports & Insights</Text>
        <Text style={styles.subtitle}>Your weekly screen habits</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* SUMMARY */}
        <View style={styles.row}>
          <SummaryCard value={`${Math.round(total / 60)}h`} label="Saved" />
          <SummaryCard value={`${avg}m`} label="Avg Daily" />
          <SummaryCard value={`${best}m`} label="Best Day" />
        </View>

        {/* WEEKLY BAR CHART */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>This Week</Text>

          <BarChart
            data={{
              labels,
              datasets: [{ data: dataValues }],
            }}
            width={chartWidth}
            height={230}
            fromZero
            showValuesOnTopOfBars
            withInnerLines
            chartConfig={{
              backgroundGradientFrom: "#ffffff",
              backgroundGradientTo: "#ffffff",
              decimalPlaces: 0,
              barPercentage: 0.55,
              color: () => BLUE,
              labelColor: () => BLUE,
              propsForLabels: {
                fontSize: 12,
                fontWeight: "700",
              },
              propsForBackgroundLines: {
                strokeDasharray: "4",
                strokeWidth: 1,
                stroke: GOLD,
                opacity: 0.25,
              },
              fillShadowGradient: GOLD,
              fillShadowGradientOpacity: 1,
            }}
            style={{
              borderRadius: 16,
              alignSelf: "center",
              paddingRight: 10,
            }}
          />
        </View>

        {/* LINE CHART */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Screen Time Trend</Text>

          <LineChart
            data={{
              labels,
              datasets: [
                {
                  data: dataValues,
                  color: () => BLUE,
                  strokeWidth: 3,
                },
              ],
            }}
            width={chartWidth}
            height={230}
            fromZero
            yAxisSuffix="m"
            chartConfig={{
              backgroundGradientFrom: "#ffffff",
              backgroundGradientTo: "#ffffff",
              decimalPlaces: 0,
              color: () => BLUE,
              labelColor: () => BLUE,
              propsForLabels: {
                fontSize: 12,
                fontWeight: "700",
              },
              propsForBackgroundLines: {
                strokeDasharray: "4",
                strokeWidth: 1,
                stroke: GOLD,
                opacity: 0.25,
              },
            }}
            bezier
            style={{
              borderRadius: 16,
              alignSelf: "center",
            }}
          />
        </View>

        <Text style={styles.message}>🎉 You're doing great!</Text>
      </ScrollView>
    </View>
  );
}

function SummaryCard({ value, label }) {
  return (
    <View style={styles.summaryCard}>
      <Text style={styles.summaryValue}>{value}</Text>
      <Text style={styles.summaryLabel}>{label}</Text>
    </View>
  );
}

/* ----------------- STYLES ------------------ */

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: ANGEL_BG, paddingTop: 40 },

  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: ANGEL_BG,
  },
  loadingText: {
    fontSize: 18,
    fontWeight: "700",
    color: BLUE,
  },

  headerBox: { alignItems: "center", marginBottom: 20 },
  angelIcon: { width: 80, height: 80, marginBottom: 8 },
  title: { fontSize: 26, fontWeight: "900", color: BLUE },
  subtitle: { fontSize: 14, color: "#444", marginTop: 4 },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    marginBottom: 16,
  },

  summaryCard: {
    flex: 1,
    backgroundColor: "#fff",
    marginHorizontal: 5,
    padding: 16,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: GOLD,
    alignItems: "center",
  },

  summaryValue: { fontSize: 22, fontWeight: "900", color: BLUE },
  summaryLabel: { opacity: 0.8, fontWeight: "600", color: BLUE },

  card: {
    marginHorizontal: 20,
    marginBottom: 20,
    padding: 20,
    backgroundColor: "#fff",
    borderRadius: 20,
    borderWidth: 2,
    borderColor: GOLD,
  },

  cardTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: BLUE,
    marginBottom: 14,
    textAlign: "center",
  },

  message: {
    textAlign: "center",
    fontSize: 18,
    fontWeight: "700",
    color: BLUE,
    marginTop: 20,
    marginBottom: 60,
  },
});
