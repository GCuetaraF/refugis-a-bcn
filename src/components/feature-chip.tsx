import { Sparkles } from "lucide-react-native";
import { StyleSheet, Text, View } from "react-native";

type Props = {
  label: string;
};

const FeatureChip = ({ label }: Props) => {
  return (
    <View style={styles.container}>
      <Sparkles size={14} color="#2563EB" strokeWidth={2} />

      <Text numberOfLines={1} style={styles.label}>
        {label}
      </Text>
    </View>
  );
};

export default FeatureChip;

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    backgroundColor: "#EFF6FF",
    borderWidth: 1,
    borderColor: "#DBEAFE",
  },

  label: {
    fontSize: 14,
    fontWeight: "500",
    color: "#1E3A8A",
  },
});
