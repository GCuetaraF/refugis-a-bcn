import LocationDetails from "@/components/location-details";
import LocationList from "@/components/location-list";
import { Refugi } from "@/types/refugi";
import { useState } from "react";
import { StyleSheet } from "react-native";
import { GestureHandlerRootView } from "react-native-gesture-handler";

export default function LocationScreen() {
  const [selectedRefugi, setSelectedRefugi] = useState<Refugi | null>(null);

  return (
    <GestureHandlerRootView style={styles.container}>
      <LocationList setRefugi={setSelectedRefugi} />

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
