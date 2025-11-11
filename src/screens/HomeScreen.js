// ✅ NEW — tracking import
import { addSeconds } from "../services/tracking";

import BackButton from "../components/BackButton";
import * as Speech from "expo-speech";
import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  Animated,
  TouchableOpacity,
  Image,
  Switch,
} from "react-native";
import * as Haptics from "expo-haptics";
import { getAffirmations } from "../lib/supabase";
import AnimatedAffirmationWings from "../components/AnimatedAffirmationWings";
import { Audio } from "expo-av";
import angelChime from "../../assets/sounds/angel-chime.mp3";

const GOLD = "#E5C463";
const GOLD_OUTLINE = "#D4A73C";
const GOLD_TINT = "#FFF4D9";
const BLUE = "#1e3a8a";
const ANGEL_BG = "#E7ECF6";

export default function HomeScreen({ navigation, route }) {
  const dailyLimit = route.params?.dailyLimit ?? 30;
  const chosenApps = route.params?.chosenApps ?? [];

  const [alertInterval, setAlertInterval] = useState(60);
  const [soundOn, setSoundOn] = useState(true);

  const [elapsed, setElapsed] = useState(0);
  const [affirmations, setAffirmations] = useState([]);
  const [current, setCurrent] = useState(null);
  const [visible, setVisible] = useState(false);

  // ✅ OPTION A NEW LOGIC
  const [isActive, setIsActive] = useState(true);
  const lastActiveRef = useRef(Date.now());

  const markActive = () => {
    setIsActive(true);
    lastActiveRef.current = Date.now();
  };

  // ✅ popup fade animation
  const fadeAnim = useRef(new Animated.Value(0)).current;

  // ✅ header pulse
  const pulse = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1.05, duration: 1400, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1, duration: 1400, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  // ✅ load affirmations
  useEffect(() => {
    (async () => {
      const data = await getAffirmations();
      setAffirmations(Array.isArray(data) ? data : []);
    })();
  }, []);

  // ✅ ACTIVE/INACTIVE MONITOR (OPTION A core)
  useEffect(() => {
    const id = setInterval(() => {
      const diff = Date.now() - lastActiveRef.current;

      if (diff > 20000) {
        // After 20 sec of no interaction
        setIsActive(false);
      }
    }, 5000);

    return () => clearInterval(id);
  }, []);

  // ✅ main timer logic (fires ONLY when active)
  useEffect(() => {
    const id = setInterval(() => {
      if (!isActive) return;

      setElapsed((prev) => {
        const next = prev + 1;

        if (next >= dailyLimit * 60) {
          triggerDailyLimitReached();
          clearInterval(id);
        }

        if (alertInterval > 0 && next % alertInterval === 0) {
          triggerAngelAlert();
        }

        return next;
      });
    }, 1000);

    return () => clearInterval(id);
  }, [alertInterval, dailyLimit, isActive]);

  /* ----------------------------------------------------
     ✅ NEW — Track usage time in background
  -----------------------------------------------------*/
  useEffect(() => {
    if (!chosenApps || chosenApps.length === 0) return;

    const activeApp = chosenApps[0]; // Track under first selected app

    const id = setInterval(() => {
      if (isActive) {
        addSeconds(activeApp, 1).catch((err) =>
          console.warn("Tracking error:", err)
        );
      }
    }, 1000);

    return () => clearInterval(id);
  }, [chosenApps, isActive]);

  /* ✅ LOCAL ANGEL CHIME SOUND */
  const playAngelSound = async () => {
    try {
      const { sound } = await Audio.Sound.createAsync(
        angelChime,
        { shouldPlay: true }
      );
      sound.setOnPlaybackStatusUpdate((status) => {
        if (status.didJustFinish) sound.unloadAsync();
      });
    } catch (err) {
      console.warn("Angel sound error:", err);
    }
  };

  /* ✅ POPUP */
  const showPopup = (messageObj) => {
    markActive();
    setCurrent(messageObj);
    setVisible(true);

    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
    }).start();
  };

  /* ✅ DAILY LIMIT ALERT */
  const triggerDailyLimitReached = () => {
    showPopup({ text: "You've reached your daily limit. Time to rest. ✨" });

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);

    if (soundOn) {
      playAngelSound();
    }
  };

  /* ✅ REGULAR ANGEL ALERT */
  const triggerAngelAlert = () => {
    if (!isActive) return;

    try {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

      if (soundOn) {
        playAngelSound();
      }

      const msg =
        affirmations[Math.floor(Math.random() * affirmations.length)] ||
        { text: "Breathe, look around. This is earth. ✨" };

      showPopup(msg);
    } catch (err) {
      console.warn("Angel alert error:", err);
    }
  };

  const minuteOptions = [2, 5, 10, 15, 20];

  return (
    <View style={styles.container} onTouchStart={markActive}>
      <BackButton />

      <Image
        source={require("../../assets/images/angel.png")}
        style={styles.angelImage}
        resizeMode="contain"
      />

      <Text style={styles.title}>Doom Scroll Angel</Text>

      <Animated.Text style={[styles.subtitle, { transform: [{ scale: pulse }] }]}>
        Stay mindful while you scroll
      </Animated.Text>

      <Text style={styles.explainer}>
        Choose how often your <Text style={{ fontWeight: "800" }}>Angel Alerts</Text> appear.
        {"\n"}Alerts only fire when activity is detected.
      </Text>

      <Text style={styles.selectorLabel}>
        Angel Alerts: every{" "}
        <Text style={{ color: "#b45309", fontWeight: "800" }}>
          {Math.round(alertInterval / 60)} min
        </Text>
      </Text>

      <View style={styles.selectorRow}>
        {minuteOptions.map((m) => {
          const active = alertInterval === m * 60;
          return (
            <TouchableOpacity
              key={m}
              onPress={() => { markActive(); setAlertInterval(m * 60); }}
              style={[styles.timerButton, active && styles.timerButtonActive]}
            >
              <Text style={[styles.timerText, active && styles.timerTextActive]}>
                {m} min
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <Text style={styles.note}>💡 Alerts pause when inactive.</Text>

      <View style={styles.toggleRow}>
        <Text style={styles.toggleLabel}>Angel sound</Text>
        <Switch
          value={soundOn}
          onValueChange={(v) => { markActive(); setSoundOn(v); }}
          thumbColor={soundOn ? GOLD_OUTLINE : "#ccc"}
        />
      </View>

      <TouchableOpacity
  style={styles.testFloat}
  onPress={() => {
    markActive();
    if (soundOn) playAngelSound();
    showPopup({ text: "This is a floating angel message ✨" });
  }}
>
  <Text style={styles.testFloatText}>✅ Test Angel Alert</Text>
</TouchableOpacity>


      <TouchableOpacity
        style={styles.continue}
        onPress={() =>
          navigation.navigate("Stats", {
            dailyLimit,
            chosenApps,
            elapsed,
          })
        }
      >
        <Text style={styles.continueText}>Continue ✨</Text>
      </TouchableOpacity>

      {visible && current && (
        <AnimatedAffirmationWings visible={visible}>
          <Animated.View style={[styles.popupBox, { opacity: fadeAnim }]}>
            <Text style={styles.popupTitle}>Angel Message</Text>
            <Text style={styles.popupText}>{current?.text}</Text>

            <Pressable onPress={() => setVisible(false)}>
              <Text style={styles.dismiss}>Dismiss</Text>
            </Pressable>
          </Animated.View>
        </AnimatedAffirmationWings>
      )}
    </View>
  );
}

/* ---------------- STYLES ---------------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: ANGEL_BG,
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 40,
  },

  angelImage: {
    width: 180,
    height: 180,
    marginBottom: 10,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: BLUE,
    marginTop: 10,
  },

  subtitle: {
    marginTop: 6,
    color: GOLD,
    fontSize: 18,
    fontWeight: "700",
  },

  explainer: {
    marginTop: 12,
    textAlign: "center",
    color: "#6b6b6b",
    fontSize: 15,
  },

  selectorLabel: {
    color: "#b45309",
    fontSize: 16,
    marginTop: 18,
    fontWeight: "700",
  },

  selectorRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    marginTop: 10,
  },

  timerButton: {
    backgroundColor: GOLD_TINT,
    borderWidth: 2,
    borderColor: GOLD_OUTLINE,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 14,
    margin: 8,
  },

  timerButtonActive: {
    backgroundColor: GOLD,
  },

  timerText: {
    color: "#6b6b6b",
    fontWeight: "700",
    fontSize: 16,
  },

  timerTextActive: {
    color: "#000",
    fontWeight: "800",
  },

  note: {
    marginTop: 6,
    color: "#b0600f",
    fontWeight: "700",
  },

  toggleRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    width: "80%",
    marginTop: 14,
  },

  toggleLabel: {
    fontWeight: "700",
    color: "#333",
    marginRight: 10,
  },

  testFloat: {
    marginTop: 20,
    backgroundColor: BLUE,
    paddingVertical: 14,
    paddingHorizontal: 22,
    borderRadius: 12,
  },

  testFloatText: {
    color: "white",
    fontWeight: "800",
  },

  continue: {
    backgroundColor: GOLD,
    paddingVertical: 16,
    borderRadius: 14,
    width: "100%",
    alignItems: "center",
    marginTop: 20,
  },

  continueText: {
    color: "#000",
    fontSize: 18,
    fontWeight: "700",
  },

  popupBox: {
    backgroundColor: "#fff9d9",
    borderRadius: 22,
    padding: 26,
    width: "100%",
    alignItems: "center",

    borderWidth: 2,
    borderColor: GOLD_OUTLINE,
    shadowColor: GOLD_OUTLINE,
    shadowOpacity: 0.25,
    shadowRadius: 18,
  },

  popupTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#b45309",
    marginBottom: 8,
  },

  popupText: {
    fontSize: 16,
    textAlign: "center",
    color: "#444",
  },

  dismiss: {
    marginTop: 12,
    color: "#2563eb",
    fontWeight: "bold",
  },
});
