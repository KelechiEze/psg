import React from 'react';
import { motion } from 'motion/react';
import { ModalType } from '../types';

interface HeroLeftProps {
  onOpenModal: (type: ModalType) => void;
}

export default function HeroLeft({ onOpenModal }: HeroLeftProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="flex flex-col space-y-6 md:space-y-8"
    >
      {/* Primary Headline */}
      <h1 className="font-display font-medium text-4xl sm:text-5xl md:text-6xl text-neutral-900 leading-[1.1] tracking-[-0.03em] max-w-md md:max-w-xl">
        Redefining <br className="hidden md:inline" />
        European Dominance.
      </h1>

      {/* Subdescription */}
      <p className="font-sans text-neutral-500 text-sm sm:text-[15px] md:text-base leading-relaxed max-w-[380px] md:max-w-[420px]">
        Official tactical registry, celebratory wallpapers, and commemorative supporter club portals celebrating the May 2026 crown in Munich.
      </p>

      {/* CTA Buttons */}
      <div className="flex flex-row flex-wrap items-center gap-3.5 sm:gap-4 pt-2">
        <button
          id="hero-join-btn"
          onClick={() => onOpenModal('join')}
          className="px-6 sm:px-8 py-3 bg-neutral-900 hover:bg-neutral-800 text-white rounded-full font-medium text-xs sm:text-[13px] tracking-wide transition-all duration-300 shadow-sm hover:shadow-md active:scale-[0.98] cursor-pointer"
        >
          Join Supporter Club
        </button>
        <button
          id="hero-learn-btn"
          onClick={() => onOpenModal('course')}
          className="px-6 sm:px-8 py-3 bg-white border border-neutral-200 hover:border-neutral-400 text-neutral-800 rounded-full font-medium text-xs sm:text-[13px] tracking-wide transition-all duration-300 hover:bg-neutral-50 active:scale-[0.98] cursor-pointer"
        >
          View Campaigns
        </button>
      </div>

      {/* Analytics Counter Banner */}
      <div className="flex flex-row items-center gap-6 sm:gap-8 pt-6 sm:pt-8">
        {/* Goals Scored */}
        <div className="flex flex-col">
          <span className="font-display font-bold text-2xl sm:text-3xl text-neutral-900 tracking-tight">28</span>
          <span className="font-sans text-[11px] sm:text-xs text-neutral-400 mt-1 uppercase tracking-wider font-medium">Goals Scored</span>
        </div>

        {/* Vertical Separator */}
        <div className="w-[1px] h-10 bg-neutral-200" />

        {/* Clean Sheets */}
        <div className="flex flex-col">
          <span className="font-display font-bold text-2xl sm:text-3xl text-neutral-900 tracking-tight">6</span>
          <span className="font-sans text-[11px] sm:text-xs text-neutral-400 mt-1 uppercase tracking-wider font-medium">Clean Sheets</span>
        </div>

        {/* Vertical Separator */}
        <div className="w-[1px] h-10 bg-neutral-200" />

        {/* Resources Overlapping Circles */}
        <div className="flex flex-col">
          <div className="flex items-center -space-x-1 h-8 sm:h-9">
            {/* SVG Overlapping dual ring */}
            <svg id="resources-rings-svg" width="36" height="20" viewBox="0 0 36 20" fill="none" className="text-[#0052B4] shrink-0">
              <circle cx="10" cy="10" r="9.25" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="26" cy="10" r="9.25" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </div>
          <span className="font-sans text-[11px] sm:text-xs text-neutral-400 mt-[3px] uppercase tracking-wider font-medium">UCL 2026 Gold</span>
        </div>
      </div>
    </motion.div>
  );
}
