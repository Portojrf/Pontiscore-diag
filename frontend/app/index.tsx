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

const HERO_IMAGE = { uri: "https://images.pexels.com/photos/4386356/pexels-photo-4386356.jpeg" };

export default function Landing() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  const startQuiz = () => {
    router.push("/question");
  };

  return (
    <View style={styles.root} testID="landing-screen">
      <ImageBackground source={HERO_IMAGE} style={styles.hero} imageStyle={styles.heroImg}>
        <LinearGradient
          colors={["rgba(26,28,24,0.35)", "rgba(26,28,24,0.95)"]}
          style={StyleSheet.absoluteFill}
        />
        <View style={[styles.heroContent, { paddingTop: insets.top + theme.spacing.xl }]}>
          <Animated.View entering={FadeInDown.delay(80).duration(500)} style={styles.badge}>
            <Ionicons name="sparkles" size={12} color={theme.color.brandTertiary} />
            <Text style={styles.badgeText}>Diagnostico digital premium</Text>
          </Animated.View>

          <Animated.Text
            entering={FadeInUp.delay(180).duration(600)}
            style={styles.title}
            testID="landing-title"
          >
            Diagnostique a sua presenca digital em 2 minutos.
          </Animated.Text>

          <Animated.Text
            entering={FadeInUp.delay(300).duration(600)}
            style={styles.subtitle}
          >
            Descubra o seu PontiScore e receba um plano de crescimento
            personalizado para a sua empresa.
          </Animated.Text>
        </View>
      </ImageBackground>

      <ScrollView
        style={styles.body}
        contentContainerStyle={styles.bodyContent}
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
  hero: { height: 380, justifyContent: "flex-end" },
  heroImg: { resizeMode: "cover" },
  heroContent: {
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
    backgroundColor: "rgba(255,255,255,0.12)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.18)",
    marginBottom: theme.spacing.lg,
  },
  badgeText: {
    color: theme.color.brandTertiary,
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
  },
  subtitle: {
    color: "rgba(250,250,250,0.85)",
    fontSize: 15,
    lineHeight: 22,
  },
  body: { flex: 1 },
  bodyContent: { paddingHorizontal: theme.spacing.xl, paddingTop: theme.spacing.xl },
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
    shadowColor: theme.color.brandPrimary,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.18,
    shadowRadius: 12,
    elevation: 4,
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
