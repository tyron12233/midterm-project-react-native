import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Platform, Image } from 'react-native';
import { Job } from '../types/job';
import { theme } from '../styles/theme';
import { Ionicons } from '@expo/vector-icons'; // Assuming Expo vector icons are available

interface JobCardProps {
  job: Job;
  isSaved: boolean;
  onSave: () => void;
  onApply: () => void;
}

const JobCard: React.FC<JobCardProps> = ({ job, isSaved, onSave, onApply }) => {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.titleContainer}>
          <Text style={styles.title} numberOfLines={2}>{job.title}</Text>
          <Text style={styles.company}>{job.companyName}</Text>
        </View>
        <TouchableOpacity 
          onPress={onSave} 
          style={[styles.saveButton, isSaved && styles.saveButtonSaved]}
        >
          <Text style={[styles.saveButtonText, isSaved && styles.saveButtonTextSaved]}>
            {isSaved ? "Saved" : "Save Job"}
          </Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.detailRow}>
        <Ionicons name="location-outline" size={16} color={theme.colors.textSecondary} />
        <Text style={styles.detailText}>{job.location || 'Remote'}</Text>
      </View>

      <View style={styles.detailRow}>
        <Ionicons name="cash-outline" size={16} color={theme.colors.textSecondary} />
        <Text style={styles.detailText}>{job.salary || 'Salary not disclosed'}</Text>
      </View>

      <View style={styles.actionContainer}>
        <TouchableOpacity 
          style={[styles.applyButton, isSaved && styles.applyButtonVariant]}
          onPress={onApply}
        >
          <Text style={styles.applyText}>Apply Now</Text>
        </TouchableOpacity>
        
        {/* Only need the Apply Button for now based on requirements for the Job Finder Screen card, 
           Save logic is handled by the bookmark icon */}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.card,
    borderRadius: 20, // Even more rounded
    padding: 20,
    marginBottom: 16,
    // iOS shadow
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    // Android elevation
    elevation: 3,
    // Removed border for cleaner look
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.s,
  },
  titleContainer: {
    flex: 1,
    marginRight: theme.spacing.s,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    color: theme.colors.text,
    marginBottom: 4,
  },
  company: {
    fontSize: 14,
    color: theme.colors.textSecondary,
    fontWeight: '500',
  },
  saveButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    backgroundColor: '#F2F2F7', // Light gray background by default
  },
  saveButtonSaved: {
    backgroundColor: theme.colors.pastelGreen,
  },
  saveButtonText: {
    fontSize: 13,
    fontWeight: '600',
    color: theme.colors.textSecondary,
  },
  saveButtonTextSaved: {
    color: '#2E7D32', // Darker green text for contrast on pastel
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.xs,
  },
  detailText: {
    marginLeft: theme.spacing.xs,
    color: theme.colors.textSecondary,
    fontSize: 14,
  },
  actionContainer: {
    marginTop: theme.spacing.m,
    flexDirection: 'row',
    justifyContent: 'flex-end',
  },
  applyButton: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.s,
    paddingHorizontal: theme.spacing.l,
    borderRadius: theme.borderRadius.l, // pill shape
  },
  applyButtonVariant: {
    backgroundColor: theme.colors.secondary,
  },
  applyText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
});

export default JobCard;
