import { Directory, File, Paths } from 'expo-file-system';
import { Platform } from 'react-native';

export async function keepPhoto(uri: string) {
  if (Platform.OS === 'web') return uri;
  try {
    const folder = new Directory(Paths.document, 'photos');
    folder.create({ intermediates: true, idempotent: true });
    const source = new File(uri);
    const copy = new File(folder, Date.now() + source.extension);
    await source.copy(copy);
    return copy.uri;
  } catch {
    return uri;
  }
}
