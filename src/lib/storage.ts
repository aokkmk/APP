import AsyncStorage from '@react-native-async-storage/async-storage';
import { AppState } from '@/src/types/driftlog';

const STORAGE_KEY = '@driftlog/app-state';

export const persistState = async (state: AppState) => {
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state));
};

export const readPersistedState = async (): Promise<AppState | null> => {
  const raw = await AsyncStorage.getItem(STORAGE_KEY);
  return raw ? (JSON.parse(raw) as AppState) : null;
};
