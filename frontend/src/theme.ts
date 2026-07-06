/**
 * PontiScore design tokens.
 * Mirrors the palette / spacing used in the original Expo/React-Native version
 * so the visual identity is preserved 1:1.
 */
export const theme = {
  color: {
    surface: "#FAFAFA",
    onSurface: "#1A1C18",
    surfaceSecondary: "#F2F4F1",
    onSurfaceSecondary: "#3F4941",
    surfaceTertiary: "#E7EAE6",
    surfaceInverse: "#1A1C18",
    onSurfaceInverse: "#FAFAFA",
    brandPrimary: "#3A5A40",
    onBrandPrimary: "#FFFFFF",
    brandSecondary: "#588157",
    brandTertiary: "#A3B18A",
    success: "#344E41",
    warning: "#DDA15E",
    error: "#9C4A3B",
    border: "#E1E3DF",
    borderStrong: "#B8BCB5",
  },
} as const;

export type ThemeColor = keyof typeof theme.color;
