import useLocations from "@/hooks/use-locations";
import { Refugi } from "@/types/refugi";
import Mapbox, {
  Camera,
  CircleLayer,
  LocationPuck,
  MapView,
  ShapeSource,
  SymbolLayer,
} from "@rnmapbox/maps";
import { Dispatch, SetStateAction, useRef, useState } from "react";
import { StyleSheet } from "react-native";

Mapbox.setAccessToken(process.env.EXPO_PUBLIC_MAPBOX_TOKEN!);
Mapbox.setTelemetryEnabled(false);

type Props = {
  setRefugi: Dispatch<SetStateAction<Refugi | null>>;
};

export default function Map({ setRefugi }: Props) {
  const { locations, locationsById } = useLocations();
  const [followUser, setFollowUser] = useState(true);

  const camera = useRef<Camera>(null);
  const shapeSource = useRef<ShapeSource>(null);

  return (
    <MapView style={styles.map} scaleBarEnabled={false} compassEnabled>
      <LocationPuck />

      <Camera
        ref={camera}
        followUserLocation={followUser}
        followZoomLevel={14}
      />

      <ShapeSource
        ref={shapeSource}
        id="refugis"
        shape={locations}
        cluster
        clusterRadius={50}
        clusterMaxZoomLevel={14}
        onPress={async (event) => {
          const feature = event.features[0];

          if (!feature) return;

          if (feature.properties?.cluster) {
            setFollowUser(false);

            const zoom =
              await shapeSource.current?.getClusterExpansionZoom(feature);

            if (zoom != null && feature.geometry.type === "Point") {
              camera.current?.setCamera({
                centerCoordinate: feature.geometry.coordinates,
                zoomLevel: zoom,
                animationDuration: 300,
              });
            }

            return;
          }

          const refugi = locationsById.get(feature.properties?.id);

          if (refugi) {
            setRefugi(refugi);
          }
        }}
      >
        <CircleLayer
          id="points"
          filter={["!", ["has", "point_count"]]}
          style={{
            circleRadius: 6,
            circleColor: "#E53935",
            circleStrokeWidth: 2,
            circleStrokeColor: "#fff",
          }}
        />

        <CircleLayer
          id="clusters"
          filter={["has", "point_count"]}
          style={{
            circleRadius: ["step", ["get", "point_count"], 20, 25, 24, 100, 30],
            circleColor: "#1976D2",
          }}
        />

        <SymbolLayer
          id="cluster-count"
          filter={["has", "point_count"]}
          style={{
            textField: ["get", "point_count"],
            textSize: 12,
            textColor: "#fff",
            textIgnorePlacement: true,
            textAllowOverlap: true,
          }}
        />
      </ShapeSource>
    </MapView>
  );
}

const styles = StyleSheet.create({
  map: {
    flex: 1,
  },
});
