import { useState } from "react";
import { Alert } from "react-native";
import { useTranslation } from "react-i18next";
import {
  fetchTarotCards,
  getTarotPrediction,
  shuffleArray,
  validateQuestion,
} from "../util/tarotUtils";

const CARDS_TO_DRAW = 3;
const MAX_QUESTION_LENGTH = 100;

export function useTarotReading() {
  const { t, i18n } = useTranslation();
  const [randomCards, setRandomCards] = useState([]);
  const [inputText, setInputText] = useState("");
  const [question, setQuestion] = useState("");
  const [prediction, setPrediction] = useState("");
  const [uiState, setUiState] = useState({
    loading: false,
    predictionLoading: false,
  });

  const handleSubmit = () => {
    const validation = validateQuestion(inputText, MAX_QUESTION_LENGTH);

    if (!validation.isValid) {
      if (validation.error === "empty") {
        Alert.alert(t("error"), t("noQuestionError"));
      } else if (validation.error === "tooLong") {
        Alert.alert(t("error"), t("lengthError"));
      }
      return;
    }

    setQuestion(inputText);
    setInputText("");
    Alert.alert(t("success"), t("questionSaved"));
  };

  const loadCards = async () => {
    if (!question) {
      Alert.alert(t("error"), t("noQuestionError"));
      return;
    }

    setUiState((prev) => ({ ...prev, loading: true }));
    setPrediction("");

    try {
      const cards = await fetchTarotCards();
      const shuffled = shuffleArray(cards);
      const selectedCards = shuffled.slice(0, CARDS_TO_DRAW);
      setRandomCards(selectedCards);
    } catch (error) {
      console.error("Failed to load cards:", error);
      Alert.alert(t("error"), t("cardsLoadError"));
    } finally {
      setUiState((prev) => ({ ...prev, loading: false }));
    }
  };

  const onSubmitQuestion = async () => {
    if (!question) {
      Alert.alert(t("error"), t("noQuestionError"));
      return;
    }

    if (randomCards.length === 0) {
      Alert.alert(t("error"), t("noCardsError"));
      return;
    }

    setUiState((prev) => ({ ...prev, predictionLoading: true }));

    try {
      const cardNames = randomCards.map((card) => card.english);
      const predictionText = await getTarotPrediction(
        t,
        question,
        cardNames,
        i18n.language
      );
      setPrediction(predictionText);
    } catch (error) {
      console.error("Error getting prediction:", error);
      Alert.alert(t("error"), t("predictionError"));
      setPrediction("");
    } finally {
      setUiState((prev) => ({ ...prev, predictionLoading: false }));
    }
  };

  const handleChangeQuestion = () => {
    setQuestion("");
    setPrediction("");
    setRandomCards([]);
  };

  const hasQuestion = Boolean(question);
  const hasCards = randomCards.length > 0;

  return {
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
  };
}
