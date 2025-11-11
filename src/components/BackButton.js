import React from "react";
import { TouchableOpacity, Text, StyleSheet } from "react-native";
import { useNavigation } from "@react-navigation/native";

export default function BackButton() {
  const nav = useNavigation();
  return (
    <TouchableOpacity onPress={() => nav.goBack()} style={styles.btn}>
      <Text style={styles.txt}>← Back</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  btn: { paddingVertical: 8, paddingHorizontal: 4, alignSelf: "flex-start" },
  txt: { fontSize: 16, fontWeight: "700", color: "#1e3a8a" },
});
