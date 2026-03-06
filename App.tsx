import React from "react";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import AppNavigator from "./src/navigation/AppNavigator";
import { SavedJobsProvider } from "./src/context/SavedJobsContext";
import { NavigationProvider } from "./src/context/NavigationContext";

export default function App() {
  return (
    <SafeAreaProvider>
      <SavedJobsProvider>
        <NavigationProvider>
          <StatusBar style="auto" />
          <AppNavigator />
        </NavigationProvider>
      </SavedJobsProvider>
    </SafeAreaProvider>
  );
}
