import { useRouter } from "expo-router";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ImageBackground,
  ScrollView,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import Animated, { FadeInDown, FadeInUp } from "react-native-reanimated";

import { theme } from "@/src/theme";
import { useResponsive } from "@/src/hooks/use-responsive";

const HERO_IMAGE = { uri: "https://images.pexels.com/photos/4386356/pexels-photo-4386356.jpeg" };

export default function Landing() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { isDesktop, isTablet } = useResponsive();

  const startQuiz = () => {
    router.push("/question");
  };

  const HeroContent = (
    <View style={[styles.heroContent, { paddingTop: isDesktop ? theme.spacing.xxxl : insets.top + theme.spacing.xl }]}>
      <Animated.View entering={FadeInDown.delay(80).duration(500)} style={styles.badge}>
        <Ionicons name="sparkles" size={12} color={theme.color.brandTertiary} />
        <Text style={styles.badgeText}>Diagnostico digital premium</Text>
      </Animated.View>

      <Animated.Text
        entering={FadeInUp.delay(180).duration(600)}
        style={[styles.title, isDesktop && styles.titleDesktop]}
        testID="landing-title"
      >
        Diagnostique a sua presenca digital em 2 minutos.
      </Animated.Text>

      <Animated.Text
        entering={FadeInUp.delay(300).duration(600)}
        style={[styles.subtitle, isDesktop && styles.subtitleDesktop]}
      >
        Descubra o seu PontiScore e receba um plano de crescimento
        personalizado para a sua empresa.
      </Animated.Text>

      {isDesktop && (
        <Animated.View entering={FadeInUp.delay(420).duration(600)} style={styles.desktopCtaWrap}>
          <Pressable
            testID="landing-start-button-desktop"
            onPress={startQuiz}
            style={({ pressed, hovered }: any) => [
              styles.ctaButton,
              styles.ctaButtonDesktop,
              hovered && { backgroundColor: theme.color.brandSecondary },
              pressed && { transform: [{ scale: 0.98 }], opacity: 0.95 },
            ]}
          >
            <Text style={styles.ctaText}>Comecar Diagnostico</Text>
            <Ionicons name="arrow-forward" size={18} color={theme.color.onBrandPrimary} />
          </Pressable>
          <Text style={[styles.ctaHint, { color: "rgba(250,250,250,0.6)", textAlign: "left", marginLeft: 2 }]}>
            Gratuito. Cerca de 2 minutos.
          </Text>
        </Animated.View>
      )}
    </View>
  );

  return (
    <View style={styles.root} testID="landing-screen">
      {isDesktop ? (
        // ---------- DESKTOP LAYOUT ----------
        <View style={styles.desktopSplit}>
          <ImageBackground source={HERO_IMAGE} style={styles.heroSide} imageStyle={styles.heroImg}>
            <LinearGradient
              colors={["rgba(26,28,24,0.25)", "rgba(26,28,24,0.85)"]}
              style={StyleSheet.absoluteFill}
            />
            <View style={styles.heroSideInner}>{HeroContent}</View>
          </ImageBackground>

          <View style={styles.desktopRight}>
            <ScrollView
              style={{ flex: 1 }}
              contentContainerStyle={styles.desktopRightContent}
              showsVerticalScrollIndicator={false}
            >
            <Animated.Text entering={FadeInUp.delay(400).duration(500)} style={styles.sectionEyebrow}>
              COMO FUNCIONA
            </Animated.Text>

            {STEPS.map((s, i) => (
              <Animated.View
                key={s.title}
                entering={FadeInUp.delay(500 + i * 100).duration(500)}
                style={styles.step}
              >
                <View style={styles.stepIcon}>
                  <Ionicons name={s.icon as never} size={20} color={theme.color.brandPrimary} />
                </View>
                <View style={styles.stepText}>
                  <Text style={styles.stepTitle}>{s.title}</Text>
                  <Text style={styles.stepDesc}>{s.desc}</Text>
                </View>
              </Animated.View>
            ))}

              <View style={styles.trustBar}>
                <View style={styles.trustItem}>
                  <Text style={styles.trustNum}>10</Text>
                  <Text style={styles.trustLabel}>perguntas</Text>
                </View>
                <View style={styles.trustDivider} />
                <View style={styles.trustItem}>
                  <Text style={styles.trustNum}>5</Text>
                  <Text style={styles.trustLabel}>pilares</Text>
                </View>
                <View style={styles.trustDivider} />
                <View style={styles.trustItem}>
                  <Text style={styles.trustNum}>~2min</Text>
                  <Text style={styles.trustLabel}>duracao</Text>
                </View>
              </View>
            </ScrollView>
          </View>
        </View>
      ) : (
        // ---------- MOBILE / TABLET LAYOUT ----------
        <>
          <ImageBackground source={HERO_IMAGE} style={[styles.hero, isTablet && { height: 460 }]} imageStyle={styles.heroImg}>
            <LinearGradient
              colors={["rgba(26,28,24,0.35)", "rgba(26,28,24,0.95)"]}
              style={StyleSheet.absoluteFill}
            />
            {HeroContent}
          </ImageBackground>

          <ScrollView
            style={styles.body}
            contentContainerStyle={[styles.bodyContent, isTablet && styles.bodyContentTablet]}
            showsVerticalScrollIndicator={false}
          >
            <Animated.Text entering={FadeInUp.delay(400).duration(500)} style={styles.sectionEyebrow}>
              COMO FUNCIONA
            </Animated.Text>

            {STEPS.map((s, i) => (
              <Animated.View
                key={s.title}
                entering={FadeInUp.delay(500 + i * 100).duration(500)}
                style={styles.step}
              >
                <View style={styles.stepIcon}>
                  <Ionicons name={s.icon as never} size={18} color={theme.color.brandPrimary} />
                </View>
                <View style={styles.stepText}>
                  <Text style={styles.stepTitle}>{s.title}</Text>
                  <Text style={styles.stepDesc}>{s.desc}</Text>
                </View>
              </Animated.View>
            ))}

            <View style={{ height: 140 }} />
          </ScrollView>

          <View
            style={[
              styles.ctaContainer,
              { paddingBottom: insets.bottom + theme.spacing.lg },
            ]}
          >
            <Pressable
              testID="landing-start-button"
              onPress={startQuiz}
              style={({ pressed }) => [
                styles.ctaButton,
                pressed && { transform: [{ scale: 0.98 }], opacity: 0.95 },
              ]}
            >
              <Text style={styles.ctaText}>Comecar Diagnostico</Text>
              <Ionicons name="arrow-forward" size={18} color={theme.color.onBrandPrimary} />
            </Pressable>
            <Text style={styles.ctaHint}>Gratuito. Cerca de 2 minutos.</Text>
          </View>
        </>
      )}
    </View>
  );
}

const STEPS = [
  {
    icon: "help-circle-outline",
    title: "10 perguntas rapidas",
    desc: "Sobre publicacoes, estrategia, identidade visual e conversao.",
  },
  {
    icon: "speedometer-outline",
    title: "PontiScore imediato",
    desc: "Pontuacao 0-100 com detalhe por pilar da sua presenca digital.",
  },
  {
    icon: "trending-up-outline",
    title: "Plano de crescimento",
    desc: "Receba pontos fortes, fracos e recomendacoes personalizadas.",
  },
];

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: theme.color.surface },

  // Desktop
  desktopSplit: { flex: 1, flexDirection: "row" },
  heroSide: { flex: 1, minHeight: "100%", justifyContent: "center" },
  heroSideInner: {
    width: "100%",
    paddingHorizontal: 72,
    paddingVertical: 64,
  },
  desktopRight: {
    width: 520,
    minWidth: 520,
    maxWidth: 520,
    backgroundColor: theme.color.surface,
  },
  desktopRightContent: {
    paddingHorizontal: 56,
    paddingVertical: 72,
    gap: theme.spacing.md,
    flexGrow: 1,
    justifyContent: "center",
  },
  desktopCtaWrap: { marginTop: theme.spacing.xl, alignItems: "flex-start", gap: theme.spacing.xs },

  // Mobile / tablet hero
  hero: { height: 380, justifyContent: "flex-end" },
  heroImg: { resizeMode: "cover" },
  heroContent: {
    width: "100%",
    paddingHorizontal: theme.spacing.xl,
    paddingBottom: theme.spacing.xl,
  },

  badge: {
    alignSelf: "flex-start",
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs + 2,
    borderRadius: theme.radius.pill,
    backgroundColor: "rgba(163,177,138,0.22)",
    borderWidth: 1,
    borderColor: "rgba(163,177,138,0.5)",
    marginBottom: theme.spacing.lg,
  },
  badgeText: {
    color: "#E7EDD9",
    fontSize: 11,
    fontWeight: theme.weight.semi,
    letterSpacing: 0.4,
  },
  title: {
    color: theme.color.onSurfaceInverse,
    fontSize: 30,
    fontWeight: theme.weight.bold,
    lineHeight: 36,
    marginBottom: theme.spacing.md,
    maxWidth: 640,
  },
  titleDesktop: {
    fontSize: 52,
    lineHeight: 60,
    letterSpacing: -0.5,
  },
  subtitle: {
    color: "rgba(250,250,250,0.85)",
    fontSize: 15,
    lineHeight: 22,
    maxWidth: 560,
  },
  subtitleDesktop: { fontSize: 18, lineHeight: 28 },

  body: { flex: 1 },
  bodyContent: { paddingHorizontal: theme.spacing.xl, paddingTop: theme.spacing.xl },
  bodyContentTablet: {
    paddingHorizontal: 64,
    maxWidth: 720,
    width: "100%",
    alignSelf: "center",
  },

  sectionEyebrow: {
    fontSize: 11,
    fontWeight: theme.weight.semi,
    letterSpacing: 1.2,
    color: theme.color.brandPrimary,
    marginBottom: theme.spacing.lg,
  },
  step: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: theme.spacing.md,
    paddingVertical: theme.spacing.md,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: theme.color.border,
  },
  stepIcon: {
    width: 40,
    height: 40,
    borderRadius: theme.radius.md,
    backgroundColor: theme.color.surfaceSecondary,
    alignItems: "center",
    justifyContent: "center",
  },
  stepText: { flex: 1 },
  stepTitle: {
    fontSize: 15,
    fontWeight: theme.weight.semi,
    color: theme.color.onSurface,
    marginBottom: 2,
  },
  stepDesc: {
    fontSize: 13,
    color: theme.color.onSurfaceSecondary,
    lineHeight: 19,
  },

  trustBar: {
    marginTop: theme.spacing.xxl,
    padding: theme.spacing.lg,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.color.surfaceSecondary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-around",
  },
  trustItem: { alignItems: "center", flex: 1 },
  trustNum: {
    fontSize: 22,
    fontWeight: theme.weight.bold,
    color: theme.color.brandPrimary,
  },
  trustLabel: {
    fontSize: 11,
    color: theme.color.onSurfaceSecondary,
    marginTop: 2,
    letterSpacing: 0.4,
  },
  trustDivider: { width: 1, height: 32, backgroundColor: theme.color.border },

  // Sticky CTA (mobile/tablet)
  ctaContainer: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: theme.spacing.xl,
    paddingTop: theme.spacing.lg,
    backgroundColor: "rgba(250,250,250,0.96)",
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.color.border,
  },
  ctaButton: {
    backgroundColor: theme.color.brandPrimary,
    height: 56,
    borderRadius: theme.radius.lg,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: theme.spacing.sm,
    paddingHorizontal: theme.spacing.xl,
    shadowColor: theme.color.brandPrimary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 12,
    elevation: 4,
  },
  ctaButtonDesktop: {
    alignSelf: "flex-start",
    height: 60,
    paddingHorizontal: theme.spacing.xxl,
  },
  ctaText: {
    color: theme.color.onBrandPrimary,
    fontSize: 16,
    fontWeight: theme.weight.semi,
  },
  ctaHint: {
    fontSize: 12,
    color: theme.color.onSurfaceSecondary,
    textAlign: "center",
    marginTop: theme.spacing.sm,
  },
});
