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
import { Job } from "../types/job";
import { theme } from "../styles/theme";

const SavedJobsScreen: React.FC = () => {
  const { savedJobs, removeJob } = useSavedJobs();
  const { openApplicationForm } = useNavigation();

  const handleApply = (job: Job) => {
    openApplicationForm({ job, from: "SavedJobs" });
  };

  const handleRemove = (job: Job) => {
    Alert.alert(
      "Remove Job",
      `Remove "${job.title}" from your saved jobs?`,
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Remove",
          style: "destructive",
          onPress: () => removeJob(job.id),
        },
      ],
    );
  };

  const renderItem = ({ item }: { item: Job }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.titleContainer}>
          <Text style={styles.title} numberOfLines={2}>
            {item.title}
          </Text>
          <Text style={styles.company}>{item.companyName}</Text>
        </View>
        <TouchableOpacity
          onPress={() => handleRemove(item)}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          style={styles.removeIconButton}
        >
          <Ionicons name="close-circle" size={22} color="#C7C7CC" />
        </TouchableOpacity>
      </View>

      <View style={styles.detailRow}>
        <Ionicons
          name="location-outline"
          size={15}
          color={theme.colors.textSecondary}
        />
        <Text style={styles.detailText}>{item.location || "Remote"}</Text>
      </View>

      <View style={styles.detailRow}>
        <Ionicons
          name="cash-outline"
          size={15}
          color={theme.colors.textSecondary}
        />
        <Text style={styles.detailText}>
          {item.salary || "Salary not disclosed"}
        </Text>
      </View>

      <View style={styles.actionRow}>
        <TouchableOpacity
          style={styles.applyButton}
          onPress={() => handleApply(item)}
          activeOpacity={0.7}
        >
          <Text style={styles.applyText}>Apply Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <View style={styles.heroContainer}>
        <Text style={styles.heroTitle}>Saved Jobs</Text>
      </View>

      <View style={styles.content}>
        {savedJobs.length === 0 ? (
          <View style={styles.emptyContainer}>
            <Ionicons
              name="bookmark-outline"
              size={48}
              color={theme.colors.textSecondary}
            />
            <Text style={styles.emptyTitle}>No saved jobs yet</Text>
            <Text style={styles.emptySubtitle}>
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
                <Text style={styles.sectionTitle}>Your Collection</Text>
                <Text style={styles.resultCount}>{savedJobs.length}</Text>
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
    backgroundColor: "#FAFAFA",
  },
  heroContainer: {
    paddingHorizontal: theme.spacing.m,
    paddingTop: theme.spacing.m,
    paddingBottom: theme.spacing.s,
  },
  heroTitle: {
    fontSize: 34,
    fontWeight: "800",
    color: "#000",
    letterSpacing: -0.8,
  },
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing.m,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: theme.spacing.m,
    marginTop: theme.spacing.s,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: theme.colors.text,
    marginRight: 8,
  },
  resultCount: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    fontWeight: "500",
  },
  listContent: {
    paddingBottom: theme.spacing.xl,
  },
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
    borderWidth: 0.5,
    borderColor: "#E5E5EA",
  },
  cardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: theme.spacing.s,
  },
  titleContainer: {
    flex: 1,
    marginRight: theme.spacing.s,
  },
  title: {
    fontSize: 17,
    fontWeight: "600",
    color: theme.colors.text,
    marginBottom: 3,
    letterSpacing: -0.2,
  },
  company: {
    fontSize: 14,
    color: theme.colors.textSecondary,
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
    color: theme.colors.textSecondary,
    fontSize: 13,
  },
  actionRow: {
    marginTop: 14,
    flexDirection: "row",
    justifyContent: "flex-end",
  },
  applyButton: {
    backgroundColor: theme.colors.primary,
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
    color: theme.colors.text,
    marginTop: theme.spacing.m,
  },
  emptySubtitle: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    marginTop: theme.spacing.xs,
  },
});

export default SavedJobsScreen;
