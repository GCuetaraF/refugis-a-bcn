import refugiAdapter from "@/adapters/refugiAdapter";
import refugisClimatics from "@/data/refugis-climatics-bcn.json";
import { Refugi, RefugiRawData } from "@/types/refugi";
import { useCallback, useMemo } from "react";

type Coordinates = {
  latitude: number;
  longitude: number;
};

type RefugiWithDistance = Refugi & {
  distance: number;
};

export default function useLocations() {
  const rawLocations = useMemo(() => {
    const raw = refugisClimatics as Array<RefugiRawData>;

    return refugiAdapter(raw);
  }, [refugisClimatics]);

  const locations = useMemo(
    () => ({
      type: "FeatureCollection" as const,
      features: rawLocations.map((refugi) => ({
        type: "Feature" as const,
        geometry: {
          type: "Point" as const,
          coordinates: [refugi.coords.lon, refugi.coords.lat] as [
            number,
            number,
          ],
        },
        properties: {
          id: refugi.id,
          name: refugi.name,
        },
      })),
    }),
    [],
  );

  const locationsById = useMemo(
    () =>
      new Map<number, Refugi>(
        rawLocations.map((refugi) => [refugi.id, refugi]),
      ),
    [],
  );

  const getSortedLocations = useCallback(
    (location?: Coordinates | null): RefugiWithDistance[] => {
      if (!location) {
        return rawLocations.map((refugi) => ({
          ...refugi,
          distance: Infinity,
        }));
      }

      return rawLocations
        .map((refugi) => ({
          ...refugi,
          distance: getDistance(
            location.latitude,
            location.longitude,
            refugi.coords.lat,
            refugi.coords.lon,
          ),
        }))
        .sort((a, b) => a.distance - b.distance);
    },
    [],
  );

  return {
    locations,
    locationsById,
    refugisRaw: refugisClimatics as Refugi[],
    getSortedLocations,
  };
}

function getDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371000;

  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) ** 2;

  return 2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function toRadians(value: number) {
  return (value * Math.PI) / 180;
}
