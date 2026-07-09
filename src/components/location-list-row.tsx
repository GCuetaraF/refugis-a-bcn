import { Refugi } from "@/types/refugi";
import { memo } from "react";
import { Image, Pressable, StyleSheet, Text, View } from "react-native";

type Props = {
  refugi: Refugi;
  onPress: (refugi: Refugi) => void;
};

function RefugiRow({ refugi, onPress }: Props) {
  return (
    <Pressable style={styles.card} onPress={() => onPress(refugi)}>
      {!!refugi.image ? (
        <Image source={{ uri: refugi.image }} style={styles.image} />
      ) : (
        <View
          style={[
            styles.image,
            { backgroundColor: "#f1f5f9", borderRadius: 8 },
          ]}
        />
      )}

      <View style={styles.content}>
        <Text style={styles.title}>{refugi.name}</Text>

        {refugi.location && (
          <Text style={styles.subtitle}>
            {[
              refugi.location.address_name,
              refugi.location.street_number_1,
              refugi.location.street_number_2,
              refugi.location.neighborhood_name,
            ]
              .filter(Boolean)
              .join(", ")}
          </Text>
        )}
      </View>
    </Pressable>
  );
}

export default memo(RefugiRow);

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    padding: 16,
    backgroundColor: "#fff",
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: "#ddd",
  },
  image: {
    width: 72,
    height: 72,
    borderRadius: 8,
    marginRight: 12,
  },
  content: {
    flex: 1,
    justifyContent: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "700",
  },
  subtitle: {
    color: "#666",
    marginTop: 4,
  },
  accessibility: {
    marginTop: 8,
    color: "#444",
  },
});
