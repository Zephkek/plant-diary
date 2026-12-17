import { Pressable, StyleSheet, Text, View } from 'react-native';
import { colors } from '@/colors';

type Props = {
  label: string;
  value: number;
  min: number;
  onChange: (value: number) => void;
};

export default function Stepper({ label, value, min, onChange }: Props) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>
      <Pressable
        style={[styles.button, value === min && styles.buttonDisabled]}
        onPress={() => onChange(value - 1)}
        disabled={value === min}
      >
        <Text style={styles.sign}>-</Text>
      </Pressable>
      <Text style={styles.value}>{value}</Text>
      <Pressable style={styles.button} onPress={() => onChange(value + 1)}>
        <Text style={styles.sign}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.card,
  },
  label: {
    flex: 1,
    fontSize: 16,
    color: colors.text,
  },
  button: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.leaf,
  },
  buttonDisabled: {
    opacity: 0.4,
  },
  sign: {
    fontSize: 20,
    fontWeight: '700',
    color: colors.green,
  },
  value: {
    minWidth: 44,
    textAlign: 'center',
    fontSize: 18,
    fontWeight: '700',
    color: colors.text,
  },
});
