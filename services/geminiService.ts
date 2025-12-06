import { GoogleGenAI, Type } from "@google/genai";
import { DreamAnalysisResult, SymbolData, EmotionData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

// Part 1: Narrative & Visuals
export const analyzeNarrative = async (dreamText: string): Promise<Partial<DreamAnalysisResult>> => {
  const systemInstruction = `
    You are Lira, a mystical dream interpreter.
    Task: Extract the core narrative and a visual prompt.
    Visual Style: Ethereal, moody, surreal masterpiece. 
    Constraint: Be extremely concise.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: dreamText,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING, description: "Max 25 words." },
          visualDescription: { type: Type.STRING, description: "Max 30 words. Artistic style description." }
        }
      }
    }
  });

  if (!response.text) throw new Error("No narrative data");
  return JSON.parse(response.text);
};

// Part 2: Symbols & Emotions
export const analyzeSymbolism = async (dreamText: string): Promise<Partial<DreamAnalysisResult>> => {
  const systemInstruction = `
    You are Lira. Analyze dream symbols and emotions.
    Constraints: 
    - Max 3 symbols. Meanings must be <10 words.
    - Max 5 emotions for radar chart.
    - Emotional journey: Max 15 words.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: dreamText,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          symbols: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                meaning: { type: Type.STRING }
              }
            }
          },
          emotionalJourney: { type: Type.STRING },
          emotions: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                name: { type: Type.STRING },
                intensity: { type: Type.INTEGER },
                description: { type: Type.STRING }
              }
            }
          }
        }
      }
    }
  });

  if (!response.text) throw new Error("No symbol data");
  return JSON.parse(response.text);
};

// Part 3: Reflection (Patterns & Questions)
export const analyzeReflection = async (dreamText: string): Promise<Partial<DreamAnalysisResult>> => {
  const systemInstruction = `
    You are Lira. Identify deep patterns and reflection questions.
    Constraints:
    - Patterns: Max 3 items, 1-3 words each.
    - Questions: Max 3 questions, <12 words each.
  `;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: dreamText,
    config: {
      systemInstruction,
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          patterns: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          },
          questions: {
            type: Type.ARRAY,
            items: { type: Type.STRING }
          }
        }
      }
    }
  });

  if (!response.text) throw new Error("No reflection data");
  return JSON.parse(response.text);
};

export const generateDreamImage = async (visualPrompt: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: {
        parts: [
          {
            text: visualPrompt + ", cinematic lighting, 8k resolution, mysterious atmosphere --v 6.0",
          },
        ],
      },
    });

    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) {
        return `data:image/png;base64,${part.inlineData.data}`;
      }
    }
    return ""; 
  } catch (error) {
    console.error("Image generation error:", error);
    return ""; 
  }
};