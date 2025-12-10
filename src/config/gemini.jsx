import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({
  apiKey: "AIzaSyAE_k5xYnYyuiPP1GNbYyKYoUcmql8pV0g"
});

export async function runGemini(prompt) {
  try {
    const result = await ai.models.generateContent({
      // model: "gemini-2.5-flash",
      model: "gemini-2.5-flash-lite",
      contents: [
        {
          role: "user",
          parts: [{ text: prompt }],
        },
      ],
    });

    return result.candidates[0].content.parts[0].text;

  } catch (error) {
    if (error?.error?.code === 429) {
      return "❌ You hit free tier limit (20/day). Please wait or enable billing.";
    }

    return "⚠️ Something went wrong: " + error.message;
  }
}
