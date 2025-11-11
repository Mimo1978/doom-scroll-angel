import React, { useEffect, useRef } from "react";
import { Animated, Dimensions, View } from "react-native";

const { width, height } = Dimensions.get("window");

export default function AnimatedAffirmationWings({ visible, children }) {
  const leftWingX = useRef(new Animated.Value(-200)).current;
  const rightWingX = useRef(new Animated.Value(200)).current;
  const floatX = useRef(new Animated.Value(0)).current;
  const floatY = useRef(new Animated.Value(0)).current;
  const flap = useRef(new Animated.Value(0)).current;

  /* -------------------------------
     ✅ FLAP ANIMATION
  --------------------------------*/
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(flap, { toValue: 1, duration: 800, useNativeDriver: true }),
        Animated.timing(flap, { toValue: 0, duration: 800, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  /* -------------------------------
     ✅ FLOATING DRIFT
  --------------------------------*/
  useEffect(() => {
    if (!visible) return;

    const loopFloat = () => {
      Animated.parallel([
        Animated.timing(floatX, {
          toValue: (Math.random() - 0.5) * width * 0.4,
          duration: 6000,
          useNativeDriver: true,
        }),
        Animated.timing(floatY, {
          toValue: (Math.random() - 0.5) * height * 0.25,
          duration: 6000,
          useNativeDriver: true,
        }),
      ]).start(loopFloat);
    };

    loopFloat();
  }, [visible]);

  /* -------------------------------
     ✅ SLIDE IN ENTRANCE
  --------------------------------*/
  useEffect(() => {
    if (!visible) return;

    leftWingX.setValue(-200);
    rightWingX.setValue(200);

    Animated.parallel([
      Animated.timing(leftWingX, {
        toValue: -10,     // ✅ your tuned value
        duration: 1200,
        useNativeDriver: true,
      }),
      Animated.timing(rightWingX, {
        toValue: 10,      // ✅ your tuned value
        duration: 1200,
        useNativeDriver: true,
      }),
    ]).start();
  }, [visible]);

  const flapInterpolate = flap.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "8deg"],
  });

  if (!visible) return null;

  return (
    <Animated.View
      style={{
        position: "absolute",
        top: height * 0.25,
        left: width * 0.5 - 150,
        transform: [{ translateX: floatX }, { translateY: floatY }],
        alignItems: "center",
        width: 300,
      }}
    >

      {/* ✅ LEFT WING — your exact values */}
      <Animated.Image
        source={require("../../assets/wings/wing-left.png")}
        style={{
          width: 65,
          height: 65,
          position: "absolute",
          top: -57,
          left: 95,
          transform: [
            { translateX: leftWingX },
            { rotate: flapInterpolate },
          ],
        }}
        resizeMode="contain"
      />

      {/* ✅ RIGHT WING — your exact values */}
      <Animated.Image
        source={require("../../assets/wings/wing-right.png")}
        style={{
          width: 65,
          height: 65,
          position: "absolute",
          top: -57,
          right: 95,
          transform: [
            { translateX: rightWingX },
            { rotate: flapInterpolate },
          ],
        }}
        resizeMode="contain"
      />

      {/* ✅ AFFIRMATION BOX */}
      <View style={{ width: "100%", alignItems: "center" }}>
        {children}
      </View>

    </Animated.View>
  );
}
