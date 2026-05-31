import React from 'react';
import { Gamepad2, Play, Trophy, Sparkles, Tv, Monitor, Disc } from 'lucide-react';

const GAMING_ITEMS = [
  { text: "PS5 GAMEPLAY", icon: Gamepad2, color: "text-[#00439C]" },
  { text: "PS4 CHALLENGE PRO", icon: Disc, color: "text-[#0072CE]" },
  { text: "EA SPORTS FC 26", icon: Trophy, color: "text-amber-500" },
  { text: "ESPORTS GRAND FINALS", icon: Sparkles, color: "text-[#FF6B4A]" },
  { text: "XBOX SERIES MATCHES", icon: Gamepad2, color: "text-[#107C10]" },
  { text: "TWITCH LIVE BROADCAST", icon: Tv, color: "text-[#9146FF]" },
  { text: "PC ULTIMATE BUILD", icon: Monitor, color: "text-[#00A4EF]" },
  { text: "CO-OP TOURNAMENT MODE", icon: Play, color: "text-[#FF6B4A]" }
];

export default function GamingMarquee() {
  return (
    <div className="w-full bg-[#111116] border-y border-neutral-800/80 py-4 overflow-hidden relative select-none">
      {/* Visual background atmospheric elements */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neutral-700/55 to-transparent" />
      
      {/* Sliding marquee track */}
      <div className="w-full relative overflow-hidden flex items-center">
        {/* Soft edge blur overlays to make scroll beautiful */}
        <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#111116] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#111116] to-transparent z-10 pointer-events-none" />

        <div className="animate-marquee flex flex-row items-center gap-16 min-w-full w-max">
          {/* Double or triple mapping for seamless loop without white-space gaps */}
          {[...GAMING_ITEMS, ...GAMING_ITEMS, ...GAMING_ITEMS, ...GAMING_ITEMS].map((item, idx) => {
            const Icon = item.icon;
            return (
              <div 
                key={idx} 
                className="flex items-center gap-3 shrink-0 group transition-all duration-300"
              >
                <div className={`p-1.5 rounded-lg bg-white/5 group-hover:bg-white/10 transition-colors ${item.color}`}>
                  <Icon className="w-4.5 h-4.5" />
                </div>
                <span className="font-display font-bold text-xs sm:text-[13px] tracking-[0.15em] text-neutral-300 uppercase whitespace-nowrap group-hover:text-white transition-colors">
                  {item.text}
                </span>
                <span className="text-neutral-600 font-mono text-xs select-none ml-2">// MATCHDAY 01 //</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
