import { useRouter } from "expo-router";
import { useMemo, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Pressable,
  ActivityIndicator,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Ionicons } from "@expo/vector-icons";
import Animated, {
  FadeIn,
  FadeOut,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";

import { theme } from "@/src/theme";
import { ANSWER_OPTIONS, AnswerValue, QUESTIONS } from "@/src/constants/questions";
import { useResponsive } from "@/src/hooks/use-responsive";

const BACKEND_URL = process.env.EXPO_PUBLIC_BACKEND_URL;

export default function Question() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { isDesktop, isTablet } = useResponsive();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, AnswerValue>>({});
  const [selected, setSelected] = useState<AnswerValue | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const progress = useSharedValue(0);

  const q = QUESTIONS[index];
  const totalQ = QUESTIONS.length;

  const progressStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`,
  }));

  const advanceProgress = (nextIdx: number) => {
    progress.value = withTiming((nextIdx + 1) / totalQ, { duration: 350 });
  };

  const onSelect = (val: AnswerValue) => {
    setSelected(val);
    Haptics.selectionAsync().catch(() => {});
    const newAnswers = { ...answers, [q.id]: val };
    setAnswers(newAnswers);

    // Auto-advance
    setTimeout(() => {
      if (index < totalQ - 1) {
        advanceProgress(index + 1);
        setIndex(index + 1);
        setSelected(null);
      } else {
        submit(newAnswers);
      }
    }, 260);
  };

  const submit = async (finalAnswers: Record<number, AnswerValue>) => {
    setSubmitting(true);
    setError(null);
    try {
      const payload = {
        answers: QUESTIONS.map((qq) => ({
          question_id: qq.id,
          value: finalAnswers[qq.id],
        })),
      };
      const res = await fetch(`${BACKEND_URL}/api/diagnostic`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      if (!res.ok) throw new Error("Erro no servidor");
      const data = await res.json();
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success).catch(() => {});
      router.replace({ pathname: "/dashboard", params: { id: data.id } });
    } catch (e: any) {
      setError(e?.message || "Erro ao calcular o PontiScore");
      setSubmitting(false);
    }
  };

  const goBack = () => {
    if (submitting) return;
    if (index === 0) {
      router.back();
      return;
    }
    const newIdx = index - 1;
    progress.value = withTiming((newIdx + 1) / totalQ, { duration: 250 });
    setIndex(newIdx);
    setSelected(answers[QUESTIONS[newIdx].id] || null);
  };

  const progressPct = useMemo(() => Math.round(((index + 1) / totalQ) * 100), [index, totalQ]);

  return (
    <View style={[styles.root, { paddingTop: insets.top }]} testID="question-screen">
      <View style={[styles.inner, (isDesktop || isTablet) && styles.innerWide]}>
      <View style={styles.header}>
        <Pressable onPress={goBack} hitSlop={12} testID="question-back-button">
          <Ionicons name="chevron-back" size={24} color={theme.color.onSurface} />
        </Pressable>
        <Text style={styles.headerStep} testID="question-progress-label">
          {index + 1} de {totalQ}
        </Text>
        <View style={{ width: 24 }} />
      </View>

      <View style={styles.progressTrack}>
        <Animated.View style={[styles.progressFill, progressStyle]} />
      </View>
      <Text style={styles.progressPct}>{progressPct}%</Text>

      {submitting ? (
        <View style={styles.loadingWrap} testID="question-loading">
          <ActivityIndicator size="large" color={theme.color.brandPrimary} />
          <Text style={styles.loadingText}>A calcular o seu PontiScore...</Text>
        </View>
      ) : (
        <Animated.View
          key={q.id}
          entering={FadeIn.duration(280)}
          exiting={FadeOut.duration(120)}
          style={styles.content}
        >
          <Text style={styles.pillar}>{q.pillar.toUpperCase()}</Text>
          <Text style={styles.question} testID={`question-text-${q.id}`}>
            {q.text}
          </Text>

          <View style={styles.options}>
            {ANSWER_OPTIONS.map((opt) => {
              const isSelected = selected === opt.value;
              return (
                <Pressable
                  key={opt.value}
                  testID={`question-option-${opt.value}`}
                  onPress={() => onSelect(opt.value)}
                  style={[styles.option, isSelected && styles.optionSelected]}
                >
                  <View style={[styles.radio, isSelected && styles.radioSelected]}>
                    {isSelected && (
                      <Ionicons
                        name="checkmark"
                        size={14}
                        color={theme.color.onBrandPrimary}
                      />
                    )}
                  </View>
                  <Text
                    style={[styles.optionLabel, isSelected && styles.optionLabelSelected]}
                  >
                    {opt.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {error && (
            <Text style={styles.error} testID="question-error">
              {error}
            </Text>
          )}
        </Animated.View>
      )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: theme.color.surface, paddingHorizontal: theme.spacing.xl },
  inner: { flex: 1 },
  innerWide: {
    width: "100%",
    maxWidth: 640,
    alignSelf: "center",
    paddingTop: theme.spacing.xl,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: theme.spacing.md,
  },
  headerStep: {
    fontSize: 13,
    color: theme.color.onSurfaceSecondary,
    fontWeight: theme.weight.medium,
  },
  progressTrack: {
    height: 4,
    backgroundColor: theme.color.surfaceTertiary,
    borderRadius: theme.radius.pill,
    overflow: "hidden",
    marginTop: theme.spacing.sm,
  },
  progressFill: {
    height: "100%",
    backgroundColor: theme.color.brandPrimary,
    borderRadius: theme.radius.pill,
  },
  progressPct: {
    marginTop: theme.spacing.xs,
    fontSize: 11,
    color: theme.color.onSurfaceSecondary,
    letterSpacing: 0.4,
    fontWeight: theme.weight.medium,
  },
  content: { flex: 1, paddingTop: theme.spacing.xxl },
  pillar: {
    fontSize: 11,
    fontWeight: theme.weight.semi,
    letterSpacing: 1.2,
    color: theme.color.brandPrimary,
    marginBottom: theme.spacing.md,
  },
  question: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: theme.weight.bold,
    color: theme.color.onSurface,
    marginBottom: theme.spacing.xxl,
  },
  options: { gap: theme.spacing.md },
  option: {
    flexDirection: "row",
    alignItems: "center",
    gap: theme.spacing.md,
    paddingVertical: theme.spacing.lg,
    paddingHorizontal: theme.spacing.lg,
    borderRadius: theme.radius.lg,
    borderWidth: 1.5,
    borderColor: theme.color.border,
    backgroundColor: theme.color.surfaceSecondary,
  },
  optionSelected: {
    borderColor: theme.color.brandPrimary,
    backgroundColor: "rgba(58,90,64,0.06)",
  },
  radio: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 1.5,
    borderColor: theme.color.borderStrong,
    alignItems: "center",
    justifyContent: "center",
  },
  radioSelected: {
    backgroundColor: theme.color.brandPrimary,
    borderColor: theme.color.brandPrimary,
  },
  optionLabel: {
    fontSize: 15,
    fontWeight: theme.weight.medium,
    color: theme.color.onSurface,
  },
  optionLabelSelected: {
    color: theme.color.brandPrimary,
    fontWeight: theme.weight.semi,
  },
  loadingWrap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: theme.spacing.md,
  },
  loadingText: {
    color: theme.color.onSurfaceSecondary,
    fontSize: 14,
  },
  error: {
    marginTop: theme.spacing.lg,
    color: theme.color.error,
    fontSize: 13,
    textAlign: "center",
  },
});
