import { useRouter } from "expo-router";
import { View, Text, StyleSheet, Pressable, ImageBackground } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import Animated, { FadeInUp, ZoomIn } from "react-native-reanimated";

import { theme } from "@/src/theme";

const HERO = { uri: "https://images.pexels.com/photos/1128207/pexels-photo-1128207.jpeg" };

export default function ThankYou() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.root} testID="thankyou-screen">
      <ImageBackground source={HERO} style={styles.hero} imageStyle={styles.heroImg}>
        <LinearGradient
          colors={["rgba(26,28,24,0.5)", "rgba(26,28,24,0.98)"]}
          style={StyleSheet.absoluteFill}
        />
        <View style={[styles.content, { paddingTop: insets.top + theme.spacing.xxl, paddingBottom: insets.bottom + theme.spacing.xl }]}>
          <Animated.View entering={ZoomIn.duration(500)} style={styles.iconWrap}>
            <Ionicons name="checkmark" size={44} color={theme.color.onBrandPrimary} />
          </Animated.View>

          <Animated.Text entering={FadeInUp.delay(200).duration(500)} style={styles.title}>
            Obrigado!
          </Animated.Text>

          <Animated.Text entering={FadeInUp.delay(300).duration(500)} style={styles.subtitle}>
            Entraremos em contacto brevemente para agendar a sua Sessao
            Estrategica gratuita + Plano de Crescimento Personalizado.
          </Animated.Text>

          <Animated.View entering={FadeInUp.delay(450).duration(500)} style={styles.infoCard}>
            <Ionicons name="mail-outline" size={18} color={theme.color.brandTertiary} />
            <Text style={styles.infoText}>
              Verifique o seu email — o relatorio detalhado em PDF esta a caminho.
            </Text>
          </Animated.View>

          <Animated.View entering={FadeInUp.delay(600).duration(500)} style={{ width: "100%" }}>
            <Pressable
              testID="thankyou-home-button"
              style={({ pressed }) => [styles.homeBtn, pressed && { opacity: 0.9 }]}
              onPress={() => router.replace("/")}
            >
              <Text style={styles.homeBtnText}>Voltar ao inicio</Text>
            </Pressable>
          </Animated.View>
        </View>
      </ImageBackground>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: theme.color.surfaceInverse },
  hero: { flex: 1 },
  heroImg: { resizeMode: "cover" },
  content: {
    flex: 1,
    paddingHorizontal: theme.spacing.xl,
    alignItems: "center",
    justifyContent: "center",
    gap: theme.spacing.lg,
    maxWidth: 560,
    alignSelf: "center",
    width: "100%",
  },
  iconWrap: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: theme.color.brandPrimary,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: theme.spacing.md,
    shadowColor: theme.color.brandPrimary,
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
  },
  title: {
    fontSize: 40,
    fontWeight: theme.weight.bold,
    color: theme.color.onSurfaceInverse,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 15,
    color: "rgba(250,250,250,0.8)",
    textAlign: "center",
    lineHeight: 22,
    paddingHorizontal: theme.spacing.md,
  },
  infoCard: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.sm,
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
    backgroundColor: "rgba(255,255,255,0.08)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.14)",
    marginTop: theme.spacing.md,
  },
  infoText: {
    flex: 1,
    fontSize: 12,
    color: "rgba(250,250,250,0.85)",
    lineHeight: 18,
  },
  homeBtn: {
    marginTop: theme.spacing.xl,
    height: 54,
    borderRadius: theme.radius.md,
    backgroundColor: theme.color.brandPrimary,
    alignItems: "center",
    justifyContent: "center",
  },
  homeBtnText: {
    color: theme.color.onBrandPrimary,
    fontSize: 15,
    fontWeight: theme.weight.semi,
  },
});
