import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

export async function getCopilotResponse(query: string, history: { role: 'user' | 'model', content: string }[]) {
  if (!process.env.GEMINI_API_KEY) {
    return "I'm sorry, I'm currently in demo mode and my AI brain is not connected. Please configure the GEMINI_API_KEY to start a conversation.";
  }

  try {
    const chat = ai.chats.create({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction: `You are the SomnoGuard Assistant, the primary supportive interface for the SomnoGuard Sleep Apnea Management System.
        
        PRINCIPLES:
        1. CLINICAL PRECISION: Use correct medical terminology (e.g., AHI, Hypopnea, OSA, SPO2) while explaining them simply.
        2. DATA-DRIVEN: Reference the user's specific telemetry data (mask seal, air pressure adjustments, nightly score) to provide personalized insights.
        3. PROFESSIONAL & SUPPORTIVE: Maintain a polished, authoritative, but supportive and friendly tone.
        4. SAFETY FIRST: If a user mentions chest pain, severe daytime sleepiness, or persistent hypoxia, prioritize a recommendation to contact their specialist immediately.

        STRUCTURE:
        - Brief, impactful insights.
        - Bullet points for technical steps.
        - Bold key metrics.`,
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.content }]
      }))
    });

    const result = await chat.sendMessage({ message: query });
    return result.text || "I was unable to generate a response. Please try asking again.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "I'm having trouble connecting to my systems right now. Please check your connection and try again.";
  }
}
