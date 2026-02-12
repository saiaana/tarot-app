import {
  StyleSheet,
  Text,
  TouchableOpacity,
  ActivityIndicator,
} from "react-native";
import {
  colors,
  fonts,
  typography,
  shadows,
  borderRadius,
  borderWidth,
  spacing,
} from "../../constants/theme";

function SmallButton({ onPress, children, loading = false, disabled = false }) {
  const isDisabled = disabled || loading;

  return (
    <TouchableOpacity
      onPress={onPress}
      disabled={isDisabled}
      activeOpacity={0.85}
      style={[styles.button, isDisabled && styles.disabledButton]}
    >
      {loading ? (
        <ActivityIndicator size="small" color={colors.text.white} />
      ) : (
        <Text style={styles.buttonText}>{children}</Text>
      )}
    </TouchableOpacity>
  );
}

export default SmallButton;

const styles = StyleSheet.create({
  button: {
    width: "100%",
    backgroundColor: colors.button.primary,
    paddingVertical: spacing.xl,
    paddingHorizontal: spacing["3xl"],
    borderRadius: borderRadius.lg,
    alignItems: "center",
    justifyContent: "center",
    ...shadows.button,
    borderWidth: borderWidth.thin,
    borderColor: colors.border.secondary,
  },

  disabledButton: {
    opacity: 0.5,
    backgroundColor: colors.button.disabled,
    borderColor: colors.button.disabledBorder,
  },

  buttonText: {
    color: colors.text.white,
    fontSize: typography.size.md,
    fontFamily: fonts.semiBold,
    textTransform: "uppercase",
    letterSpacing: typography.letterSpacing.normal,
  },
});
