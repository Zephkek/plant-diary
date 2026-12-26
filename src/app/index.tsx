import { router } from 'expo-router';
import { FlatList, Image, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Button from '@/components/Button';
import PlantCard from '@/components/PlantCard';
import { usePlants } from '@/context/PlantsContext';
import { colors, styles } from '@/styles';
import { needsWater, nextWatering } from '@/utils/water';

export default function HomeScreen() {
  const { plants, loaded } = usePlants();

  if (!loaded) {
    return <Text style={styles.message}>Loading your plants...</Text>;
  }

  const sorted = [...plants].sort((a, b) => nextWatering(a) - nextWatering(b));
  const thirsty = plants.filter((plant) => needsWater(plant)).length;

  let headline = 'All your plants are watered';
  if (thirsty === 1) headline = '1 plant needs water';
  if (thirsty > 1) headline = `${thirsty} plants need water`;
  if (plants.length === 0) headline = 'No plants yet';

  return (
    <SafeAreaView style={styles.screen} edges={['bottom']}>
      <FlatList
        data={sorted}
        keyExtractor={(plant) => plant.id}
        renderItem={({ item }) => <PlantCard plant={item} />}
        ListHeaderComponent={<Text style={styles.headline}>{headline}</Text>}
        ListEmptyComponent={<EmptyList />}
        contentContainerStyle={styles.list}
      />
      <Button title="Add a plant" color={colors.green} filled onPress={() => router.push('/add')} />
    </SafeAreaView>
  );
}

function EmptyList() {
  return (
    <>
      <Image source={require('@/assets/images/empty-pot.png')} style={styles.emptyPicture} />
      <Text style={styles.message}>Add your first plant and follow its water level here.</Text>
    </>
  );
}
