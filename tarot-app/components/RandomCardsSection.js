import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import {
  colors,
  fonts,
  typography,
  shadows,
  borderRadius,
  borderWidth,
  spacing,
} from "../constants/theme";

export default function RandomCardsSection({ randomCards }) {
  if (randomCards.length === 0) {
    return null;
  }

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.cardsContainer}
    >
      {randomCards.map((card, index) => (
        <View key={index} style={styles.cardContainer}>
          <View style={styles.imageFrame}>
            <Image source={card.card_image} style={styles.cardImage} />
          </View>
          <Text style={styles.cardName}>{card.english}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  cardsContainer: {
    gap: spacing["2xl"] - 2,
    paddingHorizontal: spacing.sm,
  },

  cardContainer: {
    width: 150,
    backgroundColor: colors.background.card,
    borderRadius: borderRadius.xl,
    padding: spacing["2xl"] - 2,
    alignItems: "center",
    ...shadows.xlarge,
    borderWidth: borderWidth.thin,
    borderColor: colors.border.dark,
    marginHorizontal: spacing.sm,
  },

  imageFrame: {
    width: 132,
    height: 204,
    borderRadius: borderRadius.sm,
    padding: spacing.xs,
    backgroundColor: colors.background.secondary,
    borderWidth: borderWidth.thin,
    borderColor: colors.border.secondary,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: spacing.base,
  },
  cardImage: {
    width: 120,
    height: 188,
    resizeMode: "contain",
    borderRadius: borderRadius.sm,
  },

  cardName: {
    marginTop: spacing.xs,
    fontFamily: fonts.semiBold,
    color: colors.text.secondary,
    fontSize: typography.size.sm,
    textAlign: "center",
    letterSpacing: typography.letterSpacing.tight,
  },
});
