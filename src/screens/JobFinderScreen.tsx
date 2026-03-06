import React, { useEffect, useState } from "react";
import {
  View,
  StyleSheet,
  Text,
  ActivityIndicator,
  FlatList,
  TouchableOpacity,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import { Job } from "../types/job";
import { fetchJobs } from "../services/jobService";
import JobCard from "../components/JobCard";
import SearchBar from "../components/SearchBar";
import { useSavedJobs } from "../context/SavedJobsContext";
import { useNavigation } from "../context/NavigationContext";
import { useTheme } from "../context/ThemeContext";

const JobFinderScreen: React.FC = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  const { savedJobIds, toggleSaveJob } = useSavedJobs();
  const { openApplicationForm, openJobDetails } = useNavigation();
  const { isDark, toggleTheme, theme } = useTheme();

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    setLoading(true);
    const fetchedJobs = await fetchJobs();
    setJobs(fetchedJobs);
    setFilteredJobs(fetchedJobs);
    setLoading(false);
  };

  const handleSearch = (text: string) => {
    setSearchQuery(text);
    if (text) {
      const filtered = jobs.filter(
        (job) =>
          job.title.toLowerCase().includes(text.toLowerCase()) ||
          job.companyName.toLowerCase().includes(text.toLowerCase()) ||
          job.location.toLowerCase().includes(text.toLowerCase()),
      );
      setFilteredJobs(filtered);
    } else {
      setFilteredJobs(jobs);
    }
  };

  const handleSave = (job: Job) => {
    toggleSaveJob(job);
  };

  const handleApply = (job: Job) => {
    openApplicationForm({ job, from: "JobFinder" });
  };

  const renderItem = ({ item }: { item: Job }) => (
    <JobCard
      job={item}
      isSaved={savedJobIds.has(item.id)}
      onPress={() => openJobDetails(item)}
      onSave={() => handleSave(item)}
      onApply={() => handleApply(item)}
    />
  );

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: theme.colors.surface }]}
      edges={["top"]}
    >
      <View
        style={[
          styles.heroContainer,
          { backgroundColor: theme.colors.surface },
        ]}
      >
        <View style={styles.headerRow}>
          <View>
            <Text style={[styles.heroTitle, { color: theme.colors.text }]}> 
              Discover
            </Text>
            <Text
              style={[
                styles.heroSubtitle,
                { color: theme.colors.textSecondary },
              ]}
            >
              Handpicked roles for your next move
            </Text>
          </View>
          <TouchableOpacity
            onPress={toggleTheme}
            style={[
              styles.themeToggle,
              { backgroundColor: theme.colors.searchBar },
            ]}
            activeOpacity={0.6}
          >
            <Ionicons
              name={isDark ? "sunny" : "moon"}
              size={20}
              color={isDark ? "#FF9F0A" : "#8E8E93"}
            />
          </TouchableOpacity>
        </View>

        <SearchBar value={searchQuery} onChangeText={handleSearch} />
      </View>

      <View style={styles.content}>
        {loading ? (
          <View style={styles.center}>
            <ActivityIndicator size="large" color={theme.colors.primary} />
            <Text
              style={[
                styles.loadingText,
                { color: theme.colors.textSecondary },
              ]}
            >
              Fetching jobs...
            </Text>
          </View>
        ) : (
          <FlatList
            data={filteredJobs}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            scrollEventThrottle={16}
            ListHeaderComponent={
              <View style={styles.sectionHeader}>
                <Text
                  style={[styles.sectionTitle, { color: theme.colors.text }]}
                >
                  {searchQuery
                    ? `Results for "${searchQuery}"`
                    : "Latest Opportunities"}
                </Text>
                <Text
                  style={[
                    styles.resultCount,
                    { color: theme.colors.textSecondary },
                  ]}
                >
                  {filteredJobs.length}
                </Text>
              </View>
            }
            ListEmptyComponent={
              <View style={styles.center}>
                <Text
                  style={[
                    styles.emptyText,
                    { color: theme.colors.textSecondary },
                  ]}
                >
                  No jobs found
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
    zIndex: 1,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  heroTitle: {
    fontSize: 34,
    fontWeight: "800",
    letterSpacing: -0.8,
  },
  heroSubtitle: {
    fontSize: 13,
    fontWeight: "500",
    marginTop: 2,
  },
  themeToggle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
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
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 64,
  },
  loadingText: {
    marginTop: 8,
  },
  emptyText: {
    fontSize: 16,
  },
});

export default JobFinderScreen;
