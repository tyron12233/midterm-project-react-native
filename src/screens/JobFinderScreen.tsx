import React, { useEffect, useState } from 'react';
import { View, StyleSheet, Text, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Animated, { 
  useSharedValue, 
  useAnimatedScrollHandler, 
  useAnimatedStyle, 
  interpolate, 
  Extrapolation,
  withDelay,
  withTiming,
  FadeInDown
} from 'react-native-reanimated';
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
  const scrollY = useSharedValue(0);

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

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: (event) => {
      scrollY.value = event.contentOffset.y;
    },
  });

  const headerStyle = useAnimatedStyle(() => {
    const titleScale = interpolate(
      scrollY.value,
      [0, 50],
      [1, 0.9], // Slightly shrink title
      Extrapolation.CLAMP
    );
    
    const titleTranslateY = interpolate(
        scrollY.value,
        [0, 50],
        [0, -5],
        Extrapolation.CLAMP
    );

    return {
      transform: [
          { scale: titleScale },
          { translateY: titleTranslateY }
      ],
      opacity: interpolate(scrollY.value, [0, 80], [1, 0.8], Extrapolation.CLAMP),
    };
  });
  
  const searchBarStyle = useAnimatedStyle(() => {
      const translateY = interpolate(
          scrollY.value,
          [0, 100],
          [0, -10],
          Extrapolation.CLAMP
      );
      
      return {
          transform: [{ translateY }],
      };
  });

  const renderItem = ({ item, index }: { item: Job, index: number }) => (
    <Animated.View 
      entering={FadeInDown.delay(index * 100).duration(600).springify()}
    >
      <JobCard
        job={item}
        isSaved={savedJobIds.has(item.id)}
        onSave={() => handleSave(item.id)}
        onApply={() => handleApply(item)}
      />
    </Animated.View>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <Animated.View style={[styles.heroContainer, headerStyle]}>
        <View style={styles.headerRow}>
          <Text style={styles.heroTitle}>Jobs</Text>
          {/* Minimal Avatar */}
          <View style={styles.avatar}>
             <Text style={styles.avatarText}>JD</Text>
          </View>
        </View>
        
        <Animated.View style={searchBarStyle}>
            <SearchBar 
            value={searchQuery} 
            onChangeText={handleSearch} 
            />
        </Animated.View>
      </Animated.View>

      <View style={styles.content}>
        {loading ? (
          <View style={styles.center}>
            <ActivityIndicator size="large" color={theme.colors.primary} />
            <Text style={styles.loadingText}>Fetching jobs...</Text>
          </View>
        ) : (
          <Animated.FlatList
            data={filteredJobs}
            renderItem={renderItem}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.listContent}
            showsVerticalScrollIndicator={false}
            onScroll={scrollHandler}
            scrollEventThrottle={16}
            ListHeaderComponent={
                <View style={styles.sectionHeader}>
                    <Text style={styles.sectionTitle}>
                        {searchQuery ? `Results for "${searchQuery}"` : "Latest Opportunities"}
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
    backgroundColor: '#FAFAFA', 
  },
  heroContainer: {
    paddingHorizontal: theme.spacing.m,
    paddingTop: theme.spacing.m,
    paddingBottom: theme.spacing.s,
    backgroundColor: '#FAFAFA', // Match bg
    zIndex: 1,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.s,
  },
  heroTitle: {
    fontSize: 34,
    fontWeight: '800', 
    color: '#000',
    letterSpacing: -0.8,
  },
  avatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#EAEAEA',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    color: '#333',
    fontWeight: '700',
    fontSize: 14,
  },
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing.m,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.m,
    marginTop: theme.spacing.s,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.colors.text,
    marginRight: 8,
  },
  resultCount: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    fontWeight: '500',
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
