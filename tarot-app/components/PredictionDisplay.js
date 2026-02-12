import { Text } from "react-native";
import { useTranslation } from "react-i18next";
import Card from "./ui/Card";
import { commonStyles, colors, borderWidth } from "../constants/theme";

export default function PredictionDisplay({ prediction }) {
  const { t } = useTranslation();

  if (!prediction) return null;

  return (
    <Card
      title={t("predictionTitle")}
      style={{ borderColor: colors.border.primary, borderWidth: borderWidth.thin }}
    >
      <Text style={commonStyles.bodyText}>{prediction}</Text>
    </Card>
  );
}
