import { Image, StyleSheet, Text, View } from 'react-native';
import { colors } from '@/colors';
import WaterBar from '@/components/WaterBar';
import { Plant } from '@/types';
import { needsWater, waterLevel, waterText } from '@/utils/water';

type Props = {
  plant: Plant;
};

export default function PlantCard({ plant }: Props) {
  const thirsty = needsWater(plant);

  return (
    <View style={[styles.card, thirsty && styles.cardThirsty]}>
      {plant.photoUri ? (
        <Image source={{ uri: plant.photoUri }} style={styles.photo} />
      ) : (
        <View style={styles.noPhoto}>
          <Text style={styles.leaf}>🌱</Text>
        </View>
      )}
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={1}>
          {plant.name}
        </Text>
        <Text style={styles.place} numberOfLines={1}>
          📍 {plant.place}
        </Text>
        <Text style={[styles.status, thirsty && styles.statusThirsty]}>{waterText(plant)}</Text>
        <WaterBar level={waterLevel(plant)} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    gap: 14,
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  cardThirsty: {
    borderColor: colors.warning,
  },
  photo: {
    width: 92,
    height: 92,
    borderRadius: 12,
  },
  noPhoto: {
    width: 92,
    height: 92,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.leaf,
  },
  leaf: {
    fontSize: 36,
  },
  info: {
    flex: 1,
    justifyContent: 'center',
    gap: 4,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
  },
  place: {
    color: colors.muted,
  },
  status: {
    marginTop: 4,
    marginBottom: 2,
    fontWeight: '600',
    color: colors.water,
  },
  statusThirsty: {
    color: colors.warning,
  },
});
