import { Text, TouchableOpacity, View } from 'react-native';
import { styles } from '@/styles';

type Props = {
  label: string;
  unit: string;
  value: number;
  min: number;
  onChange: (value: number) => void;
};

export default function Stepper({ label, unit, value, min, onChange }: Props) {
  return (
    <View style={styles.stepper}>
      <Text style={styles.stepperText}>{label}</Text>
      <View style={styles.stepperRow}>
        <TouchableOpacity
          style={[styles.stepperButton, value === min && styles.disabled]}
          onPress={() => onChange(value - 1)}
          disabled={value === min}
        >
          <Text style={styles.stepperSign}>−</Text>
        </TouchableOpacity>
        <Text style={styles.stepperValue}>{value}</Text>
        <TouchableOpacity style={styles.stepperButton} onPress={() => onChange(value + 1)}>
          <Text style={styles.stepperSign}>+</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.stepperText}>{unit}</Text>
    </View>
  );
}
