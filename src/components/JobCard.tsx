import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Animated } from 'react-native';
import { Job } from '../types/job';
import { theme } from '../styles/theme';
import { Ionicons } from '@expo/vector-icons';

interface JobCardProps {
  job: Job;
  isSaved: boolean;
  onSave: () => void;
  onApply: () => void;
}

const JobCard: React.FC<JobCardProps> = ({ job, isSaved, onSave, onApply }) => {
  const scaleAnim = React.useRef(new Animated.Value(1)).current;

  const handleSavePress = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 1.3,
        duration: 120,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 120,
        useNativeDriver: true,
      }),
    ]).start();
    onSave();
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Text style={styles.title} numberOfLines={2}>{job.title}</Text>
          <Text style={styles.company}>{job.companyName}</Text>
        </View>
        <TouchableOpacity
          onPress={handleSavePress}
          style={styles.saveIconButton}
          hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
        >
          <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
            <Ionicons
              name={isSaved ? "bookmark" : "bookmark-outline"}
              size={22}
              color={isSaved ? theme.colors.primary : theme.colors.textSecondary}
            />
          </Animated.View>
        </TouchableOpacity>
      </View>

      <View style={styles.detailRow}>
        <Ionicons name="location-outline" size={15} color={theme.colors.textSecondary} />
        <Text style={styles.detailText}>{job.location || 'Remote'}</Text>
      </View>

      <View style={styles.detailRow}>
        <Ionicons name="cash-outline" size={15} color={theme.colors.textSecondary} />
        <Text style={styles.detailText}>{job.salary || 'Salary not disclosed'}</Text>
      </View>

      <View style={styles.actionContainer}>
        <TouchableOpacity
          style={styles.applyButton}
          onPress={onApply}
          activeOpacity={0.7}
        >
          <Text style={styles.applyText}>Apply Now</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 1,
    borderWidth: 0.5,
    borderColor: '#E5E5EA',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.s,
  },
  titleContainer: {
    flex: 1,
    marginRight: theme.spacing.s,
  },
  title: {
    fontSize: 17,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 3,
    letterSpacing: -0.2,
  },
  company: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    fontWeight: '500',
  },
  saveIconButton: {
    padding: 4,
    marginTop: -2,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 3,
  },
  detailText: {
    marginLeft: 6,
    color: theme.colors.textSecondary,
    fontSize: 13,
  },
  actionContainer: {
    marginTop: 14,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  applyButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: 9,
    paddingHorizontal: 20,
    borderRadius: 20,
  },
  applyText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
});

export default JobCard;
