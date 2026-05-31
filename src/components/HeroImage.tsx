import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { PlayerData } from '../types';

interface HeroImageProps {
  isBidMode: boolean;
  player: PlayerData;
}

export default function HeroImage({ isBidMode, player }: HeroImageProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 1024);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div className="absolute inset-0 flex items-end justify-center pointer-events-none z-10 overflow-visible">
      <motion.img 
        key={player.name}
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={{ 
          opacity: 1, 
          y: 0,
          scale: isBidMode ? 1.05 : 1,
          x: isMobile ? 0 : (isBidMode ? "-15%" : "-6%")
        }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        src={player.image} 
        alt={player.name} 
        className="h-[105%] w-auto object-contain object-bottom filter drop-shadow-2xl translate-y-[2px]"
        referrerPolicy="no-referrer"
      />
    </div>
  );
}
