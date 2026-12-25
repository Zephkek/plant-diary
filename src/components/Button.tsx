import { Text, TouchableOpacity } from 'react-native';
import { styles } from '@/styles';

type Props = {
  title: string;
  color: string;
  filled?: boolean;
  onPress: () => void;
};

export default function Button({ title, color, filled, onPress }: Props) {
  return (
    <TouchableOpacity
      style={[styles.button, { borderColor: color }, filled && { backgroundColor: color }]}
      onPress={onPress}
    >
      <Text style={[styles.buttonText, { color: filled ? 'white' : color }]}>{title}</Text>
    </TouchableOpacity>
  );
}
