import { GoogleGenAI, Type } from "@google/genai";
import type { FlashcardData } from "../types";

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable is not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const flashcardSchema = {
  type: Type.ARRAY,
  items: {
    type: Type.OBJECT,
    properties: {
      question: {
        type: Type.STRING,
        description: "The question for the flashcard.",
      },
      answer: {
        type: Type.STRING,
        description: "The concise answer to the question.",
      },
    },
    required: ["question", "answer"],
  },
};

export const generateFlashcards = async (topic: string): Promise<FlashcardData[]> => {
  try {
    const prompt = `Generate a set of exactly 10 flashcards for the topic: "${topic}". Each flashcard should have a clear question and a concise, accurate answer suitable for studying.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: flashcardSchema,
        temperature: 0.7,
      },
    });
    
    const jsonText = response.text.trim();
    const flashcards: FlashcardData[] = JSON.parse(jsonText);

    if (!Array.isArray(flashcards) || flashcards.length === 0) {
      throw new Error("API로부터 유효하지 않은 응답 형식을 받았습니다.");
    }

    return flashcards;
  } catch (error) {
    console.error("Error generating flashcards:", error);
    throw new Error("플래시카드 생성에 실패했습니다. API가 사용 중일 수 있으니 다시 시도해 주세요.");
  }
};