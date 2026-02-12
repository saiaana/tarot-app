import { Image, StyleSheet, Text, View } from "react-native";
import Button from "../components/ui/Button";
import { useTranslation } from "react-i18next";
import LanguageSelector from "../components/LanguageSelector";
import { useLanguage } from "../hooks/useLanguage";
import { AVAILABLE_LANGUAGES } from "../constants/languages";
import {
  colors,
  shadows,
  borderRadius,
  spacing,
  fonts,
  typography,
} from "../constants/theme";
import "../src/i18n";

function Home({ navigation }) {
  const { t } = useTranslation();
  const { language, changeLanguage } = useLanguage();

  return (
    <View style={styles.container}>
      <View style={styles.background}>
        <View style={styles.orbPrimary} />
        <View style={styles.orbSecondary} />
      </View>
      <LanguageSelector
        currentLanguage={language}
        onLanguageChange={changeLanguage}
        languages={AVAILABLE_LANGUAGES}
      />
      <View style={styles.hero}>
        <Text style={styles.title}>🔮 {t("title")}</Text>
      </View>
      <View style={styles.imageWrapper}>
        <View style={styles.imageGlow} />
        <Image
          source={require("../assets/main-page-pic3.png")}
          style={styles.image}
        />
      </View>
      <View style={styles.cta}>
        <Button
          icon="arrow-forward"
          size={24}
          color={colors.text.secondary}
          onPress={() => {
            console.log("Navigating to Card Randomizer");
            navigation.navigate("MainScreen");
          }}
        >
          {t("button")}
        </Button>
      </View>
    </View>
  );
}

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: spacing["2xl"],
    paddingVertical: spacing["4xl"],
    position: "relative",
  },
  background: {
    ...StyleSheet.absoluteFillObject,
    overflow: "hidden",
  },
  orbPrimary: {
    position: "absolute",
    width: 280,
    height: 280,
    borderRadius: 140,
    backgroundColor: colors.accent.primary,
    opacity: 0.15,
    top: -60,
    left: -80,
  },
  orbSecondary: {
    position: "absolute",
    width: 220,
    height: 220,
    borderRadius: 110,
    backgroundColor: colors.accent.secondary,
    opacity: 0.12,
    bottom: -50,
    right: -60,
  },
  hero: {
    alignItems: "center",
    marginBottom: spacing["2xl"],
  },
  title: {
    fontSize: typography.size["2xl"],
    fontFamily: fonts.bold,
    color: colors.text.primary,
    textAlign: "center",
    letterSpacing: typography.letterSpacing.wide,
    textTransform: "uppercase",
  },
  imageWrapper: {
    position: "relative",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: spacing["3xl"],
  },
  imageGlow: {
    position: "absolute",
    width: 360,
    height: 360,
    borderRadius: 180,
    backgroundColor: colors.accent.primary,
    opacity: 0.2,
    ...shadows.xlarge,
  },
  image: {
    height: 320,
    width: 320,
    borderRadius: borderRadius.xl,
    ...shadows.xlarge,
    // borderWidth: 2,
    // borderColor: colors.accent.secondary,
  },
  cta: {
    width: "100%",
    alignItems: "center",
  },
});
