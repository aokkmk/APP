import * as Location from 'expo-location';
import { CITY_CATALOG } from '@/src/data/cities';
import { City } from '@/src/types/driftlog';

const toRad = (value: number) => (value * Math.PI) / 180;

const distanceKm = (
  latitudeA: number,
  longitudeA: number,
  latitudeB: number,
  longitudeB: number
) => {
  const earthRadius = 6371;
  const deltaLatitude = toRad(latitudeB - latitudeA);
  const deltaLongitude = toRad(longitudeB - longitudeA);
  const base =
    Math.sin(deltaLatitude / 2) * Math.sin(deltaLatitude / 2) +
    Math.cos(toRad(latitudeA)) * Math.cos(toRad(latitudeB)) * Math.sin(deltaLongitude / 2) * Math.sin(deltaLongitude / 2);

  return 2 * earthRadius * Math.atan2(Math.sqrt(base), Math.sqrt(1 - base));
};

export const detectNearestCity = async (): Promise<City | null> => {
  const permission = await Location.requestForegroundPermissionsAsync();
  if (permission.status !== 'granted') {
    return null;
  }

  const current = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
  let nearest: City | null = null;
  let nearestDistance = Number.POSITIVE_INFINITY;

  CITY_CATALOG.forEach((city) => {
    const distance = distanceKm(
      current.coords.latitude,
      current.coords.longitude,
      city.center.latitude,
      city.center.longitude
    );

    if (distance < nearestDistance) {
      nearestDistance = distance;
      nearest = city;
    }
  });

  return nearest;
};
