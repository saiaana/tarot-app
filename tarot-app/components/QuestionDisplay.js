import { Text } from "react-native";
import SmallButton from "./ui/SmallButton";
import Card from "./ui/Card";
import { useTranslation } from "react-i18next";
import { commonStyles, colors, borderWidth } from "../constants/theme";

export default function QuestionDisplay({ question, handleChangeQuestion }) {
  const { t } = useTranslation();
  return (
    <Card
      title={t("questionText")}
      style={{ borderColor: colors.border.primary, borderWidth: borderWidth.thin }}
    >
      <Text style={commonStyles.bodyText}>{question}</Text>
      <SmallButton onPress={handleChangeQuestion}>
        ✏️ {t("changeQuestion")}
      </SmallButton>
    </Card>
  );
}
