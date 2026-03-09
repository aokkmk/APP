import { StyleSheet, Text, View } from 'react-native';
import { BADGES } from '@/src/data/badges';

type BadgePillProps = {
  badgeId: string;
};

export const BadgePill = ({ badgeId }: BadgePillProps) => {
  const badge = BADGES[badgeId];
  if (!badge) return null;

  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>{badge.emoji}</Text>
      <Text style={styles.label}>{badge.name}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: '#18253F',
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: '#334155'
  },
  emoji: {
    fontSize: 14
  },
  label: {
    color: '#E2E8F0',
    fontSize: 12,
    fontWeight: '600'
  }
});
