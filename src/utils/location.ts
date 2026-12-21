import * as Location from "expo-location";
import { Position } from "../types";

export const getPosition = async (): Promise<Position | null> => {
  try {
    const permission = await Location.requestForegroundPermissionsAsync();
    if (!permission.granted) return null;

    const location = await Location.getCurrentPositionAsync({
      accuracy: Location.Accuracy.Balanced,
    });
    return {
      latitude: Math.round(location.coords.latitude * 1000) / 1000,
      longitude: Math.round(location.coords.longitude * 1000) / 1000,
    };
  } catch {
    return null;
  }
};

export const getDistanceKm = (a: Position, b: Position): number => {
  const toRadians = (degrees: number) => (degrees * Math.PI) / 180;
  const earthRadiusKm = 6371;

  const dLat = toRadians(b.latitude - a.latitude);
  const dLon = toRadians(b.longitude - a.longitude);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(a.latitude)) *
      Math.cos(toRadians(b.latitude)) *
      Math.sin(dLon / 2) ** 2;

  return 2 * earthRadiusKm * Math.asin(Math.sqrt(h));
};
