import React from 'react';
import { motion } from 'motion/react';
import { PlayerData } from '../types';

interface BrandTypographyProps {
  isBidMode: boolean;
  player: PlayerData;
}

export default function BrandTypography({ isBidMode, player }: BrandTypographyProps) {
  return (
    <motion.div 
      animate={{ x: isBidMode ? -20 : 0, opacity: isBidMode ? 0.2 : 1 }}
      transition={{ duration: 0.8 }}
      className="relative h-full flex flex-col justify-between pt-12 z-20 w-full lg:w-auto items-start lg:items-stretch"
    >
      <div className="h-4" /> {/* Spacer */}

      <div className="relative group">
        <div className="absolute -left-4 lg:-left-8 top-0 bottom-0 py-4 lg:py-8 flex flex-col justify-between z-[-1]">
          {[...Array(5)].map((_, i) => (
            <div 
              key={i} 
              className="w-3 h-3 lg:w-4 lg:h-4 border-2 border-[#FF6A13]" 
              style={{
                borderColor: player.colorHex,
                backgroundColor: i === 0 ? player.colorHex : 'transparent'
              }}
            />
          ))}
        </div>

        <h1 className="text-[3.5rem] sm:text-[5.5rem] lg:text-[7.5rem] font-display leading-[1.05] tracking-[0.02em] uppercase [writing-mode:vertical-rl] select-none py-4 text-neutral-900 font-extrabold">
          {player.name}
        </h1>

        <div className="absolute left-[110%] top-[20%] lg:top-[45%] w-32 lg:w-48 space-y-4">
          <div className="space-y-1">
            <p className="text-[8px] lg:text-[10px] font-bold uppercase tracking-widest opacity-40">Squad Stats</p>
            <div className="text-[8px] lg:text-[10px] font-medium leading-tight opacity-80">
              <p>Position: {player.position}</p>
              <p>No: #{player.number}</p>
            </div>
          </div>
          <p className="text-[8px] lg:text-[10px] font-medium leading-relaxed opacity-85">
            {player.styleReport}
          </p>
        </div>
      </div>

      <div className="flex space-x-6 text-[10px] font-bold tracking-widest opacity-60 mt-8 lg:mt-0">
        <span className="text-neutral-500 uppercase">{player.colorName}</span>
      </div>
    </motion.div>
  );
}
