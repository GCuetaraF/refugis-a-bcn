import { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";

type Props = {
  icon: ReactNode;
  label?: string | null;
};

const LocationDetailsInfoRow = ({ icon, label }: Props) => {
  if (!label) return null;

  return (
    <View style={styles.container}>
      <View style={styles.icon}>{icon}</View>

      <Text style={styles.label}>{label}</Text>
    </View>
  );
};

export default LocationDetailsInfoRow;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  icon: {
    width: 22,
    alignItems: "center",
  },

  label: {
    flex: 1,
    fontSize: 15,
    color: "#4B5563",
    lineHeight: 22,
  },
});
