import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const SavedJobsScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Saved Jobs Feature Check - TODO</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 18,
    color: 'gray',
  },
});

export default SavedJobsScreen;
