import { GoogleGenAI, Type } from "@google/genai";
import { IdentificationResult, EncyclopediaEntry } from "../types";
import { IDENTIFICATION_SYSTEM_INSTRUCTION, CHAT_SYSTEM_INSTRUCTION, ENCYCLOPEDIA_SYSTEM_INSTRUCTION } from "../constants";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const identifyCreature = async (base64Image: string, mimeType: string): Promise<IdentificationResult> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Image,
              mimeType: mimeType
            }
          },
          {
            text: "Identify this creature. Return valid JSON only."
          }
        ]
      },
      config: {
        systemInstruction: IDENTIFICATION_SYSTEM_INSTRUCTION,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            commonName: { type: Type.STRING },
            scientificName: { type: Type.STRING },
            family: { type: Type.STRING },
            dangerLevel: { type: Type.STRING, enum: ['Safe', 'Caution', 'Dangerous', 'Deadly'] },
            venomous: { type: Type.BOOLEAN },
            description: { type: Type.STRING },
            handlingAdvice: { type: Type.STRING },
            habitat: { type: Type.STRING }
          },
          required: ['commonName', 'scientificName', 'dangerLevel', 'venomous', 'description', 'handlingAdvice', 'habitat']
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as IdentificationResult;
    }
    throw new Error("No response text from Gemini");
  } catch (error) {
    console.error("Identification failed:", error);
    throw error;
  }
};

export const createChatSession = () => {
  return ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: CHAT_SYSTEM_INSTRUCTION,
    }
  });
};

export const getEncyclopediaEntry = async (query: string): Promise<EncyclopediaEntry> => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: {
        parts: [{ text: `Generate a detailed encyclopedia entry for: ${query}` }]
      },
      config: {
        systemInstruction: ENCYCLOPEDIA_SYSTEM_INSTRUCTION,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            commonName: { type: Type.STRING },
            scientificName: { type: Type.STRING },
            category: { type: Type.STRING, enum: ['Reptile', 'Amphibian', 'Arachnid', 'Invertebrate', 'Other'] },
            conservationStatus: { type: Type.STRING },
            description: { type: Type.STRING },
            habitat: { type: Type.STRING },
            diet: { type: Type.STRING },
            behavior: { type: Type.STRING },
            funFact: { type: Type.STRING },
            taxonomy: {
              type: Type.OBJECT,
              properties: {
                class: { type: Type.STRING },
                order: { type: Type.STRING },
                family: { type: Type.STRING },
                genus: { type: Type.STRING },
              }
            }
          }
        }
      }
    });

    if (response.text) {
      return JSON.parse(response.text) as EncyclopediaEntry;
    }
    throw new Error("No response text from Gemini");
  } catch (error) {
    console.error("Encyclopedia fetch failed:", error);
    throw error;
  }
};