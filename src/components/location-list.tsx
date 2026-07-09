import { Dispatch, SetStateAction, useCallback, useMemo } from "react";
import { FlatList, ListRenderItem } from "react-native";

import { useUserLocation } from "@/hooks/use-user-location";
import { Refugi } from "@/types/refugi";
import { SafeAreaView } from "react-native-safe-area-context";
import useLocations from "../hooks/use-locations";
import LocationListRow from "./location-list-row";

type Props = {
  setRefugi: Dispatch<SetStateAction<Refugi | null>>;
};

export default function RefugiList({ setRefugi }: Props) {
  const { location } = useUserLocation();
  const { getSortedLocations } = useLocations();
  const renderItem = useCallback<ListRenderItem<Refugi>>(
    ({ item }) => <LocationListRow refugi={item} onPress={setRefugi} />,
    [setRefugi],
  );

  const refugis = useMemo(
    () => getSortedLocations(location),
    [getSortedLocations, location],
  );

  const keyExtractor = useCallback((item: Refugi) => item.id.toString(), []);

  return (
    <SafeAreaView edges={["top"]}>
      <FlatList
        data={refugis}
        keyExtractor={keyExtractor}
        renderItem={renderItem}
        initialNumToRender={10}
        maxToRenderPerBatch={8}
        windowSize={7}
        removeClippedSubviews
      />
    </SafeAreaView>
  );
}
