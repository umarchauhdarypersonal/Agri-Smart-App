/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Cloud, Droplets, Thermometer, Wind } from "lucide-react";
import { WeatherData } from "../services/weatherService";

interface WeatherWidgetProps {
  weather: WeatherData;
  loading: boolean;
}

export default function WeatherWidget({ weather, loading }: WeatherWidgetProps) {
  if (loading) {
    return (
      <div className="glass-card p-6 animate-pulse space-y-4">
        <div className="h-4 bg-slate-200 rounded w-1/3"></div>
        <div className="grid grid-cols-2 gap-4">
          <div className="h-12 bg-slate-100 rounded"></div>
          <div className="h-12 bg-slate-100 rounded"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-3 h-3 bg-natural-accent rounded-full animate-pulse"></div>
        <h2 className="font-bold text-lg text-natural-primary">Weather Analysis | موسم کی صورتحال</h2>
      </div>

      <div className="space-y-6">
        <div>
          <p className="text-natural-text text-sm leading-relaxed mb-1">
            Current condition: <span className="font-bold">{weather.condition}</span>
          </p>
          <div className="bg-natural-light p-4 rounded-2xl border border-natural-border flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Thermometer className="w-5 h-5 text-natural-primary opacity-60" />
              <span className="text-2xl font-bold font-serif">{weather.temperature}°C</span>
            </div>
            <div className="flex items-center gap-4 text-xs font-bold text-slate-500">
              <div className="flex flex-col items-center">
                <span>{weather.humidity}%</span>
                <span className="opacity-50 uppercase text-[8px]">Humid</span>
              </div>
              <div className="w-px h-6 bg-natural-border"></div>
              <div className="flex flex-col items-center">
                <span>{weather.windSpeed}k/h</span>
                <span className="opacity-50 uppercase text-[8px]">Wind</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-[#FFF4F2] border-l-4 border-red-400 p-4 rounded-r-xl">
          <p className="text-xs font-bold text-red-800 uppercase mb-1">Smart Alerts:</p>
          <p className="text-sm text-red-900 italic font-serif leading-snug">
            {weather.condition.includes("Rain") 
              ? "Unseasonal rain detected. Delay final irrigation to prevent crop lodging."
              : "Stable conditions. Ideal for standard tube-well operations today."}
          </p>
        </div>

        <div className="p-4 bg-natural-light rounded-2xl border border-dashed border-natural-border">
          <h3 className="text-xs font-bold uppercase text-slate-500 mb-2">Tube-well Timing Advice</h3>
          <div className="flex justify-between items-center">
            <p className="text-sm font-bold text-natural-primary">4:00 AM - 7:00 AM</p>
            <p className="text-[10px] bg-white px-2 py-1 rounded shadow-sm text-natural-secondary border border-natural-border">SAVE 15% DIESEL</p>
          </div>
        </div>
      </div>
    </div>
  );
}
