/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from "react";
import { AgriAdvice, Region, Season } from "./types";
import { CITY_COORDS, fetchWeather, WeatherData } from "./services/weatherService";
import { getAgriAdvice } from "./services/geminiService";
import WeatherWidget from "./components/WeatherWidget";
import AdviceDisplay from "./components/AdviceDisplay";
import NewsPopup from "./components/NewsPopup";
import { LayoutDashboard, MapPin, Calendar, RefreshCcw, Tractor, Bell, Map as MapIcon } from "lucide-react";
import { motion } from "motion/react";
import PakistanMap from "./components/PakistanMap";

export default function App() {
  const [region, setRegion] = useState<Region>(Region.PUNJAB);
  const [selectedCity, setSelectedCity] = useState<keyof typeof CITY_COORDS>("Lahore");
  const [season, setSeason] = useState<Season>(Season.RABI);
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [advice, setAdvice] = useState<AgriAdvice | null>(null);
  const [loadingWeather, setLoadingWeather] = useState(true);
  const [loadingAdvice, setLoadingAdvice] = useState(false);
  const [showNews, setShowNews] = useState(false);
  const [showMap, setShowMap] = useState(false);

  useEffect(() => {
    // Default load
    handleRefresh();
  }, []);

  const handleRefresh = async () => {
    setLoadingWeather(true);
    setLoadingAdvice(true);
    try {
      const coords = CITY_COORDS[selectedCity];
      const weatherData = await fetchWeather(coords.lat, coords.lon);
      setWeather(weatherData);
      setLoadingWeather(false);

      const agriAdvice = await getAgriAdvice(region, season, weatherData);
      setAdvice(agriAdvice);
      // Automatically show news when advice is updated
      if (agriAdvice.news_updates && agriAdvice.news_updates.length > 0) {
        setShowNews(true);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingWeather(false);
      setLoadingAdvice(false);
    }
  };

  const handleCityChange = async (city: keyof typeof CITY_COORDS) => {
    setSelectedCity(city);
    // Maps city to region (simplified mapping)
    if (city === "Karachi") setRegion(Region.SINDH);
    else if (city === "Peshawar") setRegion(Region.KPK);
    else if (city === "Quetta") setRegion(Region.BALOCHISTAN);
    else setRegion(Region.PUNJAB);
  };

  const handleRegionSelectFromMap = (newRegion: Region) => {
    setRegion(newRegion);
    // Pick a default city for weather fetching in that region
    if (newRegion === Region.PUNJAB) setSelectedCity("Lahore");
    if (newRegion === Region.SINDH) setSelectedCity("Karachi");
    if (newRegion === Region.KPK) setSelectedCity("Peshawar");
    if (newRegion === Region.BALOCHISTAN) setSelectedCity("Quetta");
  };

  useEffect(() => {
    handleRefresh();
  }, [selectedCity, season, region]);

  return (
    <div class="min-h-screen flex flex-col">
      {/* Header Section */}
      <header className="natural-header">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-3">
              <Tractor className="w-8 h-8 text-white opacity-80" />
              <h1 className="text-2xl font-bold tracking-tight">Agri-Smart Engine | زرعی سمارٹ انجن</h1>
            </div>
            <p className="text-sm opacity-90">Professional AI Agronomist & Market Analyst</p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <div className="text-right hidden sm:block">
              <div className="text-[10px] uppercase tracking-widest opacity-70">Season / موسم</div>
              <div className="font-semibold text-sm">{season} - 2026</div>
            </div>

            <div className="bg-natural-secondary px-4 py-2 rounded-lg border border-white/20 flex items-center gap-4">
              <div className="text-right">
                <div className="text-[10px] uppercase tracking-widest opacity-70">Region</div>
                <div className="font-semibold italic font-serif text-sm">
                  <select 
                    value={selectedCity}
                    onChange={(e) => handleCityChange(e.target.value as keyof typeof CITY_COORDS)}
                    className="bg-transparent focus:outline-none cursor-pointer appearance-none text-white"
                  >
                    {Object.keys(CITY_COORDS).map(city => (
                      <option key={city} value={city} className="text-slate-800">{city}</option>
                    ))}
                  </select>
                </div>
              </div>
              <button 
                onClick={() => setShowMap(true)}
                className="p-1 hover:bg-white/10 rounded transition-colors"
                title="Select via Map"
              >
                <MapIcon className="w-4 h-4 text-white opacity-60" />
              </button>
            </div>

            <div className="flex bg-white/10 p-1 rounded-lg border border-white/20">
              {Object.values(Season).map((s) => (
                <button
                  key={s}
                  onClick={() => setSeason(s)}
                  className={`px-4 py-1.5 rounded text-xs font-bold transition-all ${
                    season === s ? "bg-white text-natural-primary shadow-sm" : "hover:bg-white/5"
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            <button 
              onClick={() => setShowNews(true)}
              className="relative p-2.5 bg-white/10 rounded-lg hover:bg-white/20 transition-all border border-white/20"
              title="Agriculture News"
            >
              <Bell className="w-4 h-4" />
              {advice?.news_updates && advice.news_updates.length > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-natural-accent rounded-full animate-ping"></span>
              )}
            </button>

            <button 
              onClick={handleRefresh}
              className="p-2.5 bg-white/10 rounded-lg hover:bg-white/20 transition-all border border-white/20"
              title="Refresh Data"
            >
              <RefreshCcw className={`w-4 h-4 ${loadingAdvice ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6">
        <div className="grid grid-cols-12 gap-6 h-full">
          {/* Left Column: Context & Weather */}
          <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
            <WeatherWidget weather={weather!} loading={loadingWeather} />
            
            <div className="bg-natural-secondary text-white rounded-3xl p-6 shadow-lg relative overflow-hidden group cursor-pointer" onClick={() => setShowMap(true)}>
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
                <MapIcon className="w-24 h-24" />
              </div>
              <div className="relative z-10">
                <h2 className="text-xs font-bold uppercase tracking-wider mb-2 opacity-80">Visual Selection | نقشہ سے انتخاب</h2>
                <h3 className="text-xl font-serif mb-2 italic">Select from Pakistan Map</h3>
                <p className="text-sm opacity-90 leading-snug">
                  Click to open the comprehensive regional map for precise location targeting.
                </p>
                <div className="mt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-natural-accent">
                   Launch Map Interface →
                </div>
              </div>
            </div>

            <div className="bg-natural-primary text-white rounded-3xl p-6 shadow-lg relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 opacity-10 pointer-events-none">
                <Calendar className="w-24 h-24" />
              </div>
              <div className="relative z-10">
                <h2 className="text-sm font-bold uppercase tracking-wider mb-2 opacity-80">Seasonal Impact | موسمی اثرات</h2>
                <h3 className="text-xl font-serif mb-2">{season} Cycle Protocol</h3>
                <p className="text-sm opacity-90 leading-snug">
                  Unseasonal patterns are being monitored for <span className="font-bold text-white underline underline-offset-4 decoration-natural-accent">{selectedCity}</span>. 
                  Early warnings are active for region-specific volatility.
                </p>
                <div className="mt-6 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-white/60">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
                  {region} Sector Guard: ON
                </div>
              </div>
            </div>

            <div className="glass-card p-6 border-dashed border-2 border-natural-highlight bg-white">
              <h4 className="text-xs font-bold uppercase text-slate-500 tracking-widest mb-4">Mandi Links | منڈی لنکس</h4>
              <ul className="space-y-4 text-sm font-medium text-slate-700">
                <li className="flex items-center gap-3 group cursor-pointer">
                  <div className="w-8 h-8 rounded-full bg-natural-light flex items-center justify-center group-hover:bg-natural-primary group-hover:text-white transition-all text-natural-primary">01</div>
                  Latest Fertilizer Subsidies
                </li>
                <li className="flex items-center gap-3 group cursor-pointer">
                  <div className="w-8 h-8 rounded-full bg-natural-light flex items-center justify-center group-hover:bg-natural-primary group-hover:text-white transition-all text-natural-primary">02</div>
                  Water Tube-well Advise
                </li>
                <li className="flex items-center gap-3 group cursor-pointer">
                  <div className="w-8 h-8 rounded-full bg-natural-light flex items-center justify-center group-hover:bg-natural-primary group-hover:text-white transition-all text-natural-primary">03</div>
                  Market Rates Portal
                </li>
              </ul>
            </div>
          </div>

          {/* Right/Center Column: AI Advice */}
          <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-serif text-natural-primary">Expert Agro-Intelligence</h2>
                <p className="text-xs text-slate-500 italic mt-1">Real-time analysis for Pakistan's 2026 Season</p>
              </div>
              {loadingAdvice && (
                <div className="flex items-center gap-2 text-natural-primary text-sm font-medium px-4 py-2 bg-natural-light rounded-full">
                  <RefreshCcw className="w-4 h-4 animate-spin" />
                  Generating Advice...
                </div>
              )}
            </div>

            {advice ? (
              <AdviceDisplay advice={advice} loading={loadingAdvice} />
            ) : (
              <div className="flex flex-col items-center justify-center p-20 glass-card text-slate-300">
                <Tractor className="w-16 h-16 opacity-10 mb-4" />
                <p className="font-serif italic font-medium">Select parameters to receive expert engine data</p>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer Bar */}
      <footer className="bg-white border-t border-natural-border px-6 py-4 flex flex-col md:flex-row justify-between items-center text-[11px] text-slate-500 font-medium gap-4">
        <div className="flex gap-6">
          <span className="flex items-center gap-1.5">SYSTEM STATUS: <span className="text-green-600 font-bold">ONLINE</span></span>
          <span className="flex items-center gap-1.5">DATA: PARC & MET DEPARTMENT</span>
        </div>
        <div className="flex flex-col items-end gap-1">
          <span className="uppercase tracking-widest">Agri-Smart Engine v4.2 © 2026</span>
          <span className="font-urdu text-[14px]">پاکستان کی ترقی، کسان کی خوشحالی</span>
        </div>
      </footer>

      {/* Popups */}
      {advice?.news_updates && (
        <NewsPopup 
          news={advice.news_updates} 
          isOpen={showNews} 
          onClose={() => setShowNews(false)} 
        />
      )}

      <PakistanMap 
        isOpen={showMap}
        onClose={() => setShowMap(false)}
        selectedRegion={region}
        onSelectRegion={handleRegionSelectFromMap}
      />
    </div>
  );
}
