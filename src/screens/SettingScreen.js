import React, { useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import Slider from "@react-native-community/slider";
import { useNavigation, useRoute } from "@react-navigation/native";
import BackButton from "../components/BackButton";   // ✅ NEW

export default function SettingScreen() {
  const navigation = useNavigation();
  const route = useRoute();

  const startTimer =
    typeof route.params?.timer === "number" ? route.params.timer : 10;

  const [interval, setInterval] = useState(startTimer);

  const saveAndReturn = () => {
    navigation.navigate("Home", { timer: interval });
  };

  return (
    <View style={styles.container}>

      {/* ✅ New back button (consistent across app) */}
      <BackButton />

      <Text style={styles.title}>⏳ Angel Timer</Text>

      <Text style={styles.label}>
        Interval: <Text style={styles.value}>{interval}s</Text>
      </Text>

      <Slider
        style={{ width: "90%", height: 40 }}
        minimumValue={5}
        maximumValue={60}
        step={5}
        value={interval}
        onValueChange={setInterval}
        minimumTrackTintColor="#FFD700"
        maximumTrackTintColor="#444"
        thumbTintColor="#FFD700"
      />

      <TouchableOpacity style={styles.button} onPress={saveAndReturn}>
        <Text style={styles.buttonText}>Save & Return</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "black",
    alignItems: "center",
    justifyContent: "center",
    padding: 24,
  },
  title: {
    color: "#FFD700",
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
  },
  label: { 
    color: "#fff",
    marginBottom: 8,
    fontSize: 16 
  },
  value: { 
    color: "#FFD700",
    fontWeight: "bold" 
  },
  button: {
    marginTop: 28,
    backgroundColor: "#FFD700",
    paddingVertical: 12,
    paddingHorizontal: 22,
    borderRadius: 20,
  },
  buttonText: { 
    color: "#000", 
    fontWeight: "bold",
    fontSize: 16 
  },
});
