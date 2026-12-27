import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Image, ScrollView, Share, Text, View } from 'react-native';
import Button from '@/components/Button';
import WaterTank from '@/components/WaterTank';
import { usePlants } from '@/context/PlantsContext';
import { colors, styles } from '@/styles';
import { photoSource } from '@/utils/photos';
import { dateText, nextWatering, waterText } from '@/utils/water';

export default function PlantScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { plants, waterPlant, removePlant } = usePlants();
  const [asking, setAsking] = useState(false);
  const plant = plants.find((item) => item.id === id);

  if (!plant) {
    return <Text style={styles.message}>This plant is not in your diary.</Text>;
  }

  const share = () => {
    Share.share({ message: `${plant.name} (${plant.place}): ${waterText(plant)}` });
  };

  const remove = () => {
    removePlant(plant.id);
    router.back();
  };

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <View style={styles.hero}>
        <Image source={photoSource(plant.photoUri)} style={styles.heroPhoto} />
        <WaterTank plant={plant} big />
      </View>

      <View style={styles.details}>
        <Detail
          label="Water every"
          value={plant.everyDays === 1 ? 'day' : `${plant.everyDays} days`}
        />
        <Detail label="Last watered" value={dateText(plant.lastWatered)} />
        <Detail label="Next watering" value={dateText(nextWatering(plant))} />
      </View>

      {asking ? (
        <View style={styles.warning}>
          <Text style={styles.warningText}>Remove {plant.name} from your diary?</Text>
          <View style={styles.row}>
            <Button title="Cancel" color={colors.ink} onPress={() => setAsking(false)} />
            <Button title="Yes, remove" color={colors.red} filled onPress={remove} />
          </View>
        </View>
      ) : (
        <>
          <Button
            title="Watered today"
            color={colors.blue}
            filled
            onPress={() => waterPlant(plant.id)}
          />
          <View style={styles.row}>
            <Button title="Share" color={colors.green} onPress={share} />
            <Button title="Remove" color={colors.red} onPress={() => setAsking(true)} />
          </View>
        </>
      )}
    </ScrollView>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <View>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
  );
}
