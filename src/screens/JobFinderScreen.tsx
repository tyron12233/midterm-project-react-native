import React, { useEffect, useState, useRef } from "react";
import { View, StyleSheet, Text, ActivityIndicator, Animated, FlatList } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Job } from "../types/job";
import { fetchJobs } from "../services/jobService";
import JobCard from "../components/JobCard";
import SearchBar from "../components/SearchBar";
import { theme } from "../styles/theme";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { RootStackParamList } from "../navigation/AppNavigator";
import { useSavedJobs } from "../context/SavedJobsContext";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const FadeInItem = ({ index, children }: { index: number; children: React.ReactNode }) => {
  const opacity = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(20)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 400,
        delay: index * 80,
        useNativeDriver: true,
      }),
      Animated.timing(translateY, {
        toValue: 0,
        duration: 400,
        delay: index * 80,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <Animated.View style={{ opacity, transform: [{ translateY }] }}>
      {children}
    </Animated.View>
  );
};

const JobFinderScreen: React.FC = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  const { savedJobIds, toggleSaveJob } = useSavedJobs();
  const navigation = useNavigation<NavigationProp>();
  const scrollY = useRef(new Animated.Value(0)).current;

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
    navigation.navigate("ApplicationForm", { job, from: "JobFinder" });
  };

  const headerScale = scrollY.interpolate({
    inputRange: [0, 50],
    outputRange: [1, 0.9],
    extrapolate: 'clamp',
  });

  const headerTranslateY = scrollY.interpolate({
    inputRange: [0, 50],
    outputRange: [0, -5],
    extrapolate: 'clamp',
  });

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 80],
    outputRange: [1, 0.8],
    extrapolate: 'clamp',
  });

  const searchTranslateY = scrollY.interpolate({
    inputRange: [0, 100],
    outputRange: [0, -10],
    extrapolate: 'clamp',
  });

  const renderItem = ({ item, index }: { item: Job; index: number }) => (
    <FadeInItem index={index}>
      <JobCard
        job={item}
        isSaved={savedJobIds.has(item.id)}
        onSave={() => handleSave(item)}
        onApply={() => handleApply(item)}
      />
    </FadeInItem>
  );

  return (
    <SafeAreaView style={styles.container} edges={["top"]}>
      <Animated.View style={[styles.heroContainer, {
        transform: [{ scale: headerScale }, { translateY: headerTranslateY }],
        opacity: headerOpacity,
      }]}>
        <View style={styles.headerRow}>
          <Text style={styles.heroTitle}>Jobs</Text>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>JD</Text>
          </View>
        </View>

        <Animated.View style={{ transform: [{ translateY: searchTranslateY }] }}>
          <SearchBar value={searchQuery} onChangeText={handleSearch} />
        </Animated.View>
      </Animated.View>

      <View style={styles.content}>
        {loading ? (
          <View style={styles.center}>
            <ActivityIndicator size="large" color={theme.colors.primary} />
            <Text style={styles.loadingText}>Fetching jobs...</Text>
          </View>
        ) : (
          <FlatList
            data={filteredJobs}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            onScroll={Animated.event(
              [{ nativeEvent: { contentOffset: { y: scrollY } } }],
              { useNativeDriver: true }
            )}
            scrollEventThrottle={16}
            ListHeaderComponent={
              <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>
                  {searchQuery
                    ? `Results for "${searchQuery}"`
                    : "Latest Opportunities"}
                </Text>
                <Text style={styles.resultCount}>{filteredJobs.length}</Text>
              </View>
            }
            ListEmptyComponent={
              <View style={styles.center}>
                <Text style={styles.emptyText}>No jobs found</Text>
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
    backgroundColor: "#FAFAFA", // Match bg
    zIndex: 1,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.s,
  },
  heroTitle: {
    fontSize: 34,
    fontWeight: "800",
    color: "#000",
    letterSpacing: -0.8,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#EAEAEA",
    justifyContent: "center",
    alignItems: "center",
  },
  avatarText: {
    color: "#333",
    fontWeight: "700",
    fontSize: 14,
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
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    marginTop: theme.spacing.xl * 2,
  },
  loadingText: {
    marginTop: theme.spacing.s,
    color: theme.colors.textSecondary,
  },
  emptyText: {
    fontSize: 16,
    color: theme.colors.textSecondary,
  },
});

export default JobFinderScreen;
