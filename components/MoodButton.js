import React from 'react';
import { Pressable, StyleSheet, Text } from 'react-native';

function MoodButton({ emoji, label, onPress, isSelected }) {
  return (
    <Pressable
      onPress={onPress}
      style={[styles.button, isSelected && styles.selectedButton]}
      accessibilityRole="button"
      accessibilityLabel={`Set mood to ${label}`}
    >
      <Text style={styles.emoji}>{emoji}</Text>
      <Text style={[styles.label, isSelected && styles.selectedLabel]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 104,
    minHeight: 84,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#d1d5db',
    backgroundColor: '#ffffff',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    paddingHorizontal: 10,
  },
  selectedButton: {
    backgroundColor: '#dbeafe',
    borderColor: '#2563eb',
  },
  emoji: {
    fontSize: 30,
    marginBottom: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  selectedLabel: {
    color: '#1d4ed8',
  },
});

export default MoodButton;
