import { useState } from "react";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Modal,
  Pressable,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LANGUAGE_NAMES } from "../constants/languages";
import {
  colors,
  fonts,
  typography,
  shadows,
  borderRadius,
  borderWidth,
  spacing,
} from "../constants/theme";


function LanguageSelector({
  currentLanguage,
  onLanguageChange,
  languages,
  position,
}) {
  const [modalVisible, setModalVisible] = useState(false);

  const handleSelectLanguage = (lang) => {
    onLanguageChange(lang);
    setModalVisible(false);
  };

  const containerStyle = [
    styles.container,
    position && {
      top: position.top ?? DEFAULT_POSITION.top,
      right: position.right ?? DEFAULT_POSITION.right,
      bottom: position.bottom,
      left: position.left,
    },
  ];

  return (
    <View style={containerStyle}>
      <TouchableOpacity
        style={styles.selectorButton}
        onPress={() => setModalVisible(true)}
        activeOpacity={0.7}
      >
        <Text style={styles.selectorText}>
          {LANGUAGE_NAMES[currentLanguage] || currentLanguage.toUpperCase()}
        </Text>
        <Ionicons name="chevron-down" size={18} color={colors.text.primary} />
      </TouchableOpacity>

      <Modal
        transparent={true}
        animationType="fade"
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <Pressable
          style={styles.modalOverlay}
          onPress={() => setModalVisible(false)}
        >
          <View style={styles.modalContent}>
            {languages.map((lang) => (
              <TouchableOpacity
                key={lang}
                style={[
                  styles.option,
                  currentLanguage === lang && styles.selectedOption,
                ]}
                onPress={() => handleSelectLanguage(lang)}
              >
                <Text
                  style={[
                    styles.optionText,
                    currentLanguage === lang && styles.selectedOptionText,
                  ]}
                >
                  {LANGUAGE_NAMES[lang] || lang.toUpperCase()}
                </Text>
                {currentLanguage === lang && (
                  <Ionicons name="checkmark" size={20} color={colors.accent.primary} />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}

export default LanguageSelector;

const DEFAULT_POSITION = {
  top: 50,
  right: 20,
};

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    ...DEFAULT_POSITION,
    zIndex: 1000,
  },
  selectorButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.background.secondary,
    paddingVertical: spacing.base,
    paddingHorizontal: spacing.xl,
    borderRadius: borderRadius.xl,
    borderWidth: borderWidth.medium,
    borderColor: colors.border.primary,
    gap: spacing.md,
    ...shadows.small,
    elevation: 6,
  },
  selectorText: {
    color: colors.text.primary,
    fontFamily: fonts.semiBold,
    fontSize: typography.size.base,
    letterSpacing: typography.letterSpacing.normal,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: colors.overlay,
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: colors.background.secondary,
    borderRadius: borderRadius.xl,
    padding: spacing.md,
    minWidth: 120,
    borderWidth: borderWidth.medium,
    borderColor: colors.border.primary,
    ...shadows.xlarge,
  },
  option: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: spacing["2xl"] - 2,
    paddingHorizontal: spacing["2xl"],
    borderRadius: borderRadius.sm,
    marginVertical: 2,
  },
  selectedOption: {
    backgroundColor: colors.background.selected,
  },
  optionText: {
    color: colors.text.secondary,
    fontFamily: fonts.semiBold,
    fontSize: typography.size.md,
    letterSpacing: typography.letterSpacing.normal,
  },
  selectedOptionText: {
    color: colors.text.primary,
    fontFamily: fonts.bold,
  },
});
