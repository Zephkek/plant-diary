import { Link } from 'expo-router';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '@/colors';
import PlantCard from '@/components/PlantCard';
import { usePlants } from '@/context/PlantsContext';
import { needsWater, nextWatering } from '@/utils/water';

export default function HomeScreen() {
  const { plants, loaded } = usePlants();
  const thirsty = plants.filter((plant) => needsWater(plant)).length;
  const sorted = [...plants].sort((a, b) => nextWatering(a) - nextWatering(b));

  if (!loaded) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.green} />
        <Text style={styles.message}>Loading your plants...</Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      {plants.length > 0 && (
        <View style={[styles.summary, thirsty > 0 && styles.summaryThirsty]}>
          <Text style={[styles.summaryText, thirsty > 0 && styles.summaryTextThirsty]}>
            {thirsty > 0
              ? `💧 To water now: ${thirsty} of ${plants.length}`
              : '🌿 All your plants have enough water'}
          </Text>
        </View>
      )}
      <Link href="/add" asChild>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>+ Add a plant</Text>
        </Pressable>
      </Link>
      <FlatList
        data={sorted}
        keyExtractor={(plant) => plant.id}
        renderItem={({ item }) => (
          <Link href={{ pathname: '/plant/[id]', params: { id: item.id } }} asChild>
            <Pressable>
              <PlantCard plant={item} />
            </Pressable>
          </Link>
        )}
        ItemSeparatorComponent={Separator}
        ListEmptyComponent={<EmptyList />}
        contentContainerStyle={styles.list}
      />
    </View>
  );
}

function Separator() {
  return <View style={styles.separator} />;
}

function EmptyList() {
  return (
    <View style={styles.empty}>
      <Text style={styles.emptyIcon}>🌱</Text>
      <Text style={styles.emptyTitle}>No plants yet</Text>
      <Text style={styles.message}>Add your first plant to start your diary.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 16,
    paddingBottom: 0,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  message: {
    fontSize: 16,
    color: colors.muted,
    textAlign: 'center',
  },
  summary: {
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
    backgroundColor: colors.leaf,
  },
  summaryThirsty: {
    backgroundColor: colors.warningLight,
  },
  summaryText: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.green,
  },
  summaryTextThirsty: {
    color: colors.warning,
  },
  button: {
    padding: 14,
    borderRadius: 12,
    marginBottom: 16,
    alignItems: 'center',
    backgroundColor: colors.green,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '600',
    fontSize: 16,
  },
  list: {
    paddingBottom: 40,
  },
  separator: {
    height: 12,
  },
  empty: {
    alignItems: 'center',
    marginTop: 60,
    gap: 6,
  },
  emptyIcon: {
    fontSize: 56,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.text,
  },
});
