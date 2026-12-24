import AsyncStorage from '@react-native-async-storage/async-storage';

export const STORAGE_KEYS = {
  savedIds: '@internhub/saved_ids_v1',
  appliedRecords: '@internhub/applied_records_v1',
  profile: '@internhub/profile_v1',
  notifications: '@internhub/notifications_v1',
} as const;

export async function readStorageJson<T>(key: string, fallback: T): Promise<T> {
  try {
    const raw = await AsyncStorage.getItem(key);
    if (!raw) {
      return fallback;
    }
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export async function writeStorageJson<T>(key: string, value: T): Promise<void> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  }catch (error) {
    console.error('Failed to save data:', error);
  }
}
