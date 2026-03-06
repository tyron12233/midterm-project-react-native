import React from "react";
import { View, TouchableOpacity, Text, StyleSheet, Modal } from "react-native";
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

  return (
    <View style={styles.container}>
      {/* Screen content */}
      <View style={styles.content}>
        {currentTab === "JobFinder" ? <JobFinderScreen /> : <SavedJobsScreen />}
      </View>

      {/* Bottom tab bar */}
      <View style={styles.tabBar}>
        <TouchableOpacity
          style={styles.tab}
          onPress={() => setCurrentTab("JobFinder")}
        >
          <Ionicons
            name="briefcase-outline"
            size={24}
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
        >
          <View>
            <Ionicons
              name="bookmark-outline"
              size={24}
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
  },
  content: {
    flex: 1,
  },
  tabBar: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    borderTopColor: "#E5E5EA",
    borderTopWidth: 0.5,
    paddingBottom: 20,
    paddingTop: 8,
  },
  tab: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  tabLabel: {
    fontSize: 11,
    fontWeight: "600",
    marginTop: 2,
  },
  badge: {
    position: "absolute",
    top: -4,
    right: -10,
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
