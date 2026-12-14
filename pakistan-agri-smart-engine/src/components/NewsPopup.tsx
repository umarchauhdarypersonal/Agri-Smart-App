/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { NewsItem } from "../types";
import { X, Bell, ExternalLink, Calendar as CalendarIcon, Newspaper } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface NewsPopupProps {
  news: NewsItem[];
  isOpen: boolean;
  onClose: () => void;
}

export default function NewsPopup({ news, isOpen, onClose }: NewsPopupProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          />

          {/* Modal content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="bg-natural-bg w-full max-w-2xl max-h-[80vh] rounded-3xl shadow-2xl overflow-hidden relative z-10 flex flex-col border border-natural-border"
          >
            {/* Header */}
            <div className="bg-natural-primary p-6 text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="w-6 h-6 text-natural-accent animate-bounce" />
                <div>
                  <h2 className="text-xl font-bold">Agriculture News Updates</h2>
                  <p className="text-xs opacity-70">زرعی خبریں اور اہم اعلانات</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
                title="Close"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Content list */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {news.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white p-5 rounded-2xl border border-natural-border shadow-sm hover:border-natural-highlight transition-colors group"
                >
                  <div className="flex items-center justify-between mb-3">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                      item.category === 'Market' ? 'bg-blue-100 text-blue-700' :
                      item.category === 'Weather' ? 'bg-orange-100 text-orange-700' :
                      item.category === 'Subsidy' ? 'bg-green-100 text-green-700' :
                      'bg-purple-100 text-purple-700'
                    }`}>
                      {item.category}
                    </span>
                    <div className="flex items-center gap-2 text-slate-400 text-xs font-medium">
                      <CalendarIcon className="w-3 h-3" />
                      {item.date}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                       <h3 className="font-bold text-natural-primary group-hover:text-natural-accent transition-colors">{item.title}</h3>
                       <p className="text-sm text-slate-600 leading-relaxed">{item.summary}</p>
                    </div>
                    <div className="space-y-2 text-right">
                       <h3 className="font-bold text-natural-primary text-lg urdu-text">{item.titleUr}</h3>
                       <p className="text-md urdu-text leading-relaxed text-slate-600">{item.summaryUr}</p>
                    </div>
                  </div>

                  <div className="mt-4 pt-4 border-t border-natural-border flex justify-between items-center text-xs font-bold">
                    <span className="text-natural-secondary">Source: PARC Official Newsroom</span>
                    <button className="flex items-center gap-1.5 text-natural-primary hover:underline">
                      <ExternalLink className="w-3 h-3" />
                      Read Full Detail
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Footer */}
            <div className="p-4 bg-slate-50 border-t border-natural-border text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest">
              Live updates for Pakistan Agriculture Sector 2026
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
