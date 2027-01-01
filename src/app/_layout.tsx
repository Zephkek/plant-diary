import { Stack } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { PlantsProvider } from '@/context/PlantsContext';
import { colors } from '@/styles';

export default function RootLayout() {
  const insets = useSafeAreaInsets();

  return (
    <PlantsProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: 'white' },
          headerShadowVisible: false,
          headerTintColor: colors.ink,
          contentStyle: { backgroundColor: 'white', paddingBottom: insets.bottom },
        }}
      >
        <Stack.Screen name="index" options={{ title: 'My plants' }} />
        <Stack.Screen name="add" options={{ title: 'Add a plant', presentation: 'modal' }} />
        <Stack.Screen name="plant/[id]" options={{ title: 'Plant' }} />
      </Stack>
    </PlantsProvider>
  );
}
