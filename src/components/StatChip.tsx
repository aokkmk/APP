import { StyleSheet, Text, View } from 'react-native';

type StatChipProps = {
  label: string;
  value: string | number;
};

export const StatChip = ({ label, value }: StatChipProps) => (
  <View style={styles.container}>
    <Text style={styles.label}>{label}</Text>
    <Text style={styles.value}>{value}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    minWidth: 96,
    backgroundColor: '#0B1220',
    borderRadius: 18,
    padding: 14,
    borderWidth: 1,
    borderColor: '#1E293B',
    gap: 6
  },
  label: {
    color: '#94A3B8',
    fontSize: 12
  },
  value: {
    color: '#F8FAFC',
    fontSize: 20,
    fontWeight: '800'
  }
});
