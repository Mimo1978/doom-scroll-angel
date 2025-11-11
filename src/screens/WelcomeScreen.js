// src/screens/WelcomeScreen.js
import React, { useEffect, useRef } from "react";
import { View, Text, StyleSheet, Image, TouchableOpacity, Animated } from "react-native";

const ANGEL_BLUE = "#1e3a8a";
const GOLD = "#E5C463";
const GOLD_OUTLINE = "#D4A73C";
const GOLD_TINT = "#FFF4D9";

export default function WelcomeScreen({ navigation }) {
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, { toValue: 1.04, duration: 1500, useNativeDriver: true }),
        Animated.timing(pulseAnim, { toValue: 1, duration: 1500, useNativeDriver: true }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, []);

  return (
    <View style={styles.container}>
      <Image source={require("../../assets/images/angel.png")} style={styles.angel} resizeMode="contain" />
      <Text style={styles.welcomeText}>Welcome to</Text>

      <Animated.View style={[styles.titleBox, { transform: [{ scale: pulseAnim }] }]}>
        <Text style={styles.title}>DOOM SCROLL ANGEL</Text>
      </Animated.View>

      <Text style={styles.subtitle}>Your gentle companion for mindful, healthy screen time</Text>

      <View style={styles.bulletContainer}>
        <WingBullet text="Break the matrix scroll trance" />
        <WingBullet text="Science-backed cues & alerts" />
        <WingBullet text="Scroll with intention — not impulse" />
        <WingBullet text="Return to reality and clarity" />
      </View>

      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("AppSelection")}>
        <Text style={styles.buttonText}>Let’s Begin ✨</Text>
      </TouchableOpacity>
    </View>
  );
}

/* ------------------------------------------------------
 ✅ WingBullet — Pulse + Fade Flicker + Tiny Side Sway
-------------------------------------------------------*/
function WingBullet({ text }) {
  const pulse = useRef(new Animated.Value(1)).current;
  const fade = useRef(new Animated.Value(1)).current;
  const sway = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // ✅ Smooth pulse
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, {
          toValue: 1.12,
          duration: 1400,
          useNativeDriver: true,
        }),
        Animated.timing(pulse, {
          toValue: 1,
          duration: 1400,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // ✅ Fade in/out angel shimmer
    Animated.loop(
      Animated.sequence([
        Animated.timing(fade, {
          toValue: 0.55,
          duration: 900,
          useNativeDriver: true,
        }),
        Animated.timing(fade, {
          toValue: 1,
          duration: 900,
          useNativeDriver: true,
        }),
      ])
    ).start();

    // ✅ tiny sway movement (angel floating)
    Animated.loop(
      Animated.sequence([
        Animated.timing(sway, {
          toValue: 3,
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(sway, {
          toValue: -3,
          duration: 1200,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <View style={styles.bulletRow}>
      <Animated.View
        style={{
          width: 36,
          height: 36,
          justifyContent: "center",
          alignItems: "center",
          opacity: fade,                        // ✅ shimmer
          transform: [
            { scale: pulse },                   // ✅ pulse
            { translateX: sway },               // ✅ gentle sway
          ],
        }}
      >
        {/* ✅ Halo glow */}
        <View
          style={[
            styles.haloGlow,
            { opacity: 0.35, shadowRadius: 16 }
          ]}
        />

        <Image
          source={require("../../assets/icons/wings.png")}
          style={styles.bulletIcon}
          resizeMode="contain"
        />
      </Animated.View>

      <Text numberOfLines={1} style={styles.bulletText}>
        {text}
      </Text>
    </View>
  );
}



/* ------------------------------------------------------
                    ✅ STYLES
-------------------------------------------------------*/
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#E7ECF6",
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 25
  },

  angel: { width: 180, height: 180, marginBottom: 12 },

  welcomeText: { fontSize: 20, fontWeight: "700", color: ANGEL_BLUE, marginBottom: 8 },

  titleBox: {
    backgroundColor: GOLD_TINT,
    borderColor: GOLD_OUTLINE,
    borderWidth: 2,
    paddingVertical: 16,
    paddingHorizontal: 28,
    borderRadius: 16,
    shadowColor: GOLD_OUTLINE,
    shadowOpacity: 0.35,
    shadowRadius: 14,
    elevation: 8,
    marginBottom: 16,
  },

  title: {
    fontSize: 30,
    fontWeight: "800",
    color: GOLD,
    textShadowColor: "rgba(212,167,60,0.45)",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 8,
    textAlign: "center",
    letterSpacing: 0.5,
  },

  subtitle: {
    fontSize: 20,
    fontWeight: "700",
    color: ANGEL_BLUE,
    marginBottom: 22,
    textAlign: "center",
    lineHeight: 26,
  },

  bulletContainer: {
    width: "100%",
    marginBottom: 36,
    alignItems: "center",
  },

  bulletRow: {
    flexDirection: "row",
    alignItems: "center",
    width: "100%",
    maxWidth: 360,
    marginVertical: 6,
  },

  /* ✅ glowing halo behind icon */
  haloGlow: {
    position: "absolute",
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: GOLD,
    opacity: 0.25,
    shadowColor: GOLD,
    shadowOpacity: 0.8,
    shadowRadius: 12,
  },

  bulletIcon: {
    width: 32,
    height: 32,
  },

  bulletText: {
    fontSize: 16,
    fontWeight: "700",
    color: GOLD,
    flexShrink: 1,
    marginLeft: 10,
  },

  button: {
    backgroundColor: GOLD,
    paddingVertical: 15,
    borderRadius: 14,
    width: "100%",
    alignItems: "center",
    shadowColor: GOLD_OUTLINE,
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },

  buttonText: { color: "#000", fontSize: 18, fontWeight: "700" },
});
