import { router } from 'expo-router';
import { Image, TouchableOpacity } from 'react-native';
import WaterTank from '@/components/WaterTank';
import { styles } from '@/styles';
import { Plant } from '@/types';
import { photoSource } from '@/utils/photos';

type Props = {
  plant: Plant;
};

export default function PlantCard({ plant }: Props) {
  return (
    <TouchableOpacity style={styles.card} onPress={() => router.push(`/plant/${plant.id}`)}>
      <Image source={photoSource(plant.photoUri)} style={styles.cardPhoto} />
      <WaterTank plant={plant} />
    </TouchableOpacity>
  );
}
