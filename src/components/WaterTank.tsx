import { Text, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { styles } from '@/styles';
import { Plant } from '@/types';
import { needsWater, waterLevel, waterText } from '@/utils/water';

type Props = {
  plant: Plant;
  big?: boolean;
};

export default function WaterTank({ plant, big }: Props) {
  const dry = needsWater(plant);

  return (
    <View style={[styles.tank, dry && styles.tankDry]}>
      <Animated.View
        style={[
          styles.water,
          { height: `${waterLevel(plant)}%`, transitionProperty: 'height', transitionDuration: 1200 },
        ]}
      >
        <Animated.Image
          source={require('@/assets/images/wave.png')}
          style={[
            styles.wave,
            {
              animationName: {
                from: { transform: [{ translateX: 0 }] },
                to: { transform: [{ translateX: -70 }] },
              },
              animationDuration: 3000,
              animationTimingFunction: 'linear',
              animationIterationCount: 'infinite',
            },
          ]}
        />
      </Animated.View>
      <Text style={[styles.name, big && styles.nameBig]} numberOfLines={1}>
        {plant.name}
      </Text>
      <Text style={[styles.place, big && styles.placeBig]} numberOfLines={1}>
        {plant.place}
      </Text>
      <Text style={[styles.status, big && styles.statusBig, dry && styles.statusDry]}>
        {waterText(plant)}
      </Text>
    </View>
  );
}
