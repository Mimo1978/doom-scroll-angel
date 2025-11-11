import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import BackButton from "../components/BackButton";
import { useTrack } from "../context/TrackProvider";

const GOLD = "#E5C463";
const GOLD_OUTLINE = "#D4A73C";
const GOLD_TINT = "#FFF4D9";
const BLUE = "#1e3a8a";
const ANGEL_BG = "#E7ECF6";

export default function AffirmationsPrefsScreen({ navigation }) {
  const { affirmationCategories, setAffirmationCategories } = useTrack();

  const categories = [
    { id: "mindfulness", label: "Mindfulness" },
    { id: "discipline", label: "Discipline" },
    { id: "confidence", label: "Confidence" },
    { id: "gratitude", label: "Gratitude" },
    { id: "motivation", label: "Motivation" },
  ];

  const toggle = (id) => {
    if (affirmationCategories.includes(id)) {
      setAffirmationCategories(
        affirmationCategories.filter((x) => x !== id)
      );
    } else {
      setAffirmationCategories([...affirmationCategories, id]);
    }
  };

  return (
    <View style={styles.container}>
      <BackButton />

      <Text style={styles.title}>Affirmation Preferences</Text>
      <Text style={styles.sub}>
        Choose which topics your Angel should speak about ✨
      </Text>

      <ScrollView
        style={{ width: "100%", marginTop: 22 }}
        contentContainerStyle={{ paddingBottom: 100 }}
        showsVerticalScrollIndicator={false}
      >
        {categories.map((cat) => {
          const active = affirmationCategories.includes(cat.id);

          return (
            <TouchableOpacity
              key={cat.id}
              onPress={() => toggle(cat.id)}
              activeOpacity={0.9}
              style={[styles.tile, active && styles.tileActive]}
            >
              <Text
                style={[styles.tileText, active && styles.tileTextActive]}
              >
                {cat.label}
              </Text>

              {active && <Text style={styles.check}>✓</Text>}
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      {/* Continue Button */}
      <TouchableOpacity
        style={styles.continue}
        onPress={() => navigation.navigate("Affirmations")}
      >
        <Text style={styles.continueText}>Continue ✨</Text>
      </TouchableOpacity>
    </View>
  );
}

/* ----------------------- Styles ----------------------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: ANGEL_BG,
    paddingTop: 60,
    paddingHorizontal: 20,
    alignItems: "center",
  },

  title: {
    fontSize: 26,
    fontWeight: "900",
    color: BLUE,
  },

  sub: {
    fontSize: 15,
    color: "#4A4A4A",
    textAlign: "center",
    marginTop: 8,
    paddingHorizontal: 20,
    lineHeight: 21,
  },

  tile: {
    backgroundColor: GOLD_TINT,
    borderWidth: 2,
    borderColor: GOLD_OUTLINE,
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderRadius: 16,
    marginBottom: 14,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: GOLD,
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 4,
  },

  tileActive: {
    backgroundColor: GOLD,
    shadowOpacity: 0.3,
  },

  tileText: {
    fontSize: 18,
    fontWeight: "700",
    color: BLUE,
  },

  tileTextActive: {
    color: "#000",
  },

  check: {
    fontSize: 22,
    fontWeight: "900",
    color: BLUE,
  },

  continue: {
    position: "absolute",
    bottom: 26,
    backgroundColor: GOLD,
    width: "100%",
    paddingVertical: 18,
    borderRadius: 16,
    alignItems: "center",
    shadowColor: GOLD_OUTLINE,
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 6,
  },

  continueText: {
    color: "#000",
    fontWeight: "900",
    fontSize: 18,
  },
});
