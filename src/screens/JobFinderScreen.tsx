import React, { useEffect, useState } from 'react';
import { View, FlatList, StyleSheet, Text, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Job } from '../types/job';
import { fetchJobs } from '../services/jobService';
import JobCard from '../components/JobCard';
import SearchBar from '../components/SearchBar';
import { theme } from '../styles/theme';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

// Define navigation types roughly here or import them
type RootStackParamList = {
  JobFinder: undefined;
  SavedJobs: undefined;
  ApplicationForm: { job: Job };
};

type NavigationProp = NativeStackNavigationProp<RootStackParamList, 'JobFinder'>;

const JobFinderScreen: React.FC = () => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [filteredJobs, setFilteredJobs] = useState<Job[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [savedJobIds, setSavedJobIds] = useState<Set<string>>(new Set());

  const navigation = useNavigation<NavigationProp>();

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
      const filtered = jobs.filter(job => 
        job.title.toLowerCase().includes(text.toLowerCase()) ||
        job.companyName.toLowerCase().includes(text.toLowerCase()) ||
        job.location.toLowerCase().includes(text.toLowerCase())
      );
      setFilteredJobs(filtered);
    } else {
      setFilteredJobs(jobs);
    }
  };

  const handleSave = (jobId: string) => {
    setSavedJobIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(jobId)) {
        // Requirement says: "If this is clicked, change the text to 'Saved'. Only one of each job can be added... There must not be a duplicate."
        // Usually toggle, but if requirements imply one-way or unique constraints, a Set handles uniqueness naturally.
        // If I click again, does it unsave? "change text to Saved" implies state change.
        // I'll assume toggle behavior for better UX, but enforce uniqueness via Set.
        newSet.delete(jobId);
      } else {
        newSet.add(jobId);
      }
      return newSet;
    });
  };

  const handleApply = (job: Job) => {
    // Navigate to Application Form
    navigation.navigate('ApplicationForm', { job });
  };

  const renderItem = ({ item }: { item: Job }) => (
    <JobCard
      job={item}
      isSaved={savedJobIds.has(item.id)}
      onSave={() => handleSave(item.id)}
      onApply={() => handleApply(item)}
    />
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.content}>
        <Text style={styles.headerTitle}>Find Your Dream Job</Text>
        
        <SearchBar 
          value={searchQuery} 
          onChangeText={handleSearch} 
        />

        {loading ? (
          <View style={styles.center}>
            <ActivityIndicator size="large" color={theme.colors.primary} />
            <Text style={styles.loadingText}>Fetching jobs...</Text>
          </View>
        ) : (
          <FlatList
            data={filteredJobs}
            renderItem={renderItem}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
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
    backgroundColor: theme.colors.background,
  },
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing.m,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: theme.colors.text,
    marginTop: theme.spacing.m,
    marginBottom: theme.spacing.l,
  },
  listContent: {
    paddingBottom: theme.spacing.xl,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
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
