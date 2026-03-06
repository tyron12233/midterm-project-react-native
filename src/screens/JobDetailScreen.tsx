import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Job } from "../types/job";
import { useTheme } from "../context/ThemeContext";
import { useSavedJobs } from "../context/SavedJobsContext";
import { useNavigation } from "../context/NavigationContext";
import { theme as baseTheme } from "../styles/theme";

interface JobDetailScreenProps {
  job: Job;
  onClose: () => void;
}

const JobDetailScreen: React.FC<JobDetailScreenProps> = ({ job, onClose }) => {
  const { theme } = useTheme();
  const { currentTab, openApplicationFormAfterDetailsClose } = useNavigation();
  const { isJobSaved, toggleSaveJob } = useSavedJobs();

  const saved = isJobSaved(job.id);

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.surface }]}
      edges={["top"]}
    >
      <View style={[styles.header, { borderBottomColor: theme.colors.border }]}>
        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
          <Ionicons name="chevron-back" size={24} color={theme.colors.text} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: theme.colors.text }]}>Job Details</Text>
        <TouchableOpacity
          onPress={() => toggleSaveJob(job)}
          style={styles.saveButton}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Ionicons
            name={saved ? "bookmark" : "bookmark-outline"}
            size={22}
            color={saved ? theme.colors.primary : theme.colors.textSecondary}
          />
        </TouchableOpacity>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={[styles.heroCard, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
          <Text style={[styles.title, { color: theme.colors.text }]}>{job.title}</Text>
          <Text style={[styles.company, { color: theme.colors.textSecondary }]}>{job.companyName}</Text>

          <View style={styles.metaRow}>
            <Ionicons name="location-outline" size={16} color={theme.colors.textSecondary} />
            <Text style={[styles.metaText, { color: theme.colors.textSecondary }]}>
              {job.location || "Remote"}
            </Text>
          </View>
          <View style={styles.metaRow}>
            <Ionicons name="cash-outline" size={16} color={theme.colors.textSecondary} />
            <Text style={[styles.metaText, { color: theme.colors.textSecondary }]}>
              {job.salary || "Salary not disclosed"}
            </Text>
          </View>
        </View>

        <View style={[styles.section, { backgroundColor: theme.colors.card, borderColor: theme.colors.border }]}>
          <Text style={[styles.sectionTitle, { color: theme.colors.text }]}>Full Description</Text>
          <Text style={[styles.description, { color: theme.colors.textSecondary }]}> 
            {(job.description || "").trim() ||
              "No detailed job description was provided by the API for this listing."}
          </Text>
        </View>
      </ScrollView>

      <View style={[styles.footer, { borderTopColor: theme.colors.border, backgroundColor: theme.colors.tabBar }]}>
        <TouchableOpacity
          style={[styles.applyButton, { backgroundColor: theme.colors.primary }]}
          onPress={() => {
            openApplicationFormAfterDetailsClose({
              job,
              from: currentTab === "SavedJobs" ? "SavedJobs" : "JobFinder",
            });
          }}
        >
          <Text style={styles.applyText}>Apply for this Role</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderBottomWidth: 0.5,
    paddingHorizontal: baseTheme.spacing.m,
    paddingVertical: baseTheme.spacing.s,
  },
  closeButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  saveButton: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
  headerTitle: {
    fontSize: 17,
    fontWeight: "700",
  },
  content: {
    padding: baseTheme.spacing.m,
    paddingBottom: baseTheme.spacing.xl,
  },
  heroCard: {
    borderRadius: 16,
    borderWidth: 0.5,
    padding: baseTheme.spacing.m,
    marginBottom: baseTheme.spacing.m,
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    letterSpacing: -0.4,
  },
  company: {
    marginTop: 4,
    fontSize: 15,
    fontWeight: "500",
    marginBottom: baseTheme.spacing.s,
  },
  metaRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
  metaText: {
    marginLeft: 6,
    fontSize: 14,
  },
  section: {
    borderRadius: 16,
    borderWidth: 0.5,
    padding: baseTheme.spacing.m,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 8,
  },
  description: {
    fontSize: 14,
    lineHeight: 22,
  },
  footer: {
    borderTopWidth: 0.5,
    paddingHorizontal: baseTheme.spacing.m,
    paddingVertical: baseTheme.spacing.s,
  },
  applyButton: {
    borderRadius: 14,
    alignItems: "center",
    paddingVertical: 14,
  },
  applyText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});

export default JobDetailScreen;
