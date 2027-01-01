import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { useHeaderHeight } from 'expo-router/react-navigation';
import { useState } from 'react';
import { Image, KeyboardAvoidingView, ScrollView, Text, TextInput, View } from 'react-native';
import Button from '@/components/Button';
import Stepper from '@/components/Stepper';
import { usePlants } from '@/context/PlantsContext';
import { colors, styles } from '@/styles';
import { keepPhoto, photoSource } from '@/utils/photos';
import { DAY } from '@/utils/water';

export default function AddScreen() {
  const { addPlant } = usePlants();
  const headerHeight = useHeaderHeight();
  const [name, setName] = useState('');
  const [place, setPlace] = useState('');
  const [everyDays, setEveryDays] = useState(7);
  const [daysAgo, setDaysAgo] = useState(0);
  const [photoUri, setPhotoUri] = useState<string | undefined>();
  const [error, setError] = useState('');
  const [openedAt] = useState(Date.now());

  async function takePhoto() {
    setError('');
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      setError('The camera was refused. You can still choose a photo from the gallery.');
      return;
    }
    const result = await ImagePicker.launchCameraAsync({ allowsEditing: true, quality: 0.5 });
    if (!result.canceled) setPhotoUri(result.assets[0].uri);
  }

  async function choosePhoto() {
    setError('');
    const result = await ImagePicker.launchImageLibraryAsync({ allowsEditing: true, quality: 0.5 });
    if (!result.canceled) setPhotoUri(result.assets[0].uri);
  }

  function save() {
    if (name.trim() === '' || place.trim() === '') {
      setError('Please write a name and a place for your plant.');
      return;
    }
    addPlant({
      id: Date.now().toString(),
      name: name.trim(),
      place: place.trim(),
      everyDays: everyDays,
      lastWatered: openedAt - daysAgo * DAY,
      photoUri: keepPhoto(photoUri),
    });
    router.back();
  }

  return (
    <KeyboardAvoidingView
      style={styles.fill}
      behavior="padding"
      keyboardVerticalOffset={headerHeight}
    >
      <ScrollView contentContainerStyle={styles.page} keyboardShouldPersistTaps="handled">
        <Image source={photoSource(photoUri)} style={styles.formPhoto} />
        <View style={styles.row}>
          <Button title="Take photo" color={colors.green} onPress={takePhoto} />
          <Button title="Choose photo" color={colors.green} onPress={choosePhoto} />
        </View>

        <TextInput
          style={styles.input}
          placeholder="Name, for example Basil"
          placeholderTextColor={colors.grey}
          value={name}
          onChangeText={setName}
        />
        <TextInput
          style={styles.input}
          placeholder="Place, for example Bedroom window"
          placeholderTextColor={colors.grey}
          value={place}
          onChangeText={setPlace}
        />

        <View style={styles.row}>
          <Stepper
            label="Water every"
            unit={everyDays === 1 ? 'day' : 'days'}
            value={everyDays}
            min={1}
            onChange={setEveryDays}
          />
          <Stepper
            label="Last watered"
            unit={daysAgo === 1 ? 'day ago' : 'days ago'}
            value={daysAgo}
            min={0}
            onChange={setDaysAgo}
          />
        </View>

        {error !== '' && (
          <View style={styles.warning}>
            <Text style={styles.warningText}>{error}</Text>
          </View>
        )}
        <Button title="Save" color={colors.green} filled onPress={save} />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
