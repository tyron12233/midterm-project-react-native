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
      <View style={styles.heroContainer}>
        <View style={styles.headerRow}>
          <View>
            <Text style={styles.greetingText}>Hello, Candidate 👋</Text>
            <Text style={styles.heroTitle}>Find your{"\n"}perfect job</Text>
          </View>
          {/* Avatar Placeholder */}
          <View style={styles.avatar}>
             <Text style={styles.avatarText}>JD</Text>
          </View>
        </View>
        
        <SearchBar 
          value={searchQuery} 
          onChangeText={handleSearch} 
        />
      </View>

      <View style={styles.content}>
        <View style={styles.sectionHeader}>
           <Text style={styles.sectionTitle}>Recent Jobs</Text>
           <Text style={styles.resultCount}>{filteredJobs.length} Found</Text>
        </View>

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
    backgroundColor: '#FAFAFA', // Lighter background for the whole screen
  },
  heroContainer: {
    paddingHorizontal: theme.spacing.l,
    paddingTop: theme.spacing.m,
    paddingBottom: theme.spacing.l,
    backgroundColor: '#fff',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 10,
    },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 5,
    zIndex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.l,
  },
  greetingText: {
    fontSize: 16,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xs,
    fontWeight: '500',
  },
  heroTitle: {
    fontSize: 34,
    fontWeight: '800',
    color: theme.colors.text,
    lineHeight: 40,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: theme.colors.pastelBlue,
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: theme.colors.primary,
    fontWeight: 'bold',
    fontSize: 18,
  },
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing.l,
    marginTop: theme.spacing.l,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.m,
    paddingHorizontal: theme.spacing.xs,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: theme.colors.text,
  },
  resultCount: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    backgroundColor: theme.colors.pastelPurple,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    overflow: 'hidden',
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
