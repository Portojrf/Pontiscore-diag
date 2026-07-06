import { useWindowDimensions } from "react-native";

export type Breakpoint = "mobile" | "tablet" | "desktop";

export function useResponsive() {
  const { width, height } = useWindowDimensions();

  let bp: Breakpoint = "mobile";
  if (width >= 1024) bp = "desktop";
  else if (width >= 720) bp = "tablet";

  return {
    width,
    height,
    bp,
    isMobile: bp === "mobile",
    isTablet: bp === "tablet",
    isDesktop: bp === "desktop",
    // Recommended content container width
    contentMaxWidth: bp === "desktop" ? 1200 : bp === "tablet" ? 720 : width,
  };
}
