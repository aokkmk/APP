import { PropsWithChildren } from 'react';
import { SafeAreaView, ScrollView, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';

type ScreenProps = PropsWithChildren<{
  scroll?: boolean;
  contentContainerStyle?: StyleProp<ViewStyle>;
  style?: StyleProp<ViewStyle>;
}>;

export const Screen = ({ children, scroll = true, contentContainerStyle, style }: ScreenProps) => {
  const content = scroll ? (
    <ScrollView contentContainerStyle={[styles.scrollContent, contentContainerStyle]}>{children}</ScrollView>
  ) : (
    <View style={[styles.scrollContent, contentContainerStyle]}>{children}</View>
  );

  return <SafeAreaView style={[styles.safeArea, style]}>{content}</SafeAreaView>;
};

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#0F172A'
  },
  scrollContent: {
    padding: 20,
    gap: 16
  }
});
