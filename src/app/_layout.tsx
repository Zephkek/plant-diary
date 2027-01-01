import { Stack } from 'expo-router';
import { PlantsProvider } from '@/context/PlantsContext';
import { colors } from '@/styles';

export default function RootLayout() {
  return (
    <PlantsProvider>
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: 'white' },
          headerShadowVisible: false,
          headerTintColor: colors.ink,
          contentStyle: { backgroundColor: 'white' },
        }}
      >
        <Stack.Screen name="index" options={{ title: 'My plants' }} />
        <Stack.Screen name="add" options={{ title: 'Add a plant', presentation: 'modal' }} />
        <Stack.Screen name="plant/[id]" options={{ title: 'Plant' }} />
      </Stack>
    </PlantsProvider>
  );
}
