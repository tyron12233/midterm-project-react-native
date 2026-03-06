import React from "react";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import AppNavigator from "./src/navigation/AppNavigator";
import { SavedJobsProvider } from "./src/context/SavedJobsContext";
import { NavigationProvider } from "./src/context/NavigationContext";
import { ThemeProvider } from "./src/context/ThemeContext";

export default function App() {
  return (
    <SafeAreaProvider>
      <ThemeProvider>
        <SavedJobsProvider>
          <NavigationProvider>
            <StatusBar style="auto" />
            <AppNavigator />
          </NavigationProvider>
        </SavedJobsProvider>
      </ThemeProvider>
    </SafeAreaProvider>
  );
}
