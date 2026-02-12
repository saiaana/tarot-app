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

const SUPPORTED_LANGUAGES = Object.keys(PROMPTS_BY_LANGUAGE);
const DEFAULT_LANGUAGE = "en";

export const GPT_CONFIG = {
  model: process.env.GPT_MODEL || "gpt-4o-mini",
  maxTokens: parseInt(process.env.GPT_MAX_TOKENS || "300", 10),
  temperature: parseFloat(process.env.GPT_TEMPERATURE || "0.7"),
  apiUrl: "https://api.openai.com/v1/chat/completions",
  timeout: parseInt(process.env.GPT_TIMEOUT || "30000", 10),
  supportedLanguages: SUPPORTED_LANGUAGES,
  defaultLanguage: DEFAULT_LANGUAGE,
};

export function getPromptsForLanguage(language = DEFAULT_LANGUAGE) {
  const lang = language.toLowerCase();
  const prompts = PROMPTS_BY_LANGUAGE[lang] || PROMPTS_BY_LANGUAGE[DEFAULT_LANGUAGE];
  
  return {
    systemPrompt: process.env.GPT_SYSTEM_PROMPT || prompts.systemPrompt,
    userMessageTemplate: prompts.userMessageTemplate,
  };
}

export function getGPTRequestConfig(options = {}) {
  const {
    language = GPT_CONFIG.defaultLanguage,
    systemPrompt,
    userMessage,
    selectedCards,
    question,
    model,
    maxTokens,
    temperature,
  } = options;

  const languagePrompts = getPromptsForLanguage(language);

  const finalSystemPrompt = systemPrompt || languagePrompts.systemPrompt;

  let finalUserMessage = userMessage;
  if (!finalUserMessage && selectedCards && question) {
    finalUserMessage = languagePrompts.userMessageTemplate(selectedCards, question);
  }

  if (!finalUserMessage) {
    throw new Error("User message is required");
  }

  return {
    model: model || GPT_CONFIG.model,
    messages: [
      {
        role: "system",
        content: finalSystemPrompt,
      },
      {
        role: "user",
        content: finalUserMessage,
      },
    ],
    max_tokens: maxTokens || GPT_CONFIG.maxTokens,
    temperature: temperature || GPT_CONFIG.temperature,
  };
}
