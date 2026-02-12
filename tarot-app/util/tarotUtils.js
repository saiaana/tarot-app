import OpenAI from "openai";
import tarotCardsData from "../data/tarotCards.json";
import { cardImages } from "./cardImages";

// Промпты для разных языков
const PROMPTS_BY_LANGUAGE = {
  ru: {
    systemPrompt: "Ты опытный таролог и даёшь мистические предсказания. Твои ответы должны быть глубокими, но понятными. Используй символику карт Таро для создания осмысленного предсказания.",
    userMessageTemplate: (selectedCards, question) =>
      `Я выбрал карты: ${selectedCards.join(", ")}. Мой вопрос: ${question}. Дай мне толкование и совет. Уложи ответ в 500 символов, а начале ответа процитируй мой вопрос.`,
  },
  en: {
    systemPrompt: "You are an experienced tarot reader and give mystical predictions. Your answers should be deep but understandable. Use Tarot card symbolism to create a meaningful prediction.",
    userMessageTemplate: (selectedCards, question) =>
      `I have chosen the cards: ${selectedCards.join(", ")}. My question: ${question}. Give me an interpretation and advice. Keep the answer within 500 characters, and quote my question at the beginning of the response.`,
  },
  kr: {
    systemPrompt: "당신은 경험 많은 타로 리더이며 신비로운 예언을 제공합니다. 답변은 깊지만 이해하기 쉬워야 합니다. 타로 카드의 상징을 사용하여 의미 있는 예언을 만드세요.",
    userMessageTemplate: (selectedCards, question) =>
      `카드를 선택했습니다: ${selectedCards.join(", ")}. 내 질문: ${question}. 해석과 조언을 주세요. 답변은 500자 이내로 작성하고, 시작 부분에 내 질문을 인용해주세요.`,
  },
};

const DEFAULT_LANGUAGE = "en";

function getPromptsForLanguage(language = DEFAULT_LANGUAGE) {
  const lang = language.toLowerCase();
  return PROMPTS_BY_LANGUAGE[lang] || PROMPTS_BY_LANGUAGE[DEFAULT_LANGUAGE];
}

// Инициализация OpenAI клиента
const getOpenAIClient = () => {
  const apiKey = process.env.EXPO_PUBLIC_OPEN_AI_API_KEY;
  
  if (!apiKey) {
    throw new Error(
      "EXPO_PUBLIC_OPEN_AI_API_KEY is not set. Please add it to your .env file."
    );
  }
  
  return new OpenAI({
    apiKey: apiKey,
    dangerouslyAllowBrowser: true, // Для работы в браузере/Expo
  });
};

export async function fetchTarotCards() {
  try {
    const cards = tarotCardsData.map((card) => ({
      ...card,
      card_image: cardImages[card.image_name], // Локальное изображение через require()
    }));

    return cards;
  } catch (error) {
    console.error("Error Loading Cards", error);
    return [];
  }
}

export async function getTarotPrediction(t, question, selectedCards, language) {
  try {
    const apiKey = process.env.EXPO_PUBLIC_OPEN_AI_API_KEY;
    
    if (!apiKey) {
      throw new Error(
        "EXPO_PUBLIC_OPEN_AI_API_KEY is not set. Please create a .env file with EXPO_PUBLIC_OPEN_AI_API_KEY=sk-your-key"
      );
    }

    const openai = getOpenAIClient();
    const lang = language || DEFAULT_LANGUAGE;
    const prompts = getPromptsForLanguage(lang);

    // Используем переданные промпты или дефолтные для языка
    const systemPrompt = t("tarotPredictionQuestion") || prompts.systemPrompt;
    const userMessage = 
      `${t("myCards")} ${selectedCards.join(", ")}. ${t("myQuestion")} ${question}. ${t("giveAdvice")}` ||
      prompts.userMessageTemplate(selectedCards, question);

    console.log('📤 Sending request to OpenAI...');

    const response = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: systemPrompt,
        },
        {
          role: "user",
          content: userMessage,
        },
      ],
      max_tokens: 300,
      temperature: 0.7,
    });

    const prediction = response.choices?.[0]?.message?.content;

    if (!prediction) {
      throw new Error("No prediction received from OpenAI");
    }

    return prediction;
  } catch (error) {
    console.error("❌ Error getting prediction:", error);
    
    if (error.message.includes("EXPO_PUBLIC_OPEN_AI_API_KEY")) {
      throw error;
    }
    
    throw new Error(
      error.message || "Failed to get prediction from OpenAI"
    );
  }
}

export function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

export function validateQuestion(question, maxLength = 100) {
  if (!question || question.trim().length === 0) {
    return { isValid: false, error: "empty" };
  }
  if (question.length > maxLength) {
    return { isValid: false, error: "tooLong" };
  }
  return { isValid: true };
}
