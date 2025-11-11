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

const GOLD = "#E5C463";
const GOLD_OUTLINE = "#D4A73C";
const GOLD_TINT = "#FFF4D9";
const BLUE = "#1e3a8a";

export default function HomeScreen({ navigation, route }) {
  const dailyLimit = route.params?.dailyLimit ?? 30;
  const chosenApps = route.params?.chosenApps ?? [];

  const [alertInterval, setAlertInterval] = useState(60);
  const [soundOn, setSoundOn] = useState(true);

  const [elapsed, setElapsed] = useState(0);
  const [affirmations, setAffirmations] = useState([]);
  const [current, setCurrent] = useState(null);
  const [visible, setVisible] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;
  const floatAnim = useRef(new Animated.Value(0)).current;

  const pulse = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1.05, duration: 1400, useNativeDriver: true }),
        Animated.timing(pulse, { toValue: 1, duration: 1400, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  useEffect(() => {
    (async () => {
      const data = await getAffirmations();
      setAffirmations(Array.isArray(data) ? data : []);
    })();
  }, []);

  useEffect(() => {
    const id = setInterval(() => {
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
  }, [alertInterval, dailyLimit]);

  const triggerDailyLimitReached = () => {
    setCurrent({ text: "You've reached your daily limit. Time to rest. ✨" });
    setVisible(true);

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);

    if (soundOn) {
      Speech.speak("You've reached your daily limit. Time to rest.", {
        pitch: 1,
        rate: 0.9,
        language: "en-US",
      });
    }
  };

  const triggerAngelAlert = () => {
    try {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

      if (soundOn) {
        Speech.speak("ding", { pitch: 1.2, rate: 0.98, language: "en-US" });
      }

      fadeAnim.setValue(0);
      floatAnim.setValue(20);

      Animated.parallel([
        Animated.timing(fadeAnim, { toValue: 1, duration: 1200, useNativeDriver: true }),
        Animated.timing(floatAnim, { toValue: 0, duration: 1200, useNativeDriver: true }),
      ]).start();

      const msg =
        affirmations[Math.floor(Math.random() * affirmations.length)] ||
        { text: "Breathe. You’ve got this. ✨" };

      setCurrent(msg);
      setVisible(true);

      setTimeout(() => {
        Animated.timing(fadeAnim, { toValue: 0, duration: 800, useNativeDriver: true })
          .start(() => setVisible(false));
      }, 5000);
    } catch (err) {
      console.warn("Angel alert error:", err);
    }
  };

  const minuteOptions = [2, 5, 10, 15, 20];

  return (
    <View style={styles.container}>
      <BackButton />

      <Image
        source={require("../../assets/images/angel.png")}
        style={styles.angelImage}
        resizeMode="contain"
      />

      <Text style={styles.title}>Doom Scroll Angel</Text>

      <Animated.Text
        style={[styles.subtitle, { transform: [{ scale: pulse }] }]}
      >
        Stay mindful while you scroll
      </Animated.Text>

      <Text style={styles.explainer}>
        Choose how often your <Text style={{ fontWeight: "800" }}>Angel Alerts</Text> appear.
        {"\n"}When your daily limit is reached, your Angel will step in with a reminder.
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
              onPress={() => setAlertInterval(m * 60)}
              style={[styles.timerButton, active && styles.timerButtonActive]}
            >
              <Text style={[styles.timerText, active && styles.timerTextActive]}>
                {m} min
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <Text style={styles.note}>💡 You can adjust this anytime in Settings.</Text>

      <View style={styles.toggleRow}>
        <Text style={styles.toggleLabel}>Angel sound</Text>
        <Switch
          value={soundOn}
          onValueChange={setSoundOn}
          thumbColor={soundOn ? GOLD_OUTLINE : "#ccc"}
        />
      </View>

      <TouchableOpacity style={styles.testBtn} onPress={triggerAngelAlert}>
        <Text style={styles.testBtnText}>🔔 Test Angel Alert</Text>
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
        <Animated.View
          style={[
            styles.messageBox,
            { opacity: fadeAnim, transform: [{ translateY: floatAnim }] },
          ]}
        >
          <Text style={styles.messageTitle}>Angel Alert</Text>
          <Text style={styles.messageText}>{current?.text}</Text>

          <Pressable onPress={() => setVisible(false)}>
            <Text style={styles.dismiss}>Dismiss</Text>
          </Pressable>
        </Animated.View>
      )}
    </View>
  );
}

/* -------------------- STYLES ---------------------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAF7E8",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 40,
  },

  angelImage: { width: 180, height: 180, marginBottom: 10 },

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
    textShadowColor: "rgba(212,167,60,0.45)",
    textShadowOffset: { width: 0, height: 0 },
    textShadowRadius: 6,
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
    shadowColor: GOLD_OUTLINE,
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },

  timerButtonActive: {
    backgroundColor: GOLD,
    borderColor: GOLD_OUTLINE,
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
    justifyContent: "space-between",
    width: "80%",
    marginTop: 14,
  },

  toggleLabel: {
    fontWeight: "700",
    color: "#333",
  },

  testBtn: {
    marginTop: 10,
    backgroundColor: "#fff",
    borderWidth: 2,
    borderColor: GOLD_OUTLINE,
    paddingVertical: 10,
    paddingHorizontal: 18,
    borderRadius: 12,
  },

  testBtnText: {
    fontWeight: "700",
    color: "#333",
  },

  continue: {
    backgroundColor: GOLD,
    paddingVertical: 16,
    borderRadius: 14,
    width: "100%",
    alignItems: "center",
    marginTop: 20,
    shadowColor: GOLD_OUTLINE,
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 6,
  },

  continueText: {
    color: "#000",
    fontSize: 18,
    fontWeight: "700",
  },

  messageBox: {
    position: "absolute",
    bottom: 40,
    backgroundColor: "#fffbea",
    borderRadius: 20,
    padding: 22,
    width: "88%",
    alignItems: "center",
    shadowColor: GOLD,
    shadowOpacity: 0.9,
    shadowRadius: 20,
    elevation: 10,
  },

  messageTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#b45309",
    marginBottom: 8,
  },

  messageText: {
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
