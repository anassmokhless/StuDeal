import AsyncStorage from "@react-native-async-storage/async-storage";
import { Profile } from "../types";

export const loadProfile = async (userId: string): Promise<Profile | null> => {
  const stored = await AsyncStorage.getItem(`profile-${userId}`);
  if (stored === null) return null;
  return JSON.parse(stored);
};

export const saveProfile = async (
  userId: string,
  profile: Profile,
): Promise<void> => {
  await AsyncStorage.setItem(`profile-${userId}`, JSON.stringify(profile));
};
