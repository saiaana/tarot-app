import { GPT_CONFIG, getGPTRequestConfig } from "../config/gptConfig.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { question, selectedCards, systemPrompt, userMessage, language } = req.body;

    if (!question || !selectedCards || !Array.isArray(selectedCards)) {
      return res.status(400).json({ error: "Invalid request data" });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      console.error("OPENAI_API_KEY is not set");
      return res.status(500).json({ error: "Server configuration error" });
    }

    // Получаем конфигурацию для запроса с учетом языка
    // Если промпты не переданы, используем дефолтные для указанного языка
    const requestConfig = getGPTRequestConfig({
      language: language || GPT_CONFIG.defaultLanguage,
      systemPrompt,
      userMessage,
      selectedCards,
      question,
    });

    const response = await fetch(GPT_CONFIG.apiUrl, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(requestConfig),
    });

    if (!response.ok) {
      const errorData = await response.text();
      console.error("OpenAI API error:", errorData);
      return res.status(response.status).json({ error: "Failed to get prediction" });
    }

    const data = await response.json();
    const prediction = data.choices?.[0]?.message?.content;

    if (!prediction) {
      return res.status(500).json({ error: "No prediction received" });
    }

    return res.status(200).json({ prediction });
  } catch (error) {
    console.error("Server error:", error);
    return res.status(500).json({ error: "Internal server error" });
  }
}
  