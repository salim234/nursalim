import { GoogleGenAI } from "@google/genai";
import { getPortfolioDataContext } from '../i18n';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you'd want to handle this more gracefully.
  // For this context, we'll log an error.
  console.error("Gemini API key not found. Please set the API_KEY environment variable.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY! });
const model = 'gemini-2.5-flash';

export const getPortfolioAssistantResponseStream = async (userMessage: string, portfolioContext: string) => {
  try {
    const chat = ai.chats.create({
      model,
      config: {
        systemInstruction: portfolioContext,
      },
    });
    
    const result = await chat.sendMessageStream({ message: userMessage });
    return result;

  } catch (error) {
    console.error("Error generating content from Gemini:", error);
    throw new Error("Failed to get response from AI assistant.");
  }
};