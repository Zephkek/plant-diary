import { File, Paths } from 'expo-file-system';
import { Platform } from 'react-native';

export function keepPhoto(uri?: string) {
  if (!uri || Platform.OS === 'web') return uri;
  try {
    const photo = new File(uri);
    const copy = new File(Paths.document, Date.now() + photo.extension);
    photo.copySync(copy);
    return copy.uri;
  } catch {
    return uri;
  }
}

export function photoSource(uri?: string) {
  if (uri) return { uri };
  return require('@/assets/images/no-photo.png');
}
