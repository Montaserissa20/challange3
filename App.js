import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import MoodButton from './components/MoodButton';
import MoodDisplay from './components/MoodDisplay';
import { moods } from './constants/moods';

export default function App() {
  // Keep the selected mood in the parent so children stay reusable.
  const [selectedMood, setSelectedMood] = useState(moods[0]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Developer Mood Tracker</Text>

        <MoodDisplay mood={selectedMood} />

        <View style={styles.buttonsContainer}>
          {moods.map((mood) => (
            <MoodButton
              key={mood.id}
              emoji={mood.emoji}
              label={mood.label}
              onPress={() => setSelectedMood(mood)}
              isSelected={selectedMood.id === mood.id}
            />
          ))}
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f3f5f7',
  },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 18,
    paddingVertical: 24,
  },
  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#1f2937',
    marginBottom: 22,
    textAlign: 'center',
  },
  buttonsContainer: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
    marginTop: 10,
  },
});
