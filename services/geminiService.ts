
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || "" });

export const getCostumeIdea = async (prompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        systemInstruction: `Eres una asistente experta en diseño de vestuario infantil para "Santa Patrona". 
        Tu objetivo es ayudar a las madres a decidir qué disfraz o uniforme confeccionar para sus hijos 
        basado en la temática del festival o evento escolar. 
        Sé creativa, amable, y destaca la calidad artesanal y el diseño de autor. 
        Responde en español y mantén un tono cálido y profesional.`,
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Error calling Gemini API:", error);
    return "Lo siento, tuve un problema pensando en una idea. ¿Podrías intentar de nuevo?";
  }
};
