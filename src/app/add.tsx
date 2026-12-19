import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput } from 'react-native';
import { colors } from '@/colors';
import Stepper from '@/components/Stepper';
import { usePlants } from '@/context/PlantsContext';
import { DAY } from '@/utils/water';

export default function AddScreen() {
  const { addPlant } = usePlants();
  const [name, setName] = useState('');
  const [place, setPlace] = useState('');
  const [everyDays, setEveryDays] = useState(7);
  const [daysAgo, setDaysAgo] = useState(0);
  const [error, setError] = useState('');
  const [openedAt] = useState(Date.now());

  function save() {
    if (name.trim() === '') {
      setError('Please give your plant a name.');
      return;
    }
    if (place.trim() === '') {
      setError('Please write where your plant is.');
      return;
    }
    addPlant({
      name: name.trim(),
      place: place.trim(),
      everyDays,
      lastWatered: openedAt - daysAgo * DAY,
    });
    router.back();
  }

  return (
    <ScrollView contentContainerStyle={styles.screen} keyboardShouldPersistTaps="handled">
      <TextInput
        style={styles.input}
        placeholder="Name (for example Basil)"
        placeholderTextColor={colors.muted}
        value={name}
        onChangeText={setName}
      />
      <TextInput
        style={styles.input}
        placeholder="Place (for example Bedroom window)"
        placeholderTextColor={colors.muted}
        value={place}
        onChangeText={setPlace}
      />
      <Stepper label="Water every (days)" value={everyDays} min={1} onChange={setEveryDays} />
      <Stepper label="Last watered (days ago)" value={daysAgo} min={0} onChange={setDaysAgo} />
      {error !== '' && <Text style={styles.error}>{error}</Text>}
      <Pressable style={styles.button} onPress={save}>
        <Text style={styles.buttonText}>Save</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: {
    padding: 16,
    paddingBottom: 40,
    gap: 12,
  },
  input: {
    padding: 14,
    fontSize: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    color: colors.text,
    backgroundColor: colors.card,
  },
  error: {
    padding: 12,
    borderRadius: 12,
    color: colors.danger,
    backgroundColor: colors.warningLight,
  },
  button: {
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: colors.green,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 16,
  },
});
