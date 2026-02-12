import { Pressable, StyleSheet, Text, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import {
  colors,
  fonts,
  typography,
  shadows,
  borderRadius,
  borderWidth,
  spacing,
} from "../../constants/theme";

function Button({ children, icon, size, color, onPress, disabled }) {
  return (
    <Pressable
      style={({ pressed }) => [
        styles.buttonContainer,
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
      onPress={onPress}
      disabled={disabled}
      android_ripple={{ color: "rgba(255, 255, 255, 0.2)" }}
    >
      <View style={styles.content}>
        <Text style={styles.text}>{children}</Text>
        <Ionicons
          name={icon}
          size={size || 28}
          color={colors.text.dark}
          style={styles.icon}
        />
      </View>
    </Pressable>
  );
}

export default Button;

const styles = StyleSheet.create({
  buttonContainer: {
    width: "85%",
    backgroundColor: colors.button.secondary,
    borderRadius: borderRadius.xl,
    paddingVertical: spacing["2xl"] - 2,
    paddingHorizontal: spacing["3xl"],
    ...shadows.large,
    borderWidth: borderWidth.medium,
    borderColor: colors.border.light,
  },
  content: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: spacing.lg,
  },
  text: {
    color: colors.text.dark,
    fontFamily: fonts.bold,
    fontSize: typography.size.xl,
    letterSpacing: typography.letterSpacing.wide,
    textTransform: "uppercase",
  },
  icon: {
    marginLeft: spacing.xs,
  },
  pressed: {
    opacity: 0.85,
    transform: [{ scale: 0.98 }],
  },
  disabled: {
    opacity: 0.5,
  },
});
