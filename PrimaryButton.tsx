import { ActivityIndicator, Pressable, StyleProp, StyleSheet, Text, ViewStyle } from 'react-native';

type PrimaryButtonProps = {
  title: string;
  onPress: () => void;
  variant?: 'solid' | 'ghost';
  disabled?: boolean;
  loading?: boolean;
  style?: StyleProp<ViewStyle>;
};

export const PrimaryButton = ({ title, onPress, variant = 'solid', disabled, loading, style }: PrimaryButtonProps) => (
  <Pressable
    disabled={disabled || loading}
    onPress={onPress}
    style={({ pressed }) => [
      styles.base,
      variant === 'solid' ? styles.solid : styles.ghost,
      disabled ? styles.disabled : null,
      pressed && !disabled ? styles.pressed : null,
      style
    ]}
  >
    {loading ? (
      <ActivityIndicator color={variant === 'solid' ? '#0F172A' : '#E2E8F0'} />
    ) : (
      <Text style={[styles.label, variant === 'solid' ? styles.solidLabel : styles.ghostLabel]}>{title}</Text>
    )}
  </Pressable>
);

const styles = StyleSheet.create({
  base: {
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 18,
    alignItems: 'center',
    justifyContent: 'center'
  },
  solid: {
    backgroundColor: '#F59E0B'
  },
  ghost: {
    backgroundColor: '#18253F',
    borderWidth: 1,
    borderColor: '#334155'
  },
  disabled: {
    opacity: 0.55
  },
  pressed: {
    transform: [{ scale: 0.98 }]
  },
  label: {
    fontSize: 15,
    fontWeight: '700'
  },
  solidLabel: {
    color: '#0F172A'
  },
  ghostLabel: {
    color: '#E2E8F0'
  }
});
