import { StyleSheet, Text, View } from 'react-native';

type EmptyStateProps = {
  emoji: string;
  title: string;
  description: string;
};

export const EmptyState = ({ emoji, title, description }: EmptyStateProps) => (
  <View style={styles.container}>
    <Text style={styles.emoji}>{emoji}</Text>
    <Text style={styles.title}>{title}</Text>
    <Text style={styles.description}>{description}</Text>
  </View>
);

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#111C34',
    borderWidth: 1,
    borderColor: '#1E293B',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    gap: 12
  },
  emoji: {
    fontSize: 40
  },
  title: {
    color: '#F8FAFC',
    fontSize: 18,
    fontWeight: '700'
  },
  description: {
    color: '#94A3B8',
    textAlign: 'center',
    lineHeight: 22
  }
});
