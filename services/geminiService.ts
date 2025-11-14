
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
      throw new Error("Received an invalid response format from the API.");
    }

    return flashcards;
  } catch (error) {
    console.error("Error generating flashcards:", error);
    throw new Error("Failed to generate flashcards. The API may be busy, please try again.");
  }
};
