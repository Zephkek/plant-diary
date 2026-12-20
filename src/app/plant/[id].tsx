import { Link, Stack, useLocalSearchParams } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors } from '@/colors';
import WaterBar from '@/components/WaterBar';
import { usePlants } from '@/context/PlantsContext';
import { needsWater, nextWatering, waterLevel, waterText } from '@/utils/water';

export default function PlantScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { plants, loaded, waterPlant } = usePlants();
  const plant = plants.find((candidate) => candidate.id === id);

  if (!plant) {
    return (
      <View style={styles.screen}>
        <Text style={styles.name}>
          {loaded ? 'This plant does not exist (anymore).' : 'Loading...'}
        </Text>
        <Link href="/" style={styles.link}>
          Back to the list
        </Link>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <Stack.Screen options={{ title: plant.name }} />
      {plant.photoUri ? (
        <Image source={{ uri: plant.photoUri }} style={styles.photo} />
      ) : (
        <View style={styles.noPhoto}>
          <Text style={styles.leaf}>🌱</Text>
        </View>
      )}
      <Text style={styles.name}>{plant.name}</Text>
      <Text style={styles.place}>📍 {plant.place}</Text>
      <View style={styles.card}>
        <Text style={[styles.status, needsWater(plant) && styles.statusThirsty]}>
          {waterText(plant)}
        </Text>
        <WaterBar level={waterLevel(plant)} />
        <Detail
          label="How often"
          value={plant.everyDays === 1 ? 'every day' : `every ${plant.everyDays} days`}
        />
        <Detail label="Last watered" value={new Date(plant.lastWatered).toLocaleDateString()} />
        <Detail label="Next watering" value={new Date(nextWatering(plant)).toLocaleDateString()} />
      </View>
      <Pressable style={styles.button} onPress={() => waterPlant(plant.id)}>
        <Text style={styles.buttonText}>💧 Watered today</Text>
      </Pressable>
    </ScrollView>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.detail}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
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
    height: 260,
    borderRadius: 16,
  },
  noPhoto: {
    height: 160,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.leaf,
  },
  leaf: {
    fontSize: 64,
  },
  name: {
    fontSize: 26,
    fontWeight: '700',
    color: colors.text,
  },
  place: {
    fontSize: 16,
    color: colors.muted,
  },
  card: {
    gap: 12,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  status: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.water,
  },
  statusThirsty: {
    color: colors.warning,
  },
  detail: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  detailLabel: {
    fontSize: 16,
    color: colors.muted,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  button: {
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
    backgroundColor: colors.water,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 16,
  },
  link: {
    fontSize: 16,
    color: colors.green,
  },
});
