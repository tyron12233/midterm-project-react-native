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
    backgroundColor: '#F2F2F7', // Standard iOS search bar background
    borderRadius: 10, // Standard iOS corner radius (approx)
    paddingHorizontal: theme.spacing.s + 2,
    height: 48, // Slightly taller
    marginHorizontal: 0, // Reset margin
  },
  icon: {
    marginRight: 6,
    opacity: 0.6,
  },
  input: {
    flex: 1,
    height: '100%',
    fontSize: 17, // Standard iOS body size
    color: '#000',
  },
});

export default SearchBar;
