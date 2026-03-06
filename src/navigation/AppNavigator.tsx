import React, { useRef, useEffect } from "react";
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  Modal,
  Animated,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import JobFinderScreen from "../screens/JobFinderScreen";
import SavedJobsScreen from "../screens/SavedJobsScreen";
import ApplicationFormScreen from "../screens/ApplicationFormScreen";
import { useSavedJobs } from "../context/SavedJobsContext";
import { useNavigation } from "../context/NavigationContext";

const AppNavigator = () => {
  const { currentTab, setCurrentTab, modalParams, closeApplicationForm } =
    useNavigation();
  const { savedJobs } = useSavedJobs();
  const fadeJobs = useRef(new Animated.Value(1)).current;
  const fadeSaved = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const isJobs = currentTab === "JobFinder";
    Animated.parallel([
      Animated.timing(fadeJobs, {
        toValue: isJobs ? 1 : 0,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(fadeSaved, {
        toValue: isJobs ? 0 : 1,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();
  }, [currentTab]);

  return (
    <View style={styles.container}>
      {/* Both screens always mounted — hidden via opacity + pointerEvents */}
      <Animated.View
        style={[styles.screen, { opacity: fadeJobs }]}
        pointerEvents={currentTab === "JobFinder" ? "auto" : "none"}
      >
        <JobFinderScreen />
      </Animated.View>
      <Animated.View
        style={[styles.screen, { opacity: fadeSaved }]}
        pointerEvents={currentTab === "SavedJobs" ? "auto" : "none"}
      >
        <SavedJobsScreen />
      </Animated.View>

      {/* Bottom tab bar */}
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={styles.tab}
          onPress={() => setCurrentTab("JobFinder")}
          activeOpacity={0.6}
        >
          <Ionicons
            name={currentTab === "JobFinder" ? "briefcase" : "briefcase-outline"}
            size={22}
            color={currentTab === "JobFinder" ? "#007AFF" : "#8E8E93"}
          />
          <Text
            style={[
              styles.tabLabel,
              { color: currentTab === "JobFinder" ? "#007AFF" : "#8E8E93" },
            ]}
          >
            Jobs
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.tab}
          onPress={() => setCurrentTab("SavedJobs")}
          activeOpacity={0.6}
        >
          <View>
            <Ionicons
              name={currentTab === "SavedJobs" ? "bookmark" : "bookmark-outline"}
              size={22}
              color={currentTab === "SavedJobs" ? "#007AFF" : "#8E8E93"}
            />
            {savedJobs.length > 0 && (
              <View style={styles.badge}>
                <Text style={styles.badgeText}>{savedJobs.length}</Text>
              </View>
            )}
          </View>
          <Text
            style={[
              styles.tabLabel,
              { color: currentTab === "SavedJobs" ? "#007AFF" : "#8E8E93" },
            ]}
          >
            Saved
          </Text>
        </TouchableOpacity>
      </View>

      {/* Application form modal */}
      <Modal
        visible={modalParams !== null}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={closeApplicationForm}
      >
        {modalParams && (
          <ApplicationFormScreen
            job={modalParams.job}
            from={modalParams.from}
            onClose={closeApplicationForm}
          />
        )}
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAFAFA",
  },
  screen: {
    ...StyleSheet.absoluteFillObject,
    bottom: 56,
  },
  tabBar: {
    flexDirection: "row",
    backgroundColor: "#FBFBFB",
    borderTopColor: "#E5E5EA",
    borderTopWidth: 0.5,
    paddingBottom: 22,
    paddingTop: 6,
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 2,
  },
  tabLabel: {
    fontSize: 10,
    fontWeight: "600",
    marginTop: 2,
  },
  badge: {
    position: "absolute",
    top: -4,
    right: -12,
    backgroundColor: "#FF3B30",
    borderRadius: 9,
    minWidth: 18,
    height: 18,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 4,
  },
  badgeText: {
    color: "#fff",
    fontSize: 11,
    fontWeight: "700",
  },
});

export default AppNavigator;
