import { Stack } from 'expo-router';
import { DriftLogProvider } from '@/src/store/DriftLogContext';

export default function RootLayout() {
  return (
    <DriftLogProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="trip/[tripId]" />
      </Stack>
    </DriftLogProvider>
  );
}
