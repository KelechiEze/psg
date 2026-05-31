import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Award, ShieldCheck } from 'lucide-react';
import { PlayerData } from '../types';

interface ActionOverlayProps {
  isBidMode: boolean;
  setIsBidMode: (mode: boolean) => void;
  player: PlayerData;
}

export default function ActionOverlay({ isBidMode, setIsBidMode, player }: ActionOverlayProps) {
  return (
    <div className="relative z-20 h-full flex flex-col justify-center items-end text-right w-full lg:w-96 px-6 lg:px-0">
      <AnimatePresence mode="wait">
        {!isBidMode ? (
          <motion.div 
            key="details"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
            className="w-full flex flex-col items-end"
          >
            <div className="space-y-4 lg:space-y-8 mb-8 lg:mb-12">
              <div className="space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-widest opacity-40">Position:</p>
                <p className="text-sm font-medium text-neutral-900">{player.position}</p>
              </div>
              
              <div className="space-y-1">
                <p className="text-[11px] font-bold uppercase tracking-widest opacity-40">Squad ID:</p>
                <p className="text-sm font-mono font-medium text-neutral-900">{player.id}</p>
              </div>

              <div className="pt-2 lg:pt-4">
                <p className="text-[11.5px] font-bold uppercase tracking-widest opacity-40">Market Value</p>
                <p className="text-3xl lg:text-4xl font-display tracking-tight text-[#141414] font-bold">{player.marketValue}</p>
              </div>
            </div>

            <div className="flex w-full shadow-2xl">
              <div className="flex-1 bg-neutral-900 text-white text-[10px] sm:text-xs font-bold uppercase tracking-widest py-5 px-4 text-center align-middle hover:brightness-110 transition-all select-none flex items-center justify-center gap-1.5">
                <Award className="w-4 h-4 text-amber-500 shrink-0" />
                Champions
              </div>
              <button 
                onClick={() => setIsBidMode(true)}
                className="flex-1 bg-white/20 backdrop-blur-md text-[#141414] text-xs font-bold uppercase tracking-widest py-5 px-8 border-l border-[#141414]/10 hover:bg-white/40 transition-all cursor-pointer"
              >
                See Player
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="player-stats-interface"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="w-full bg-white p-10 shadow-3xl text-left border border-neutral-100 rounded-lg"
          >
            <div className="flex justify-between items-center mb-8">
              <h2 className="text-2xl font-display uppercase tracking-tight text-neutral-905 font-bold">Player Details</h2>
              <button 
                onClick={() => setIsBidMode(false)}
                className="p-2 hover:bg-gray-100 transition-colors cursor-pointer text-neutral-900"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="space-y-6 text-neutral-900">
              <div>
                <label className="text-[10px] font-bold uppercase tracking-widest opacity-40 block mb-1">Market Value</label>
                <div className="text-3xl font-display border-b border-neutral-200 pb-2 text-neutral-900 font-bold">
                  {player.marketValue}
                </div>
              </div>

              {/* Dynamic Stats Grid */}
              <div className="space-y-4 pt-1">
                <p className="text-[10px] font-bold uppercase tracking-widest opacity-50">Match Stats (UCL Final)</p>
                <div className="grid grid-cols-2 gap-4">
                  {player.stats.map((stat, sIdx) => (
                    <div key={sIdx} className="p-3 bg-neutral-50 rounded-lg border border-neutral-100">
                      <p className="text-[9px] font-bold uppercase tracking-wide text-neutral-400">{stat.label}</p>
                      <p className="text-[15px] font-display font-semibold text-neutral-800 pt-0.5">{stat.value}</p>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="flex space-x-4 pt-2">
                <div className="w-full bg-emerald-50 text-emerald-800 py-3 px-4 rounded-md flex items-center justify-center gap-2 border border-emerald-100 font-sans font-medium text-xs select-none">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  PSG UCL Elite Squad Certified
                </div>
              </div>
              
              <p className="text-[9px] opacity-40 leading-relaxed">
                By reviewing the player dashboard, you acknowledge verified Opta stats for PSG's historical UEFA Champions League victory.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
