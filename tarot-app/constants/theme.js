// Color Palette
export const colors = {
  // Background colors
  background: {
    primary: "#0f1021",
    secondary: "#18162a",
    card: "#1e1b2e",
    selected: "#2d1b4e",
    disabled: "#6b7280",
  },

  // Text colors
  text: {
    primary: "#f3e8ff",
    secondary: "#e9d5ff",
    muted: "#c4b5fd",
    dark: "#111b4f",
    placeholder: "#9ca3af",
    white: "#ffffff",
  },

  // Accent colors (purple theme)
  accent: {
    primary: "#8b5cf6",
    secondary: "#a78bfa",
    dark: "#6b21a8",
    light: "#c4b5fd",
    border: "#6b21a8",
  },

  // Button colors
  button: {
    primary: "#8b5cf6",
    secondary: "#f3e8ff",
    disabled: "#6b7280",
    disabledBorder: "#9ca3af",
  },

  // Border colors
  border: {
    primary: "#8b5cf6",
    secondary: "#a78bfa",
    dark: "#6b21a8",
    light: "#c4b5fd",
  },

  // Overlay
  overlay: "rgba(0, 0, 0, 0.5)",
};

// Typography
export const fonts = {
  regular: "NotoSans-Regular",
  semiBold: "NotoSans-SemiBold",
  bold: "NotoSans-Bold",
};

export const typography = {
  // Font sizes
  size: {
    xs: 12,
    sm: 13,
    base: 14,
    md: 16,
    lg: 20,
    xl: 22,
    "2xl": 26,
  },

  // Letter spacing
  letterSpacing: {
    tight: 0.5,
    normal: 1,
    wide: 1.2,
    wider: 1.3,
  },

  // Line heights
  lineHeight: {
    tight: 20,
    normal: 24,
    relaxed: 26,
  },
};

// Shadows
export const shadows = {
  small: {
    shadowColor: colors.accent.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 4,
  },

  medium: {
    shadowColor: colors.accent.primary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.2,
    shadowRadius: 12,
    elevation: 6,
  },

  large: {
    shadowColor: colors.accent.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },

  xlarge: {
    shadowColor: colors.accent.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 14,
    elevation: 10,
  },

  button: {
    shadowColor: colors.accent.primary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 12,
    elevation: 10,
  },
};

// Spacing
export const spacing = {
  xs: 4,
  sm: 6,
  md: 8,
  base: 10,
  lg: 12,
  xl: 16,
  "2xl": 20,
  "3xl": 24,
  "4xl": 40,
};

// Border radius
export const borderRadius = {
  sm: 12,
  md: 16,
  lg: 18,
  xl: 20,
  full: 9999,
};

// Border width
export const borderWidth = {
  thin: 1,
  medium: 2,
  thick: 3,
};

// Common styles
export const commonStyles = {
  card: {
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.md,
    padding: spacing["2xl"],
    alignItems: "center",
    marginBottom: spacing["2xl"],
    ...shadows.medium,
    borderWidth: borderWidth.thin,
    borderColor: colors.border.dark,
  },

  label: {
    fontSize: typography.size.sm,
    fontFamily: fonts.bold,
    color: colors.text.muted,
    marginBottom: spacing.base,
    textTransform: "uppercase",
    letterSpacing: typography.letterSpacing.wider,
  },

  bodyText: {
    color: colors.text.primary,
    fontSize: typography.size.md,
    fontFamily: fonts.regular,
    textAlign: "center",
    lineHeight: typography.lineHeight.relaxed,
    marginBottom: spacing.lg,
  },
};
