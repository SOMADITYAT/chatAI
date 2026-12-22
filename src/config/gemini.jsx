import { GoogleGenAI } from "@google/genai";

// Configure VITE_GEMINI_API_KEY in Vercel Project Settings > Environment Variables.
// Never commit API keys to source control.
const apiKey = import.meta.env.VITE_GEMINI_API_KEY;

export async function runGemini(prompt) {
  if (!apiKey) {
    return "AI service is not configured yet. Add VITE_GEMINI_API_KEY in the Vercel project environment variables and redeploy.";
  }

  try {
    const ai = new GoogleGenAI({ apiKey });
    const result = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents: [{ role: "user", parts: [{ text: prompt }] }],
    });
    return result.candidates?.[0]?.content?.parts?.[0]?.text ?? "No response was returned.";
  } catch (error) {
    if (error?.error?.code === 429) return "The AI service has reached its current usage limit. Please try again later.";
    return "Something went wrong: " + (error?.message ?? "Unknown error");
  }
}
