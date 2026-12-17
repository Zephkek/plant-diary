import { StyleSheet, View } from 'react-native';
import { colors } from '@/colors';

type Props = {
  level: number;
};

export default function WaterBar({ level }: Props) {
  return (
    <View style={styles.empty}>
      <View style={[styles.full, { width: `${level}%` }]} />
    </View>
  );
}

const styles = StyleSheet.create({
  empty: {
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.waterEmpty,
    overflow: 'hidden',
  },
  full: {
    height: 6,
    borderRadius: 3,
    backgroundColor: colors.water,
  },
});
