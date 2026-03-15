import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

function MoodDisplay({ mood }) {
  return (
    <View style={styles.card}>
      <Text style={styles.emoji}>{mood.emoji}</Text>
      <Text style={styles.label}>{mood.label}</Text>
      {/* Short helper text for the currently selected mood */}
      <Text style={styles.description}>{mood.description}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '100%',
    maxWidth: 360,
    alignItems: 'center',
    borderRadius: 18,
    backgroundColor: '#ffffff',
    borderWidth: 1,
    borderColor: '#e5e7eb',
    paddingVertical: 24,
    paddingHorizontal: 18,
    marginBottom: 20,
    shadowColor: '#111827',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  emoji: {
    fontSize: 52,
    marginBottom: 8,
  },
  label: {
    fontSize: 26,
    fontWeight: '700',
    color: '#111827',
    marginBottom: 6,
  },
  description: {
    fontSize: 15,
    color: '#4b5563',
    textAlign: 'center',
    lineHeight: 21,
  },
});

export default MoodDisplay;
