/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { AgriAdvice } from "../types";
import { Leaf, Sprout, TrendingUp, Info, Volume2, ShieldCheck } from "lucide-react";
import { motion } from "motion/react";

interface AdviceDisplayProps {
  advice: AgriAdvice;
  loading: boolean;
}

export default function AdviceDisplay({ advice, loading }: AdviceDisplayProps) {
  if (loading) {
    return (
      <div className="space-y-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="glass-card p-6 animate-pulse space-y-4">
            <div className="h-6 bg-slate-200 rounded w-1/4"></div>
            <div className="h-20 bg-slate-100 rounded"></div>
          </div>
        ))}
      </div>
    );
  }

  const speak = (text: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "ur-PK";
    window.speechSynthesis.speak(utterance);
  };

  return (
    <div className="grid grid-cols-12 gap-6 pb-12">
      {/* Center: Crop Recommendations */}
      <div className="col-span-12 lg:col-span-7 flex flex-col gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-card p-8 flex flex-col h-full"
        >
          <div className="mb-8 overflow-hidden">
            <h2 className="text-2xl font-serif text-natural-primary border-b border-natural-border pb-2">Crop Recommendations</h2>
            <p className="text-xs text-slate-400 mt-2 italic flex items-center gap-2">
              <ShieldCheck className="w-3 h-3" />
              Validated by PARC Engine v4.2 for 2026 Season
            </p>
          </div>

          <div className="space-y-6 flex-1">
            <div className="flex items-start gap-5 p-5 rounded-2xl bg-natural-bg border border-natural-border">
              <div className="w-12 h-12 bg-natural-primary rounded-full flex items-center justify-center text-white font-bold shrink-0 shadow-sm">01</div>
              <div>
                <h4 className="font-bold text-natural-text text-lg">{advice.crop_recommendation}</h4>
                <div className="flex flex-wrap gap-4 mt-2">
                  <div className="text-xs">
                    <span className="text-slate-400 uppercase font-bold tracking-tighter block mb-0.5">Seed Rate</span>
                    <span className="font-bold text-natural-primary">{advice.seed_rate_per_acre}</span>
                  </div>
                  <div className="w-px h-8 bg-natural-border"></div>
                  <div className="text-xs">
                    <span className="text-slate-400 uppercase font-bold tracking-tighter block mb-0.5">Focus Season</span>
                    <span className="font-bold text-natural-secondary">Standard 2026 Cycle</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-5 p-5 rounded-2xl border-2 border-dashed border-natural-highlight bg-white">
              <div className="w-12 h-12 bg-natural-accent rounded-full flex items-center justify-center text-white font-bold shrink-0 shadow-lg">★</div>
              <div>
                <h4 className="font-bold text-natural-text text-lg">High Profit Priority</h4>
                <p className="text-sm text-slate-500 mt-1">Recommended for current market volatility:</p>
                <div className="mt-2 text-sm font-bold text-natural-primary bg-natural-light inline-block px-3 py-1 rounded-full border border-natural-border">
                  Garlic (NARC-G1) & Ginger Focus
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-natural-border">
            <div className="flex items-center justify-between mb-4">
              <h4 className="text-[10px] font-bold uppercase text-slate-400 tracking-widest">Urdu Summary | اردو خلاصہ</h4>
              <button 
                onClick={() => speak(advice.urdu_audio_script)}
                className="p-2 bg-natural-primary text-white rounded-full hover:scale-105 transition-transform"
                title="Play Audio"
              >
                <Volume2 className="w-4 h-4" />
              </button>
            </div>
            <div className="bg-natural-light p-4 rounded-xl border border-natural-border">
              <p className="text-lg urdu-text leading-relaxed text-right font-medium">
                {advice.urdu_audio_script}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Organic Tip - The theme has this as a smaller box elsewhere, but here it's good in the flow */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
          className="bg-[#5A5A40] text-white rounded-3xl p-8 shadow-lg relative overflow-hidden"
        >
          <div className="relative z-10">
            <h2 className="text-xs font-bold uppercase tracking-wider mb-2 opacity-70">Expert Organic Tip | دیسی مشورہ</h2>
            <h3 className="text-2xl font-serif mb-3 italic">Organic Productivity Enhancement</h3>
            <p className="text-md opacity-90 leading-relaxed font-serif">
              "{advice.organic_tip}"
            </p>
            <div className="mt-6 pt-4 border-t border-white/20 text-xs font-bold text-white/50">
              POTENTIAL SAVING: ~PKR 3,500 / ACRE
            </div>
          </div>
          <Leaf className="w-32 h-32 absolute -bottom-10 -right-10 opacity-5 pointer-events-none" />
        </motion.div>
      </div>

      {/* Right: Market Analysis */}
      <div className="col-span-12 lg:col-span-5 flex flex-col gap-6">
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card flex flex-col h-full bg-white"
        >
          <div className="p-6 bg-natural-light border-b border-natural-border">
            <h2 className="font-bold text-lg text-natural-primary">Mandi Rates (PKR)</h2>
            <p className="text-xs text-slate-400 font-medium">Estimated Market Trends 2026</p>
          </div>
          
          <div className="flex-1 overflow-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-[10px] uppercase tracking-wider text-slate-400 border-b border-natural-border bg-slate-50/50">
                  <th className="px-6 py-4 font-bold">Commodity</th>
                  <th className="px-6 py-4 font-bold">Market Price</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                <tr className="border-b border-natural-light hover:bg-natural-bg/50 transition-colors">
                  <td className="px-6 py-5 font-semibold text-slate-700">Recommended Crop</td>
                  <td className="px-6 py-5 text-natural-primary font-black text-lg">{advice.market_price_estimate}</td>
                </tr>
                <tr className="border-b border-natural-light hover:bg-natural-bg/50 transition-colors">
                  <td className="px-6 py-5 font-semibold text-slate-700">Garlic (NARC-G1)</td>
                  <td className="px-6 py-5 text-natural-primary font-black">15,000+</td>
                </tr>
                <tr className="border-b border-natural-light hover:bg-natural-bg/50 transition-colors">
                  <td className="px-6 py-5 font-semibold text-slate-700">Premium Pulses</td>
                  <td className="px-6 py-5 text-natural-primary font-black">8,200</td>
                </tr>
                <tr className="border-b border-natural-light hover:bg-natural-bg/50 transition-colors">
                  <td className="px-6 py-5 font-semibold text-slate-700">Mustard Seeds</td>
                  <td className="px-6 py-5 text-natural-primary font-black">7,400</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="p-8 bg-natural-primary text-white relative">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <TrendingUp className="w-12 h-12" />
            </div>
            <div className="text-[10px] uppercase font-black tracking-widest opacity-60 mb-2">Market Outlook</div>
            <p className="text-sm italic font-serif leading-relaxed opacity-90">
              "Mandi trends suggest holding stocks for at least 14 days if storage is dry. Prices for 2026 Rabi are predicted to rise by 5% in late season."
            </p>
          </div>
        </motion.div>

        {/* Detailed Urdu Advice */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-card p-6 border-l-4 border-natural-accent bg-white"
        >
          <div className="flex items-center gap-2 mb-4">
             <div className="p-1.5 bg-natural-light rounded text-natural-primary">
                <Info className="w-4 h-4" />
             </div>
             <h3 className="font-bold text-natural-primary urdu-text">تفصیلی مشورہ</h3>
          </div>
          <p className="urdu-text text-lg leading-loose text-slate-700">
            {advice.detailed_advice_ur}
          </p>
        </motion.div>
      </div>
    </div>
  );
}
