import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors } from '@/colors';
import Stepper from '@/components/Stepper';
import { usePlants } from '@/context/PlantsContext';
import { keepPhoto } from '@/utils/photos';
import { DAY } from '@/utils/water';

export default function AddScreen() {
  const { addPlant } = usePlants();
  const [name, setName] = useState('');
  const [place, setPlace] = useState('');
  const [everyDays, setEveryDays] = useState(7);
  const [daysAgo, setDaysAgo] = useState(0);
  const [photoUri, setPhotoUri] = useState<string | undefined>();
  const [error, setError] = useState('');
  const [openedAt] = useState(Date.now());

  async function takePhoto() {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      setError('Camera access was refused. You can still choose a photo from the gallery.');
      return;
    }
    const result = await ImagePicker.launchCameraAsync({ allowsEditing: true, quality: 0.5 });
    if (!result.canceled) {
      setPhotoUri(result.assets[0].uri);
      setError('');
    }
  }

  async function pickPhoto() {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ['images'],
      allowsEditing: true,
      quality: 0.5,
    });
    if (!result.canceled) {
      setPhotoUri(result.assets[0].uri);
      setError('');
    }
  }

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
      id: Date.now().toString(),
      name: name.trim(),
      place: place.trim(),
      everyDays,
      lastWatered: openedAt - daysAgo * DAY,
      photoUri: keepPhoto(photoUri),
    });
    router.back();
  }

  return (
    <ScrollView contentContainerStyle={styles.screen} keyboardShouldPersistTaps="handled">
      {photoUri && <Image source={{ uri: photoUri }} style={styles.photo} />}
      <View style={styles.row}>
        <Pressable style={styles.secondary} onPress={takePhoto}>
          <Text style={styles.secondaryText}>📷 Take photo</Text>
        </Pressable>
        <Pressable style={styles.secondary} onPress={pickPhoto}>
          <Text style={styles.secondaryText}>🖼️ Choose photo</Text>
        </Pressable>
      </View>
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
  photo: {
    width: '100%',
    height: 220,
    borderRadius: 16,
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  secondary: {
    flex: 1,
    alignItems: 'center',
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.green,
    backgroundColor: colors.card,
  },
  secondaryText: {
    fontWeight: '600',
    color: colors.green,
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
