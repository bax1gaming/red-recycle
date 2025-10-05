import { GoogleGenAI, Type } from "@google/genai";
import type { AnalysisResult } from '../types';

// Fix: Per coding guidelines, the API key must be read from process.env.API_KEY.
// This also resolves the TypeScript error "Property 'env' does not exist on type 'ImportMeta'".
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getRecyclingSuggestion = async (material: string, weight: number): Promise<AnalysisResult> => {
  const prompt = `Analyze the following space debris and suggest the best way to recycle it in a space environment. Debris: ${material}, Mass: ${weight} kg. The analysis should include: the best use for the recycled material, an explanation of the recycling process, the positive environmental impact (e.g., reducing orbital debris), a list of potential products that can be manufactured, and a simplified explanation of how to produce those products in a space station.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            bestUse: {
              type: Type.STRING,
              description: 'The best use for the recycled material.'
            },
            recyclingProcess: {
              type: Type.STRING,
              description: 'A simplified explanation of the proposed recycling process in space.'
            },
            environmentalImpact: {
              type: Type.STRING,
              description: 'The positive environmental impact of this process in orbit.'
            },
            potentialProducts: {
              type: Type.ARRAY,
              items: {
                type: Type.STRING,
                description: 'A product that can be manufactured from the recycled material.'
              },
              description: 'A list of potential products.'
            },
            productionMethod: {
              type: Type.STRING,
              description: 'A simplified explanation of how to produce the potential products in a space environment.'
            },
          },
          required: ['bestUse', 'recyclingProcess', 'environmentalImpact', 'potentialProducts', 'productionMethod'],
        },
      },
    });

    const jsonText = response.text.trim();
    const result = JSON.parse(jsonText);
    return result as AnalysisResult;

  } catch (error) {
    console.error("Error calling Gemini API:", error);
    throw new Error("Failed to get recycling suggestion from Gemini API.");
  }
};
