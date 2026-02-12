import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { useTranslation } from "react-i18next";
import { useTarotReading } from "../hooks/useTarotReading";
import QuestionInput from "../components/QuestionInput";
import QuestionDisplay from "../components/QuestionDisplay";
import PredictionDisplay from "../components/PredictionDisplay";
import RandomCardsSection from "../components/RandomCardsSection";
import SmallButton from "../components/ui/SmallButton";
import {
  colors,
  fonts,
  typography,
  spacing,
  borderRadius,
  shadows,
} from "../constants/theme";

function MainScreen() {
  const { t } = useTranslation();
  const {
    randomCards,
    inputText,
    question,
    prediction,
    uiState,
    hasQuestion,
    hasCards,
    setInputText,
    handleSubmit,
    loadCards,
    onSubmitQuestion,
    handleChangeQuestion,
  } = useTarotReading();

  return (
    <View style={styles.container}>
      <View style={styles.background}>
        <View style={styles.orbPrimary} />
        <View style={styles.orbSecondary} />
      </View>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.titleBlock}>
          <Text style={styles.title}>🔮 {t("title")}</Text>
          <View style={styles.titleUnderline} />
        </View>

        {hasQuestion ? (
          <QuestionDisplay
            question={question}
            handleChangeQuestion={handleChangeQuestion}
          />
        ) : (
          <QuestionInput
            handleSubmit={handleSubmit}
            setInputText={setInputText}
            inputText={inputText}
          />
        )}

        <View style={styles.section}>
          {uiState.loading ? (
            <ActivityIndicator size="large" color={colors.accent.primary} />
          ) : (
            <RandomCardsSection randomCards={randomCards} />
          )}
        </View>

        <View style={styles.actionsCard}>
          <View style={styles.actions}>
            <SmallButton
              onPress={loadCards}
              disabled={!hasQuestion}
              loading={uiState.loading}
            >
              🃏 {t("drawCardsButton")}
            </SmallButton>

            <SmallButton
              onPress={onSubmitQuestion}
              disabled={!hasQuestion || !hasCards}
              loading={uiState.predictionLoading}
            >
              🔮 {t("getPredictionButton")}
            </SmallButton>
          </View>
        </View>

        {uiState.predictionLoading && (
          <ActivityIndicator
            size="large"
            color={colors.accent.primary}
            style={styles.loadingIndicator}
          />
        )}

        <PredictionDisplay prediction={prediction} />
      </ScrollView>
    </View>
  );
}

export default MainScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing["3xl"],
    position: "relative",
  },
  background: {
    ...StyleSheet.absoluteFillObject,
    overflow: "hidden",
  },
  orbPrimary: {
    position: "absolute",
    width: 260,
    height: 260,
    borderRadius: 130,
    backgroundColor: colors.accent.primary,
    opacity: 0.12,
    top: -80,
    left: -60,
  },
  orbSecondary: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: colors.accent.secondary,
    opacity: 0.1,
    bottom: -60,
    right: -40,
  },
  scrollContent: {
    paddingBottom: spacing["4xl"],
  },

  titleBlock: {
    alignItems: "center",
    marginBottom: spacing["3xl"],
  },
  title: {
    fontSize: typography.size["2xl"],
    fontFamily: fonts.bold,
    textTransform: "uppercase",
    color: colors.text.primary,
    textAlign: "center",
    letterSpacing: typography.letterSpacing.normal,
  },
  titleUnderline: {
    marginTop: spacing.base,
    width: 140,
    height: 2,
    backgroundColor: colors.accent.primary,
    borderRadius: 2,
  },

  section: {
    marginVertical: spacing.xl,
  },

  actionsCard: {
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.xl,
    padding: spacing.xl,
    borderWidth: 1,
    borderColor: colors.border.dark,
    ...shadows.small,
  },
  actions: {
    gap: spacing.lg,
  },

  loadingIndicator: {
    marginVertical: spacing["2xl"],
  },
});
