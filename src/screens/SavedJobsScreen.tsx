import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Alert,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { useSavedJobs } from "../context/SavedJobsContext";
import { useNavigation } from "../context/NavigationContext";
import { useTheme } from "../context/ThemeContext";
import { Job } from "../types/job";

const SavedJobsScreen: React.FC = () => {
  const { savedJobs, removeJob } = useSavedJobs();
  const { openApplicationForm, openJobDetails } = useNavigation();
  const { theme } = useTheme();

  const handleApply = (job: Job) => {
    openApplicationForm({ job, from: "SavedJobs" });
  };

  const handleRemove = (job: Job) => {
    Alert.alert("Remove Job", `Remove "${job.title}" from your saved jobs?`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Remove",
        style: "destructive",
        onPress: () => removeJob(job.id),
      },
    ]);
  };

  const renderItem = ({ item }: { item: Job }) => (
    <TouchableOpacity
      activeOpacity={0.88}
      onPress={() => openJobDetails(item)}
      style={[
        styles.card,
        {
          backgroundColor: theme.colors.card,
          borderColor: theme.colors.border,
        },
      ]}
    >
      <View style={styles.cardHeader}>
        <View style={styles.titleContainer}>
          <Text
            style={[styles.title, { color: theme.colors.text }]}
            numberOfLines={2}
          >
            {item.title}
          </Text>
          <Text style={[styles.company, { color: theme.colors.textSecondary }]}>
            {item.companyName}
          </Text>
        </View>
        <TouchableOpacity
          onPress={() => handleRemove(item)}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          style={styles.removeIconButton}
        >
          <Ionicons
            name="close-circle"
            size={22}
            color={theme.colors.removeIcon}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.detailRow}>
        <Ionicons
          name="location-outline"
          size={15}
          color={theme.colors.textSecondary}
        />
        <Text
          style={[styles.detailText, { color: theme.colors.textSecondary }]}
        >
          {item.location || "Remote"}
        </Text>
      </View>

      <View style={styles.detailRow}>
        <Ionicons
          name="cash-outline"
          size={15}
          color={theme.colors.textSecondary}
        />
        <Text
          style={[styles.detailText, { color: theme.colors.textSecondary }]}
        >
          {item.salary || "Salary not disclosed"}
        </Text>
      </View>

      <View
        style={[
          styles.descriptionBox,
          { backgroundColor: theme.colors.searchBar },
        ]}
      >
        <Text
          style={[styles.descriptionText, { color: theme.colors.textSecondary }]}
          numberOfLines={3}
        >
          {(item.description || "").trim() ||
            "Saved role with details ready for your next application."}
        </Text>
      </View>

      <View style={styles.actionRow}>
        <TouchableOpacity
          style={[
            styles.applyButton,
            { backgroundColor: theme.colors.primary },
          ]}
          onPress={() => handleApply(item)}
          activeOpacity={0.7}
        >
          <Text style={styles.applyText}>Apply Now</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.surface }]}
      edges={["top"]}
    >
      <View style={styles.heroContainer}>
        <Text style={[styles.heroTitle, { color: theme.colors.text }]}>
          Saved Jobs
        </Text>
      </View>

      <View style={styles.content}>
        {savedJobs.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons
              name="bookmark-outline"
              size={48}
              color={theme.colors.textSecondary}
            />
            <Text style={[styles.emptyTitle, { color: theme.colors.text }]}>
              No saved jobs yet
            </Text>
            <Text
              style={[
                styles.emptySubtitle,
                { color: theme.colors.textSecondary },
              ]}
            >
              Jobs you save will appear here
            </Text>
          </View>
        ) : (
          <FlatList
            data={savedJobs}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            ListHeaderComponent={
              <View style={styles.sectionHeader}>
                <Text
                  style={[styles.sectionTitle, { color: theme.colors.text }]}
                >
                  Your Collection
                </Text>
                <Text
                  style={[
                    styles.resultCount,
                    { color: theme.colors.textSecondary },
                  ]}
                >
                  {savedJobs.length}
                </Text>
              </View>
            }
          />
        )}
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  heroContainer: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  heroTitle: {
    fontSize: 34,
    fontWeight: "800",
    letterSpacing: -0.8,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    marginRight: 8,
  },
  resultCount: {
    fontSize: 14,
    fontWeight: "500",
  },
  listContent: {
    paddingBottom: 32,
  },
  card: {
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
    borderWidth: 0.5,
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 8,
  },
  titleContainer: {
    flex: 1,
    marginRight: 8,
  },
  title: {
    fontSize: 17,
    fontWeight: "600",
    marginBottom: 3,
    letterSpacing: -0.2,
  },
  company: {
    fontSize: 14,
    fontWeight: "500",
  },
  removeIconButton: {
    padding: 4,
    marginTop: -2,
  },
  detailRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 3,
  },
  detailText: {
    marginLeft: 6,
    fontSize: 13,
  },
  descriptionBox: {
    marginTop: 10,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  descriptionText: {
    fontSize: 13,
    lineHeight: 18,
  },
  actionRow: {
    marginTop: 14,
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  applyButton: {
    paddingVertical: 9,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  applyText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 14,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 16,
  },
  emptySubtitle: {
    fontSize: 14,
    marginTop: 4,
  },
});

export default SavedJobsScreen;
