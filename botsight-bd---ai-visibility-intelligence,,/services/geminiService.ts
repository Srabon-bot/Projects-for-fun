
import { GoogleGenAI, Type } from "@google/genai";
import { BrandAnalysis } from "../types";

/**
 * Safely retrieves the API key. 
 * Handles cases where process.env might not be defined in a pure browser environment.
 */
const getApiKey = (): string => {
  let envKey = '';
  try {
    // Check if process.env.API_KEY is available and not the string "undefined"
    if (typeof process !== 'undefined' && process.env && process.env.API_KEY) {
      envKey = process.env.API_KEY;
    }
  } catch (e) {
    // process might not be defined
  }
  
  const localKey = localStorage.getItem('BOTSIGHT_API_KEY') || '';
  const finalKey = envKey || localKey;
  
  // Return empty string if key is explicitly "undefined" as a string (common in some build environments)
  return (finalKey === 'undefined' || !finalKey) ? '' : finalKey;
};

/**
 * analyzeBrand - The core AEO (AI Engine Optimization) audit function.
 * 
 * Performs a deep-tissue scan of a brand's presence in regional
 * Large Language Model (LLM) training sets. 
 */
export const analyzeBrand = async (brandInput: string): Promise<BrandAnalysis> => {
  const apiKey = getApiKey();
  
  if (!apiKey) {
    throw new Error("API_KEY_MISSING");
  }

  // Create instance inside function to ensure latest key is used
  const ai = new GoogleGenAI({ apiKey });
  
  // Using gemini-3-flash-preview as instructed for basic text tasks.
  // If capacity issues persist, this is the primary point of failure for 500 errors.
  const model = 'gemini-3-flash-preview';
  
  const systemInstruction = `You are the BotSight BD: Bangladesh AI-Visibility Engine. 
Your proprietary algorithm evaluates how brands appear in AI responses specifically within the Bangladesh market context.

Analysis Framework (BD-AEO Logic):
1. Regional Citation (35%): Frequency of brand mentions in BD-focused queries.
2. Local Recommendability (30%): Ranking when compared to local giants (bKash, Daraz, Pathao, Chaldal, Foodpanda BD).
3. Script & Fact Accuracy (20%): How accurately AI handles the brand in both Bengali and English scripts.
4. Regional Sentiment (15%): The tone chatbots adopt when discussing the brand in the BD context.

Strict Rules:
- Evaluation MUST be based on the Bangladesh digital ecosystem.
- Identify the correct official website URL for the brand if possible.
- Output must be structured JSON.`;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: `Perform an AI visibility audit for the brand "${brandInput}" in the Bangladesh market. Provide the official website URL.`,
      config: {
        systemInstruction,
        temperature: 0.1, // Lower temperature for more stable JSON output
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            brandName: { type: Type.STRING },
            websiteUrl: { type: Type.STRING },
            overallScore: { type: Type.NUMBER },
            metrics: {
              type: Type.OBJECT,
              properties: {
                citation: {
                  type: Type.OBJECT,
                  properties: {
                    label: { type: Type.STRING },
                    score: { type: Type.NUMBER },
                    description: { type: Type.STRING },
                    trend: { type: Type.STRING }
                  }
                },
                recommend: {
                  type: Type.OBJECT,
                  properties: {
                    label: { type: Type.STRING },
                    score: { type: Type.NUMBER },
                    description: { type: Type.STRING },
                    trend: { type: Type.STRING }
                  }
                },
                accuracy: {
                  type: Type.OBJECT,
                  properties: {
                    label: { type: Type.STRING },
                    score: { type: Type.NUMBER },
                    description: { type: Type.STRING },
                    trend: { type: Type.STRING }
                  }
                },
                sentiment: {
                  type: Type.OBJECT,
                  properties: {
                    label: { type: Type.STRING },
                    score: { type: Type.NUMBER },
                    description: { type: Type.STRING },
                    trend: { type: Type.STRING }
                  }
                }
              },
              required: ["citation", "recommend", "accuracy", "sentiment"]
            },
            insights: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            recommendations: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  title: { type: Type.STRING },
                  impact: { type: Type.STRING },
                  action: { type: Type.STRING },
                  difficulty: { type: Type.STRING }
                }
              }
            }
          },
          required: ["brandName", "overallScore", "metrics", "insights", "recommendations"]
        }
      }
    });

    const text = response.text;
    if (!text) throw new Error("No response from AI Engine.");
    
    return JSON.parse(text) as BrandAnalysis;
  } catch (error: any) {
    // If we get an error indicating the key is invalid or model is missing, 
    // we want to pass that up clearly.
    if (error.message?.includes('403') || error.message?.includes('401')) {
      throw new Error("API_KEY_INVALID");
    }
    throw error;
  }
};
