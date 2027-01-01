import * as Notifications from 'expo-notifications';
import { LogBox, Platform } from 'react-native';
import { Plant } from '@/types';
import { needsWater, nextWatering } from '@/utils/water';

LogBox.ignoreLogs(['expo-notifications']);

export async function planReminders(plants: Plant[]) {
  if (Platform.OS === 'web') return;
  const permission = await Notifications.requestPermissionsAsync();
  if (!permission.granted) return;

  await Notifications.cancelAllScheduledNotificationsAsync();
  for (const plant of plants) {
    if (needsWater(plant)) continue;
    await Notifications.scheduleNotificationAsync({
      identifier: plant.id,
      content: { title: `${plant.name} needs water`, body: plant.place },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: nextWatering(plant),
      },
    });
  }
}
