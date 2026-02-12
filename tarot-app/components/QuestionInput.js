import { StyleSheet, Text, TextInput, View } from "react-native";
import SmallButton from "./ui/SmallButton";
import { useTranslation } from "react-i18next";
import {
  colors,
  fonts,
  typography,
  shadows,
  borderRadius,
  borderWidth,
  spacing,
} from "../constants/theme";

function QuestionInput({ handleSubmit, setInputText, inputText }) {
  const { t } = useTranslation();

  return (
    <View style={styles.wrapper}>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder={t("inputQuestion")}
          placeholderTextColor={colors.text.placeholder}
          multiline
          value={inputText}
          onChangeText={setInputText}
          textAlignVertical="top"
        />
      </View>

      <SmallButton onPress={handleSubmit}>
        🔮 {t("sendQuestionButton")}
      </SmallButton>
    </View>
  );
}

export default QuestionInput;

const styles = StyleSheet.create({
  wrapper: {
    width: "100%",
    alignItems: "stretch",
    marginBottom: spacing["2xl"],
  },

  label: {
    color: colors.text.muted,
    fontFamily: fonts.semiBold,
    fontSize: typography.size.base,
    marginBottom: spacing.sm,
    textTransform: "uppercase",
    letterSpacing: typography.letterSpacing.normal,
    alignSelf: "flex-start",
  },

  inputContainer: {
    width: "100%",
    backgroundColor: colors.background.card,
    borderRadius: borderRadius.lg,
    borderWidth: borderWidth.thin,
    borderColor: colors.border.dark,
    padding: spacing.xl,
    marginBottom: spacing.xl,
    ...shadows.medium,
  },

  input: {
    minHeight: 110,
    color: colors.text.primary,
    fontSize: typography.size.md,
    lineHeight: typography.lineHeight.normal,
    fontFamily: fonts.regular,
  },
});
