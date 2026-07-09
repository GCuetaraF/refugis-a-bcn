import { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";

type Props = {
  title: string;
  icon: ReactNode;
  children: ReactNode;
};

const LocationDetailsSectionCard = ({ title, icon, children }: Props) => {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <View style={styles.icon}>{icon}</View>

        <Text style={styles.title}>{title}</Text>
      </View>

      <View style={styles.content}>{children}</View>
    </View>
  );
};

export default LocationDetailsSectionCard;

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#F8FAFC",
    borderRadius: 18,
    padding: 18,
    gap: 16,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: "#E5E7EB",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  icon: {
    width: 28,
    alignItems: "center",
    justifyContent: "center",
  },

  title: {
    fontSize: 18,
    fontWeight: "600",
    color: "#111827",
  },

  content: {
    gap: 10,
  },
});
