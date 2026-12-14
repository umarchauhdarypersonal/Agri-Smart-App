/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Region } from "../types";
import { motion } from "motion/react";
import { X } from "lucide-react";

interface PakistanMapProps {
  selectedRegion: Region;
  onSelectRegion: (region: Region) => void;
  isOpen: boolean;
  onClose: () => void;
}

export default function PakistanMap({ selectedRegion, onSelectRegion, isOpen, onClose }: PakistanMapProps) {
  // Simplified SVG paths for Pakistan Provinces
  // These are illustrative paths that represent the general shape of the regions
  const regions = [
    {
      id: Region.BALOCHISTAN,
      name: "Balochistan",
      urduName: "بلوچستان",
      path: "M 20,180 L 100,200 L 120,280 L 40,320 L 10,280 Z", // Simplified shape
      color: "fill-orange-200 hover:fill-orange-400"
    },
    {
      id: Region.SINDH,
      name: "Sindh",
      urduName: "سندھ",
      path: "M 120,280 L 200,300 L 180,380 L 100,380 L 80,320 Z",
      color: "fill-blue-200 hover:fill-blue-400"
    },
    {
      id: Region.PUNJAB,
      name: "Punjab",
      urduName: "پنجاب",
      path: "M 100,100 L 220,120 L 250,220 L 200,300 L 100,200 Z",
      color: "fill-green-200 hover:fill-green-400"
    },
    {
      id: Region.KPK,
      name: "KPK",
      urduName: "خیبر پختونخوا",
      path: "M 80,40 L 140,20 L 180,80 L 100,100 L 70,80 Z",
      color: "fill-emerald-200 hover:fill-emerald-400"
    }
  ];

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
      />

      {/* Modal */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-natural-bg rounded-3xl p-8 shadow-2xl relative z-10 w-full max-w-4xl border border-natural-border flex flex-col md:flex-row gap-8"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 hover:bg-slate-100 rounded-full transition-colors"
        >
          <X className="w-6 h-6" />
        </button>

        {/* Left Side: Map UI */}
        <div className="flex-1 flex flex-col items-center">
          <h2 className="text-2xl font-serif text-natural-primary mb-2">Select Your Region</h2>
          <p className="text-sm text-slate-500 mb-8 font-urdu">نقشے سے اپنے زون کا انتخاب کریں</p>

          <div className="relative w-full aspect-square max-w-[400px] flex items-center justify-center bg-white/50 rounded-2xl p-4 border border-natural-border shadow-inner">
             <svg 
               viewBox="0 0 300 400" 
               className="w-full h-full drop-shadow-md cursor-pointer"
             >
                {/* Simplified Map Drawing */}
                {regions.map((reg) => (
                  <motion.path
                    key={reg.id}
                    d={reg.path}
                    className={`transition-colors duration-200 cursor-pointer stroke-white stroke-2 ${
                      selectedRegion === reg.id ? reg.color.replace('200', '500') : reg.color
                    }`}
                    onClick={() => {
                      onSelectRegion(reg.id);
                      // Don't close immediately so user can see selection, or do close if preferred
                    }}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  />
                ))}
                
                {/* Labels on Map */}
                <text x="140" y="180" className="text-[10px] font-bold pointer-events-none fill-green-800">Punjab</text>
                <text x="50" y="240" className="text-[10px] font-bold pointer-events-none fill-orange-800">Balochistan</text>
                <text x="130" y="340" className="text-[10px] font-bold pointer-events-none fill-blue-800">Sindh</text>
                <text x="110" y="60" className="text-[10px] font-bold pointer-events-none fill-emerald-800">KPK</text>
             </svg>
          </div>
        </div>

        {/* Right Side: Selection Details */}
        <div className="md:w-64 space-y-6 flex flex-col justify-center border-l border-natural-border md:pl-8">
           <div className="space-y-4">
             <span className="text-[10px] font-black uppercase text-slate-400 tracking-widest">Active Selection</span>
             <div className="p-4 bg-natural-light rounded-2xl border border-natural-highlight">
                <h3 className="text-xl font-bold text-natural-primary">{selectedRegion}</h3>
                <p className="text-2xl font-serif urdu-text text-natural-secondary mt-1">
                  {regions.find(r => r.id === selectedRegion)?.urduName}
                </p>
             </div>
           </div>

           <div className="space-y-2">
              <p className="text-xs text-slate-500 leading-relaxed italic">
                Selecting a region adjusts the AI agronomist's focus to your local climate, soil profile, and regional market trends.
              </p>
           </div>

           <button 
             onClick={onClose}
             className="w-full bg-natural-primary text-white py-4 rounded-xl font-bold font-serif hover:bg-natural-secondary transition-colors shadow-lg"
           >
             Apply Selection
           </button>
        </div>
      </motion.div>
    </div>
  );
}
