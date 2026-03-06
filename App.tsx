import React from "react";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import AppNavigator from "./src/navigation/AppNavigator";
import { SavedJobsProvider } from "./src/context/SavedJobsContext";

export default function App() {
  return (
    <SafeAreaProvider>
      <SavedJobsProvider>
        <StatusBar style="auto" />
        <AppNavigator />
      </SavedJobsProvider>
    </SafeAreaProvider>
  );
}
