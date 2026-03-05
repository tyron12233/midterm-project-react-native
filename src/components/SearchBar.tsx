import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../styles/theme';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
}

const SearchBar: React.FC<SearchBarProps> = ({ value, onChangeText, placeholder = "Search jobs..." }) => {
  return (
    <View style={styles.container}>
      <Ionicons name="search-outline" size={20} color={theme.colors.textSecondary} style={styles.icon} />
      <TextInput
        style={styles.input}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={theme.colors.textSecondary}
        clearButtonMode="while-editing"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.pastelBlue, // Using pastel for background
    borderRadius: theme.borderRadius.xl, // Pill shape
    paddingHorizontal: theme.spacing.m,
    paddingVertical: theme.spacing.s, // Adjust height
    marginBottom: theme.spacing.m,
    height: 48,
  },
  icon: {
    marginRight: theme.spacing.s,
  },
  input: {
    flex: 1,
    height: '100%',
    fontSize: 16,
    color: theme.colors.text,
  },
});

export default SearchBar;
