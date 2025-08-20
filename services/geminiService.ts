
import { GoogleGenAI, Chat } from "@google/genai";

if (!process.env.API_KEY) {
  // This is a placeholder. In a real environment, the key would be set.
  // For this self-contained example, we'll alert the user.
  // In a real app, this check might be in a server-side environment or build process.
  console.warn("API_KEY environment variable not set. Using a placeholder.");
  // @ts-ignore
  process.env.API_KEY = "YOUR_API_KEY_HERE"; // This won't work without a real key
}


const ai = new GoogleGenAI({ apiKey: process.env.API_KEY! });
const model = "gemini-2.5-flash";

export const createChatSession = (systemInstruction: string): Chat => {
  return ai.chats.create({
    model,
    config: {
      systemInstruction,
    },
  });
};

export const getMindfulnessExercise = async (): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model,
      contents: "Generate a short, 2-minute guided mindfulness or breathing exercise script suitable for someone feeling stressed.",
    });
    return response.text;
  } catch (error) {
    console.error("Error generating mindfulness exercise:", error);
    return "I'm having a little trouble right now. Let's try a simple breathing exercise: Breathe in for 4 seconds, hold for 4, and breathe out for 6. Repeat this a few times.";
  }
};
