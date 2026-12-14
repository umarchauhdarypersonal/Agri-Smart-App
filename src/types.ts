/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum Season {
  RABI = 'Rabi',
  KHARIF = 'Kharif',
}

export enum Region {
  PUNJAB = 'Punjab',
  SINDH = 'Sindh',
  KPK = 'KPK',
  BALOCHISTAN = 'Balochistan',
}

export interface CropInfo {
  name: string;
  urduName: string;
  season: Season;
  highValue?: boolean;
}

export const CROPS: CropInfo[] = [
  // Rabi
  { name: 'Wheat', urduName: 'Gandum', season: Season.RABI },
  { name: 'Gram', urduName: 'Chana', season: Season.RABI },
  { name: 'Mustard', urduName: 'Sarson', season: Season.RABI },
  { name: 'Barley', urduName: 'Jao', season: Season.RABI },
  // Kharif
  { name: 'Rice', urduName: 'Chawal', season: Season.KHARIF },
  { name: 'Cotton', urduName: 'Kapaas', season: Season.KHARIF },
  { name: 'Sugarcane', urduName: 'Kamad', season: Season.KHARIF },
  { name: 'Maize', urduName: 'Makai', season: Season.KHARIF },
  // High Value
  { name: 'Strawberry', urduName: 'Strawberry', season: Season.RABI, highValue: true },
  { name: 'Garlic (NARC-G1)', urduName: 'Lehsan', season: Season.RABI, highValue: true },
  { name: 'Ginger', urduName: 'Adrak', season: Season.KHARIF, highValue: true },
  { name: 'Citrus (Kinnow)', urduName: 'Kinnow', season: Season.RABI, highValue: true },
];

export interface NewsItem {
  id: string;
  title: string;
  titleUr: string;
  summary: string;
  summaryUr: string;
  category: 'Market' | 'Weather' | 'Subsidy' | 'Innovation';
  date: string;
}

export interface AgriAdvice {
  status: "success" | "error";
  weather_impact: string;
  crop_recommendation: string;
  seed_rate_per_acre: string;
  market_price_estimate: string;
  organic_tip: string;
  urdu_audio_script: string;
  detailed_advice_en: string;
  detailed_advice_ur: string;
  news_updates?: NewsItem[];
}
