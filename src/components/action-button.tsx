import { ReactNode } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

type Props = {
  title: string;
  icon: ReactNode;
  onPress: () => void;
  variant?: "primary" | "secondary";
};

const ActionButton = ({ title, icon, onPress, variant = "primary" }: Props) => {
  const primary = variant === "primary";

  return (
    <Pressable
      style={({ pressed }) => [
        styles.button,
        primary ? styles.primary : styles.secondary,
        pressed && styles.pressed,
      ]}
      onPress={onPress}
    >
      <View style={styles.content}>
        {icon}

        <Text
          style={[
            styles.text,
            primary ? styles.primaryText : styles.secondaryText,
          ]}
        >
          {title}
        </Text>
      </View>
    </Pressable>
  );
};

export default ActionButton;

const styles = StyleSheet.create({
  button: {
    flex: 1,
    height: 48,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
  },

  primary: {
    backgroundColor: "#2563EB",
  },

  secondary: {
    backgroundColor: "#F3F4F6",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },

  pressed: {
    opacity: 0.8,
  },

  content: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },

  text: {
    fontSize: 15,
    fontWeight: "600",
  },

  primaryText: {
    color: "#FFFFFF",
  },

  secondaryText: {
    color: "#2563EB",
  },
});
