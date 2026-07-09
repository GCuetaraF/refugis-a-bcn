import LocationDetails from "@/components/location-details";
import Map from "@/components/location-map";
import { Refugi } from "@/types/refugi";
import { useState } from "react";
import { StyleSheet } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";

export default function MapScreen() {
  const [selectedRefugi, setSelectedRefugi] = useState<Refugi | null>(null);

  return (
    <GestureHandlerRootView style={styles.container}>
      <Map setRefugi={setSelectedRefugi} />

      <LocationDetails
        refugi={selectedRefugi}
        onClose={() => setSelectedRefugi(null)}
      />
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
