import { PropsWithChildren } from 'react';
import { StyleProp, StyleSheet, Text, View, ViewStyle } from 'react-native';

type SectionCardProps = PropsWithChildren<{
  title?: string;
  subtitle?: string;
  style?: StyleProp<ViewStyle>;
}>;

export const SectionCard = ({ title, subtitle, style, children }: SectionCardProps) => (
  <View style={[styles.card, style]}>
    {(title || subtitle) && (
      <View style={styles.header}>
        {title ? <Text style={styles.title}>{title}</Text> : null}
        {subtitle ? <Text style={styles.subtitle}>{subtitle}</Text> : null}
      </View>
    )}
    {children}
  </View>
);

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#111C34',
    borderRadius: 24,
    padding: 18,
    borderWidth: 1,
    borderColor: '#1E293B',
    gap: 12
  },
  header: {
    gap: 6
  },
  title: {
    color: '#F8FAFC',
    fontSize: 18,
    fontWeight: '700'
  },
  subtitle: {
    color: '#94A3B8',
    fontSize: 13,
    lineHeight: 20
  }
});
