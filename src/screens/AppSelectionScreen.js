// src/screens/AppSelectionScreen.js
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  FlatList,
  Animated,
} from "react-native";
import BackButton from "../components/BackButton";

const GOLD = "#E5C463";
const GOLD_OUTLINE = "#D4A73C";
const GOLD_TINT = "#FFF4D9";
const BLUE = "#1e3a8a";
const ANGEL_BG = "#E7ECF6"; // ✅ New soft blue background

export default function AppSelectionScreen({ navigation }) {
  const [selectedApps, setSelectedApps] = useState([]);

  const apps = [
    { id: "instagram", name: "Instagram", icon: require("../../assets/icons/instagram.png") },
    { id: "tiktok", name: "TikTok", icon: require("../../assets/icons/tiktok.png") },
    { id: "youtube", name: "YouTube", icon: require("../../assets/icons/youtube.png") },
    { id: "x", name: "X", icon: require("../../assets/icons/x.png") },
    { id: "facebook", name: "Facebook", icon: require("../../assets/icons/facebook.png") },
    { id: "reddit", name: "Reddit", icon: require("../../assets/icons/reddit.png") },
  ];

  const getIconStyle = (id) => {
    if (id === "tiktok") return { width: 55, height: 55 };
    return { width: 50, height: 50 };
  };

  const toggleApp = (id) => {
    if (selectedApps.includes(id)) {
      setSelectedApps(selectedApps.filter((app) => app !== id));
    } else {
      setSelectedApps([...selectedApps, id]);
    }
  };

  return (
    <View style={styles.container}>
      <BackButton />

      <View style={styles.card}>
        <Text style={styles.title}>Which apps should I watch over?</Text>
        <Text style={styles.subtitle}>Select the apps you want to track</Text>

        <FlatList
          data={apps}
          numColumns={2}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.grid}
          renderItem={({ item }) => {
            const isSelected = selectedApps.includes(item.id);

            const scaleValue = new Animated.Value(isSelected ? 1.05 : 1);
            if (isSelected) {
              Animated.spring(scaleValue, {
                toValue: 1.05,
                friction: 6,
                useNativeDriver: true,
              }).start();
            }

            return (
              <TouchableOpacity onPress={() => toggleApp(item.id)} activeOpacity={0.9}>
                <Animated.View
                  style={[
                    styles.appTile,
                    isSelected && styles.selectedTile,
                    { transform: [{ scale: scaleValue }] },
                  ]}
                >
                  <Image source={item.icon} style={getIconStyle(item.id)} resizeMode="contain" />

                  <Text style={styles.appName}>{item.name}</Text>

                  {isSelected && (
                    <View style={styles.checkMarkWrapper}>
                      <Text style={styles.checkMark}>✓</Text>
                    </View>
                  )}
                </Animated.View>
              </TouchableOpacity>
            );
          }}
        />

        <TouchableOpacity
          style={[styles.button, selectedApps.length === 0 && { opacity: 0.4 }]}
          disabled={selectedApps.length === 0}
          onPress={() =>
            navigation.navigate("DailyGoal", {
              chosenApps: selectedApps,
            })
          }
        >
          <Text style={styles.buttonText}>Continue ✨</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

/* --------- Styles ---------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: ANGEL_BG, // ✅ Updated
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 20,
  },

  card: {
    backgroundColor: "#FFFFFF",
    width: "100%",
    borderRadius: 25,
    paddingVertical: 35,
    paddingHorizontal: 28,
    alignItems: "center",
    shadowColor: BLUE,
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 6,
  },

  title: {
    fontSize: 22,
    fontWeight: "800",
    textAlign: "center",
    marginBottom: 5,
    color: BLUE,
  },

  subtitle: {
    fontSize: 15,
    textAlign: "center",
    color: "#555",
    marginBottom: 22,
    fontWeight: "600",
  },

  grid: {
    justifyContent: "center",
    paddingBottom: 20,
  },

  appTile: {
    width: 140,
    height: 130,
    borderRadius: 18,
    backgroundColor: GOLD_TINT,
    margin: 10,
    alignItems: "center",
    justifyContent: "center",
    padding: 12,
    borderWidth: 2,
    borderColor: GOLD_OUTLINE,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 8,
  },

  selectedTile: {
    backgroundColor: "#FFE49C",
    borderColor: GOLD_OUTLINE,
    borderWidth: 3,
    shadowColor: GOLD_OUTLINE,
    shadowOpacity: 0.35,
    shadowRadius: 14,
    elevation: 8,
  },

  appName: {
    fontSize: 14,
    textAlign: "center",
    color: "#222",
    marginTop: 8,
    fontWeight: "700",
  },

  checkMarkWrapper: {
    position: "absolute",
    top: 8,
    right: 8,
    backgroundColor: BLUE,
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },

  checkMark: {
    color: "white",
    fontSize: 16,
    fontWeight: "800",
  },

  button: {
    backgroundColor: GOLD,
    paddingVertical: 16,
    borderRadius: 14,
    width: "100%",
    alignItems: "center",
    marginTop: 15,
    shadowColor: GOLD_OUTLINE,
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },

  buttonText: {
    color: "#000",
    fontSize: 18,
    fontWeight: "700",
  },
});
