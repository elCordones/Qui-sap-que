
/*
 * Título: Qui sap què
 * Autoría: David Cordones
 * Año: 2025
 * Licencia: AGPL v3
 */

import { GoogleGenAI, Type } from "@google/genai";
import { Category } from "../types";

const getClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const generateJeopardyGame = async (
  topic: string | string[],
  level: string,
  language: string
): Promise<Category[]> => {
  const ai = getClient();
  const isMulti = Array.isArray(topic);
  
  const prompt = isMulti 
    ? `Create a Jeopardy game with 5 categories for educational level "${level}". 
       The categories requested are: ${topic.join(", ")}. 
       Each category must have 5 questions with points: 100, 200, 300, 400, 500.
       Language: ${language}.`
    : `Create a Jeopardy game about "${topic}" for level "${level}". 
       Create 5 varied categories related to this main topic.
       Each category must have 5 questions with points: 100, 200, 300, 400, 500.
       Language: ${language}.`;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.ARRAY,
        items: {
          type: Type.OBJECT,
          properties: {
            categoryName: { type: Type.STRING },
            questions: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  text: { type: Type.STRING },
                  answer: { type: Type.STRING },
                  points: { type: Type.NUMBER }
                },
                required: ["id", "text", "answer", "points"]
              }
            }
          },
          required: ["categoryName", "questions"]
        }
      }
    }
  });

  return JSON.parse(response.text || "[]");
};

export const generateHint = async (question: string, answer: string, language: string): Promise<string> => {
  const ai = getClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Give a subtle hint for this question: "${question}". Do NOT reveal the answer: "${answer}". Language: ${language}.`
  });
  return response.text || "";
};

export const generateExplanation = async (question: string, answer: string, language: string): Promise<string> => {
  const ai = getClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `Explain clearly or give an interesting fact about this: Q: "${question}", A: "${answer}". Language: ${language}.`
  });
  return response.text || "";
};

// Added generateEducationalContent used by GeminiTutor component
export const generateEducationalContent = async (prompt: string, language: string): Promise<string> => {
  const ai = getClient();
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: `You are an expert educational tutor. Answer the following request clearly and educationally. Language: ${language}. Request: ${prompt}`,
  });
  return response.text || "";
};
