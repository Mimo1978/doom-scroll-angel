import React, { useEffect, useState, useRef } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  Animated,
} from "react-native";
import BackButton from "../components/BackButton";
import { getAffirmations } from "../lib/supabase";
import AnimatedAffirmationWings from "../components/AnimatedAffirmationWings";
import { Audio } from "expo-av";
import angelChime from "../../assets/sounds/angel-chime.mp3";
import { useTrack } from "../context/TrackProvider";

const GOLD = "#E5C463";
const GOLD_OUTLINE = "#D4A73C";
const BLUE = "#1e3a8a";
const ANGEL_BG = "#E7ECF6";

export default function AffirmationsScreen() {
  const { affirmationCategories, customAffirmations = [] } = useTrack();

  const [affirmations, setAffirmations] = useState([]);
  const [current, setCurrent] = useState(null);
  const [visible, setVisible] = useState(false);

  const fadeAnim = useRef(new Animated.Value(0)).current;

  // ✅ Map preferences → Supabase category names
  const categoryMap = {
    mindfulness: "Calm",
    discipline: "Discipline",
    confidence: "Confidence",
    gratitude: "Gratitude",
    motivation: "Motivation",
  };

  const activeSupabaseCategories = affirmationCategories
    .map((c) => categoryMap[c])
    .filter(Boolean);

  // ✅ play angel sound
  const playAngelSound = async () => {
    try {
      const { sound } = await Audio.Sound.createAsync(angelChime, {
        shouldPlay: true,
      });
      sound.setOnPlaybackStatusUpdate((s) => {
        if (s.didJustFinish) sound.unloadAsync();
      });
    } catch (e) {
      console.warn("Angel sound error:", e);
    }
  };

  // ✅ Load filtered affirmations
  useEffect(() => {
    (async () => {
      const data = await getAffirmations();
      const arr = Array.isArray(data) ? data : [];

      const filtered = arr.filter((a) =>
        activeSupabaseCategories.includes(a.category)
      );

      const withCustom = [
        ...filtered,
        ...customAffirmations.map((txt) => ({ text: txt })),
      ];

      setAffirmations(withCustom);

      if (withCustom.length > 0) showAffirmation(withCustom[0]);
    })();
  }, []);

  // ✅ show affirmation (popup + wings + sound)
  const showAffirmation = (aff) => {
    setCurrent(aff);
    setVisible(true);

    fadeAnim.setValue(0);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 700,
      useNativeDriver: true,
    }).start();

    playAngelSound();
  };

  // ✅ Random generator
  const nextAffirmation = () => {
    if (!affirmations || affirmations.length === 0) return;

    const random =
      affirmations[Math.floor(Math.random() * affirmations.length)];

    showAffirmation(random);
  };

  return (
    <View style={styles.container}>
      <BackButton />

      {/* Header */}
      <View style={styles.headerBox}>
        <Image
          source={require("../../assets/images/angel.png")}
          style={styles.angelIcon}
        />
        <Text style={styles.title}>Your Angel Speaks</Text>
        <Text style={styles.subtitle}>
          Gentle reminders for a calmer, stronger mind
        </Text>
      </View>

      {/* ✅ WINGS + MESSAGE POPUP */}
      {visible && current && (
        <AnimatedAffirmationWings visible={visible}>
          <Animated.View style={[styles.popupBox, { opacity: fadeAnim }]}>
            <Text style={styles.messageText}>{current.text}</Text>

            <TouchableOpacity onPress={() => setVisible(false)}>
              <Text style={styles.dismiss}>Dismiss</Text>
            </TouchableOpacity>
          </Animated.View>
        </AnimatedAffirmationWings>
      )}

      {/* ✅ BUTTON FIXED AT BOTTOM */}
      <TouchableOpacity style={styles.btn} onPress={nextAffirmation}>
        <Text style={styles.btnText}>✨ Send Another</Text>
      </TouchableOpacity>
    </View>
  );
}

/* ---------------------- STYLES ---------------------- */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: ANGEL_BG,
    paddingTop: 40,
    paddingHorizontal: 20,
    alignItems: "center",
  },

  headerBox: {
    alignItems: "center",
    marginBottom: 40,
  },

  angelIcon: {
    width: 100,
    height: 100,
    marginBottom: 6,
  },

  title: {
    fontSize: 26,
    fontWeight: "900",
    color: BLUE,
  },

  subtitle: {
    fontSize: 15,
    color: "#6b6b6b",
    textAlign: "center",
    marginTop: 4,
    fontWeight: "600",
    width: "80%",
  },

  popupBox: {
    backgroundColor: "#fffbea",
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

  messageText: {
    fontSize: 18,
    textAlign: "center",
    color: BLUE,
    fontWeight: "700",
  },

  dismiss: {
    marginTop: 14,
    fontSize: 16,
    fontWeight: "900",
    color: "#2563eb",
  },

  btn: {
    position: "absolute",
    bottom: 30,
    backgroundColor: GOLD,
    width: "100%",
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: "center",
    shadowColor: GOLD_OUTLINE,
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },

  btnText: {
    color: "#000",
    fontWeight: "800",
    fontSize: 18,
  },
});
