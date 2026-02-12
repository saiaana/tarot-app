import { StyleSheet, Text, View } from "react-native";
import { commonStyles } from "../../constants/theme";

export default function Card({ children, title, style, titleStyle }) {
  return (
    <View style={[styles.card, style]}>
      {title && (
        <Text style={[commonStyles.label, titleStyle]}>{title}</Text>
      )}
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    ...commonStyles.card,
  },
});
