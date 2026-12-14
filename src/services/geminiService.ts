/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { GoogleGenAI, Type } from "@google/genai";
import { AgriAdvice, Region, Season } from "../types";
import { WeatherData } from "./weatherService";

const ai = new GoogleGenAI({ apiKey: "AIzaSyAp9Fe8ZlQtKHefO8lF76GfmvC0q2DwxHo" });

export async function getAgriAdvice(
  region: Region,
  season: Season,
  weather: WeatherData
): Promise<AgriAdvice> {
  const prompt = `
    Role: Professional AI agronomist and market analyst specialized in Pakistan's agriculture sector.
    Region: ${region}
    Season: ${season}
    Current Weather: ${weather.temperature}°C, ${weather.condition}, Humidity: ${weather.humidity}%, Wind: ${weather.windSpeed}km/h.
    
    Objective: Provide high-precision agricultural and economic advice for a farmer in this region during this season.
    Tone: Helpful, brotherly (Senior Farmer), technically precise.
    
    Instructions:
    1. Analyze weather impact on crops (e.g., impact on wheat if it's raining in March).
    2. Recommend specific crops for the current season (${season}).
    3. Use standard PARC seed rates (kg/acre).
    4. Estimate Mandi rates in PKR for 2026.
    5. Include zero-cost organic tips.
    6. Provide summaries in both English and clear Urdu script.
    7. Generate 3 relevant "Agriculture News Updates" for Pakistan (e.g., new government subsidies, export news, or pest alerts).
    
    The response must follow the specified JSON schema.
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            status: { type: Type.STRING },
            weather_impact: { type: Type.STRING },
            crop_recommendation: { type: Type.STRING },
            seed_rate_per_acre: { type: Type.STRING },
            market_price_estimate: { type: Type.STRING },
            organic_tip: { type: Type.STRING },
            urdu_audio_script: { type: Type.STRING },
            detailed_advice_en: { type: Type.STRING },
            detailed_advice_ur: { type: Type.STRING },
            news_updates: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  title: { type: Type.STRING },
                  titleUr: { type: Type.STRING },
                  summary: { type: Type.STRING },
                  summaryUr: { type: Type.STRING },
                  category: { type: Type.STRING, enum: ['Market', 'Weather', 'Subsidy', 'Innovation'] },
                  date: { type: Type.STRING },
                },
                required: ["id", "title", "titleUr", "summary", "summaryUr", "category", "date"],
              }
            }
          },
          required: [
            "status", "weather_impact", "crop_recommendation", 
            "seed_rate_per_acre", "market_price_estimate", 
            "organic_tip", "urdu_audio_script", "detailed_advice_en", "detailed_advice_ur",
            "news_updates"
          ],
        },
      },
    });

    if (!response.text) {
      throw new Error("No response from Gemini");
    }

    return JSON.parse(response.text) as AgriAdvice;
  } catch (error) {
    console.error("Gemini Advice Error:", error);
    return {
      status: "error",
      weather_impact: "Unable to analyze weather impact at the moment.",
      crop_recommendation: "Please try again later.",
      seed_rate_per_acre: "N/A",
      market_price_estimate: "N/A",
      organic_tip: "N/A",
      urdu_audio_script: "Maafi chahtay hain, abhi maloomat faraham nahi ki ja sakteen.",
      detailed_advice_en: "Error occurred while fetching advice.",
      detailed_advice_ur: "Ghalti paish agai hai.",
    };
  }
}
