// App.js
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Context
import TrackProvider from "./src/context/TrackProvider.js";

// Screens
import WelcomeScreen from "./src/screens/WelcomeScreen.js";
import AppSelectionScreen from "./src/screens/AppSelectionScreen.js";
import DailyGoalScreen from "./src/screens/DailyGoalScreen.js";
import HomeScreen from "./src/screens/HomeScreen.js";
import SettingScreen from "./src/screens/SettingScreen.js";
import StatsScreen from "./src/screens/StatsScreen.js";
import ReportsScreen from "./src/screens/ReportsScreen.js";
import AffirmationPreferencesScreen from "./src/screens/AffirmationPreferencesScreen.js";
import AffirmationsScreen from "./src/screens/AffirmationsScreen.js";   // ✅ FIX — ADDED

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <TrackProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Welcome"
          screenOptions={{ headerShown: false }}
        >
          <Stack.Screen name="Welcome" component={WelcomeScreen} />
          <Stack.Screen name="AppSelection" component={AppSelectionScreen} />
          <Stack.Screen name="DailyGoal" component={DailyGoalScreen} />
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Stats" component={StatsScreen} />
          <Stack.Screen name="Settings" component={SettingScreen} />
          <Stack.Screen name="Reports" component={ReportsScreen} />
          <Stack.Screen name="AffirmationPreferences" component={AffirmationPreferencesScreen} />

          {/* ✅ NEW — the missing screen */}
          <Stack.Screen name="Affirmations" component={AffirmationsScreen} />

        </Stack.Navigator>
      </NavigationContainer>
    </TrackProvider>
  );
}
