import React, { useEffect, useRef } from "react";
import { Animated, Dimensions, View } from "react-native";

const { width } = Dimensions.get("window");

export default function AnimatedAffirmationWings({ visible, children }) {
  const flap = useRef(new Animated.Value(0)).current;

  // ✅ small wings (50% smaller)
  const WING = 16; 

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(flap, { toValue: 1, duration: 450, useNativeDriver: true }),
        Animated.timing(flap, { toValue: 0, duration: 450, useNativeDriver: true }),
      ])
    ).start();
  }, []);

  if (!visible) return null;

  const flapLeft = flap.interpolate({
    inputRange: [0, 1],
    outputRange: ["-10deg", "6deg"],
  });

  const flapRight = flap.interpolate({
    inputRange: [0, 1],
    outputRange: ["10deg", "-6deg"],
  });

  return (
    <View
      pointerEvents="box-none"
      style={{
        position: "absolute",
        top: 0, left: 0, right: 0, bottom: 0,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <View
        style={{
          width: Math.min(width * 0.85, 330),
          alignItems: "center",
          position: "relative",
        }}
      >

        {/* ✅ PERFECT ATTACHMENT POINT WITH ZERO PADDING */}
        <View
          pointerEvents="none"
          style={{
            position: "absolute",
            top: -WING * 0.8,   // ✅ EXACTLY touches top of message box
            height: WING,
            width: "100%",
            flexDirection: "row",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 50,
          }}
        >
          {/* ✅ LEFT WING */}
          <Animated.Image
            source={require("../../assets/wing-left.png")}
            style={{
              width: WING,
              height: WING,
              marginRight: -2,  // ✅ closes micro-gap from PNG alpha
              transform: [{ rotate: flapLeft }],
            }}
            resizeMode="contain"
          />

          {/* ✅ RIGHT WING */}
          <Animated.Image
            source={require("../../assets/wing-right.png")}
            style={{
              width: WING,
              height: WING,
              marginLeft: -2,
              transform: [{ rotate: flapRight }],
            }}
            resizeMode="contain"
          />
        </View>

        {/* ✅ CHILDREN = AFFIRMATION MESSAGE BOX */}
        <View style={{ width: "100%" }}>
          {children}
        </View>
      </View>
    </View>
  );
}
