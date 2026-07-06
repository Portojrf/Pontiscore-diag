import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import Svg, { Circle, G } from "react-native-svg";
import Animated, { FadeInUp } from "react-native-reanimated";

import { theme } from "@/src/theme";
import { useResponsive } from "@/src/hooks/use-responsive";

const BACKEND_URL = process.env.EXPO_PUBLIC_BACKEND_URL;

type PillarScore = {
  key: string;
  label: string;
  score: number;
  raw: number;
  max_raw: number;
};

type DiagnosticResult = {
  id: string;
  total_score: number;
  tier: string;
  pillar_scores: PillarScore[];
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
};

export default function Dashboard() {
  const params = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { isDesktop, isTablet } = useResponsive();

  const [result, setResult] = useState<DiagnosticResult | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  // Lead form state
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (!params.id) {
      setLoadError("Diagnostico nao encontrado");
      setLoading(false);
      return;
    }
    // Recompute isn't available; the diagnostic result was returned by the /diagnostic endpoint
    // and we don't fetch it back. Instead, we passed only the id. Refetch by re-calculating is impossible.
    // Simple approach: keep state via a fresh call using a lightweight GET endpoint. If none, we store
    // no fetch and rely on the id path; here we call GET fallback.
    (async () => {
      try {
        const res = await fetch(`${BACKEND_URL}/api/diagnostic/${params.id}`);
        if (res.ok) {
          const data = await res.json();
          setResult(data);
        } else {
          setLoadError("Nao foi possivel carregar o diagnostico");
        }
      } catch {
        setLoadError("Erro de ligacao ao servidor");
      } finally {
        setLoading(false);
      }
    })();
  }, [params.id]);

  const validate = () => {
    if (!name.trim()) return "Introduza o seu nome";
    if (!company.trim()) return "Introduza o nome da empresa";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return "Email invalido";
    return null;
  };

  const submitLead = async () => {
    if (!result) return;
    const v = validate();
    if (v) {
      setFormError(v);
      return;
    }
    setFormError(null);
    setSubmitting(true);
    try {
      const res = await fetch(`${BACKEND_URL}/api/lead`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          company: company.trim(),
          email: email.trim(),
          phone: phone.trim() || null,
          diagnostic_id: result.id,
        }),
      });
      if (!res.ok) throw new Error("Erro ao submeter");
      router.replace("/thankyou");
    } catch (e: any) {
      setFormError(e?.message || "Erro ao submeter formulario");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <View style={[styles.root, styles.centered, { paddingTop: insets.top }]}>
        <ActivityIndicator size="large" color={theme.color.brandPrimary} />
        <Text style={styles.loadingText}>A preparar o seu relatorio...</Text>
      </View>
    );
  }

  if (loadError || !result) {
    return (
      <View style={[styles.root, styles.centered, { paddingTop: insets.top }]}>
        <Ionicons name="alert-circle-outline" size={40} color={theme.color.error} />
        <Text style={styles.errorTitle}>{loadError || "Erro"}</Text>
        <Pressable onPress={() => router.replace("/")} style={styles.retryBtn}>
          <Text style={styles.retryText}>Voltar ao inicio</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : undefined}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        <ScrollView
          style={styles.root}
          contentContainerStyle={[
            styles.scrollContent,
            (isDesktop || isTablet) && styles.scrollContentWide,
            { paddingTop: insets.top + theme.spacing.md, paddingBottom: insets.bottom + theme.spacing.xxl },
          ]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Header */}
          <View style={styles.headerRow}>
            <Text style={styles.eyebrow}>O SEU PONTISCORE</Text>
            <Pressable onPress={() => router.replace("/")} testID="dashboard-home-button" hitSlop={12}>
              <Ionicons name="close" size={22} color={theme.color.onSurfaceSecondary} />
            </Pressable>
          </View>

          {/* Gauge */}
          <Animated.View entering={FadeInUp.duration(500)} style={styles.gaugeWrap}>
            <ScoreGauge score={result.total_score} />
            <Text style={styles.tierText} testID="dashboard-tier">
              {result.tier}
            </Text>
          </Animated.View>

          {/* Pillars */}
          <Animated.View entering={FadeInUp.delay(150).duration(500)}>
            <Text style={styles.sectionTitle}>Pontuacao por Pilar</Text>
            <View style={styles.pillarList}>
              {result.pillar_scores.map((p) => (
                <View key={p.key} style={styles.pillarRow} testID={`pillar-${p.key}`}>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.pillarLabel}>{p.label}</Text>
                    <View style={styles.pillarBarTrack}>
                      <View style={[styles.pillarBarFill, { width: `${p.score}%` }]} />
                    </View>
                  </View>
                  <Text style={styles.pillarScore}>{p.score}</Text>
                </View>
              ))}
            </View>
          </Animated.View>

          {/* Strengths & Weaknesses */}
          <View style={styles.swRow}>
            <Animated.View entering={FadeInUp.delay(250).duration(500)} style={[styles.swCard, styles.strengthCard]}>
              <View style={styles.swHeader}>
                <Ionicons name="trending-up" size={16} color={theme.color.brandPrimary} />
                <Text style={styles.swTitle}>Pontos Fortes</Text>
              </View>
              {result.strengths.length ? (
                result.strengths.map((s) => (
                  <Text key={s} style={styles.swItem}>• {s}</Text>
                ))
              ) : (
                <Text style={styles.swEmpty}>Ainda sem pontos fortes destacados.</Text>
              )}
            </Animated.View>

            <Animated.View entering={FadeInUp.delay(300).duration(500)} style={[styles.swCard, styles.weakCard]}>
              <View style={styles.swHeader}>
                <Ionicons name="alert-circle-outline" size={16} color={theme.color.warning} />
                <Text style={styles.swTitle}>Pontos Fracos</Text>
              </View>
              {result.weaknesses.length ? (
                result.weaknesses.map((s) => (
                  <Text key={s} style={styles.swItem}>• {s}</Text>
                ))
              ) : (
                <Text style={styles.swEmpty}>Sem pontos criticos.</Text>
              )}
            </Animated.View>
          </View>

          {/* Recommendations */}
          <Animated.View entering={FadeInUp.delay(360).duration(500)}>
            <Text style={styles.sectionTitle}>Recomendacoes Personalizadas</Text>
            <View style={styles.recList}>
              {result.recommendations.map((r, i) => (
                <View key={i} style={styles.recItem}>
                  <View style={styles.recNum}>
                    <Text style={styles.recNumText}>{i + 1}</Text>
                  </View>
                  <Text style={styles.recText}>{r}</Text>
                </View>
              ))}
            </View>
          </Animated.View>

          {/* Report note */}
          <Animated.View entering={FadeInUp.delay(420).duration(500)} style={styles.reportNote}>
            <Ionicons name="document-text-outline" size={18} color={theme.color.brandPrimary} />
            <Text style={styles.reportNoteText}>
              Este e o seu relatorio automatico. Preencha os dados abaixo para receber
              o PDF por email + Sessao Estrategica gratuita.
            </Text>
          </Animated.View>

          {/* CTA / Lead Form */}
          <Animated.View entering={FadeInUp.delay(500).duration(500)} style={styles.leadCard} testID="lead-form">
            <Text style={styles.leadEyebrow}>OFERTA GRATUITA</Text>
            <Text style={styles.leadTitle}>O seu diagnostico esta concluido</Text>
            <Text style={styles.leadSubtitle}>
              Receba gratuitamente uma Sessao Estrategica + Plano de Crescimento
              Personalizado.
            </Text>

            <View style={styles.benefits}>
              {[
                "Prioridades para os proximos 30 dias",
                "Oportunidades de alcance e engagement",
                "Estrategia de geracao de contactos",
              ].map((b) => (
                <View key={b} style={styles.benefitRow}>
                  <Ionicons name="checkmark-circle" size={16} color={theme.color.brandPrimary} />
                  <Text style={styles.benefitText}>{b}</Text>
                </View>
              ))}
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>Nome</Text>
              <TextInput
                testID="lead-name-input"
                value={name}
                onChangeText={setName}
                placeholder="O seu nome"
                placeholderTextColor={theme.color.onSurfaceSecondary}
                style={styles.input}
                autoCapitalize="words"
              />
            </View>
            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>Empresa</Text>
              <TextInput
                testID="lead-company-input"
                value={company}
                onChangeText={setCompany}
                placeholder="Nome da empresa"
                placeholderTextColor={theme.color.onSurfaceSecondary}
                style={styles.input}
              />
            </View>
            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>Email</Text>
              <TextInput
                testID="lead-email-input"
                value={email}
                onChangeText={setEmail}
                placeholder="email@empresa.pt"
                placeholderTextColor={theme.color.onSurfaceSecondary}
                style={styles.input}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>
            <View style={styles.formGroup}>
              <Text style={styles.formLabel}>Telefone (opcional)</Text>
              <TextInput
                testID="lead-phone-input"
                value={phone}
                onChangeText={setPhone}
                placeholder="+351 900 000 000"
                placeholderTextColor={theme.color.onSurfaceSecondary}
                style={styles.input}
                keyboardType="phone-pad"
              />
            </View>

            {formError && (
              <Text style={styles.formError} testID="lead-form-error">
                {formError}
              </Text>
            )}

            <Pressable
              testID="lead-submit-button"
              onPress={submitLead}
              disabled={submitting}
              style={({ pressed }) => [
                styles.submitBtn,
                pressed && { opacity: 0.9 },
                submitting && { opacity: 0.7 },
              ]}
            >
              {submitting ? (
                <ActivityIndicator color={theme.color.onBrandPrimary} />
              ) : (
                <>
                  <Text style={styles.submitText}>
                    Quero Receber a Minha Sessao Estrategica
                  </Text>
                  <Ionicons name="arrow-forward" size={16} color={theme.color.onBrandPrimary} />
                </>
              )}
            </Pressable>
            <Text style={styles.formHint}>Sem compromisso. Resposta em 24h uteis.</Text>
          </Animated.View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}

// --- Score Gauge component ---
function ScoreGauge({ score }: { score: number }) {
  const size = 200;
  const strokeWidth = 14;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const arcFraction = 0.75; // 270deg arc
  const arcLength = circumference * arcFraction;
  const filled = arcLength * (Math.max(0, Math.min(100, score)) / 100);

  const color =
    score >= 80
      ? theme.color.brandPrimary
      : score >= 60
      ? theme.color.brandSecondary
      : score >= 40
      ? theme.color.warning
      : theme.color.error;

  return (
    <View style={{ width: size, height: size, alignItems: "center", justifyContent: "center" }}>
      <Svg width={size} height={size}>
        <G rotation="135" origin={`${size / 2}, ${size / 2}`}>
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={theme.color.surfaceTertiary}
            strokeWidth={strokeWidth}
            fill="none"
            strokeDasharray={`${arcLength} ${circumference}`}
            strokeLinecap="round"
          />
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={color}
            strokeWidth={strokeWidth}
            fill="none"
            strokeDasharray={`${filled} ${circumference}`}
            strokeLinecap="round"
          />
        </G>
      </Svg>
      <View style={StyleSheet.absoluteFill}>
        <View style={{ flex: 1, alignItems: "center", justifyContent: "center" }}>
          <Text style={gaugeStyles.value} testID="dashboard-total-score">
            {score}
          </Text>
          <Text style={gaugeStyles.max}>/ 100</Text>
        </View>
      </View>
    </View>
  );
}

const gaugeStyles = StyleSheet.create({
  value: {
    fontSize: 56,
    fontWeight: theme.weight.black,
    color: theme.color.onSurface,
    lineHeight: 60,
  },
  max: {
    fontSize: 13,
    color: theme.color.onSurfaceSecondary,
    marginTop: 2,
    fontWeight: theme.weight.medium,
  },
});

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: theme.color.surface },
  scrollContent: {
    paddingHorizontal: theme.spacing.xl,
    gap: theme.spacing.xl,
  },
  scrollContentWide: {
    width: "100%",
    maxWidth: 900,
    alignSelf: "center",
    paddingHorizontal: theme.spacing.xxl,
  },
  centered: { alignItems: "center", justifyContent: "center", flex: 1, gap: theme.spacing.md },
  loadingText: { color: theme.color.onSurfaceSecondary, marginTop: theme.spacing.sm },
  errorTitle: { fontSize: 16, color: theme.color.onSurface, fontWeight: theme.weight.semi },
  retryBtn: {
    marginTop: theme.spacing.md,
    paddingHorizontal: theme.spacing.xl,
    paddingVertical: theme.spacing.md,
    backgroundColor: theme.color.brandPrimary,
    borderRadius: theme.radius.pill,
  },
  retryText: { color: theme.color.onBrandPrimary, fontWeight: theme.weight.semi },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: theme.weight.semi,
    letterSpacing: 1.4,
    color: theme.color.brandPrimary,
  },

  gaugeWrap: { alignItems: "center", gap: theme.spacing.md },
  tierText: {
    fontSize: 15,
    color: theme.color.onSurfaceSecondary,
    fontWeight: theme.weight.medium,
    textAlign: "center",
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: theme.weight.bold,
    color: theme.color.onSurface,
    marginBottom: theme.spacing.md,
  },

  pillarList: { gap: theme.spacing.md },
  pillarRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.md,
    padding: theme.spacing.md,
    backgroundColor: theme.color.surfaceSecondary,
    borderRadius: theme.radius.md,
  },
  pillarLabel: {
    fontSize: 13,
    fontWeight: theme.weight.medium,
    color: theme.color.onSurface,
    marginBottom: 6,
  },
  pillarBarTrack: {
    height: 6,
    backgroundColor: theme.color.surfaceTertiary,
    borderRadius: theme.radius.pill,
    overflow: "hidden",
  },
  pillarBarFill: {
    height: "100%",
    backgroundColor: theme.color.brandPrimary,
    borderRadius: theme.radius.pill,
  },
  pillarScore: {
    minWidth: 34,
    textAlign: "right",
    fontSize: 16,
    fontWeight: theme.weight.bold,
    color: theme.color.brandPrimary,
  },

  swRow: { flexDirection: "row", gap: theme.spacing.md },
  swCard: {
    flex: 1,
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    minHeight: 120,
  },
  strengthCard: {
    borderColor: theme.color.border,
    backgroundColor: "rgba(58,90,64,0.05)",
  },
  weakCard: {
    borderColor: theme.color.border,
    backgroundColor: "rgba(221,161,94,0.08)",
  },
  swHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    marginBottom: theme.spacing.sm,
  },
  swTitle: {
    fontSize: 13,
    fontWeight: theme.weight.semi,
    color: theme.color.onSurface,
  },
  swItem: {
    fontSize: 12,
    color: theme.color.onSurfaceSecondary,
    lineHeight: 18,
    marginBottom: 3,
  },
  swEmpty: { fontSize: 12, color: theme.color.onSurfaceSecondary, fontStyle: "italic" },

  recList: { gap: theme.spacing.md },
  recItem: {
    flexDirection: "row",
    gap: theme.spacing.md,
    padding: theme.spacing.md,
    backgroundColor: theme.color.surfaceSecondary,
    borderRadius: theme.radius.md,
  },
  recNum: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: theme.color.brandPrimary,
    alignItems: "center",
    justifyContent: "center",
  },
  recNumText: {
    color: theme.color.onBrandPrimary,
    fontSize: 12,
    fontWeight: theme.weight.bold,
  },
  recText: {
    flex: 1,
    fontSize: 13,
    lineHeight: 20,
    color: theme.color.onSurface,
  },

  reportNote: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: theme.spacing.sm,
    padding: theme.spacing.md,
    borderRadius: theme.radius.md,
    borderWidth: 1,
    borderColor: theme.color.border,
    backgroundColor: theme.color.surface,
  },
  reportNoteText: {
    flex: 1,
    fontSize: 12,
    color: theme.color.onSurfaceSecondary,
    lineHeight: 18,
  },

  leadCard: {
    padding: theme.spacing.xl,
    borderRadius: theme.radius.lg,
    backgroundColor: theme.color.surfaceInverse,
    gap: theme.spacing.md,
  },
  leadEyebrow: {
    fontSize: 11,
    fontWeight: theme.weight.semi,
    letterSpacing: 1.4,
    color: theme.color.brandTertiary,
  },
  leadTitle: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: theme.weight.bold,
    color: theme.color.onSurfaceInverse,
  },
  leadSubtitle: {
    fontSize: 13,
    color: "rgba(250,250,250,0.72)",
    lineHeight: 20,
  },
  benefits: { gap: theme.spacing.sm, marginTop: theme.spacing.sm, marginBottom: theme.spacing.md },
  benefitRow: { flexDirection: "row", alignItems: "center", gap: theme.spacing.sm },
  benefitText: { color: "rgba(250,250,250,0.85)", fontSize: 13, flex: 1 },

  formGroup: { gap: 6 },
  formLabel: {
    fontSize: 12,
    color: "rgba(250,250,250,0.65)",
    fontWeight: theme.weight.medium,
  },
  input: {
    backgroundColor: "rgba(255,255,255,0.08)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.12)",
    borderRadius: theme.radius.md,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
    color: theme.color.onSurfaceInverse,
    fontSize: 15,
  },
  formError: {
    color: theme.color.warning,
    fontSize: 12,
    marginTop: 4,
  },
  submitBtn: {
    marginTop: theme.spacing.md,
    height: 54,
    borderRadius: theme.radius.md,
    backgroundColor: theme.color.brandSecondary,
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
    gap: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
  },
  submitText: {
    color: theme.color.onBrandPrimary,
    fontSize: 14,
    fontWeight: theme.weight.semi,
    textAlign: "center",
  },
  formHint: {
    color: "rgba(250,250,250,0.55)",
    fontSize: 11,
    textAlign: "center",
    marginTop: 2,
  },
});
