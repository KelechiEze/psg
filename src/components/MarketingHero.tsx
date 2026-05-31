import React from 'react';
import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { ModalType } from '../types';

interface MarketingHeroProps {
  onOpenModal: (type: ModalType) => void;
}

export default function MarketingHero({ onOpenModal }: MarketingHeroProps) {
  const imgBg = 'https://kelechieze.wordpress.com/wp-content/uploads/2026/05/iname.jpg';

  return (
    <section
      id="marketing-hero"
      className="relative w-full min-h-[75vh] flex flex-col justify-end text-white py-16 sm:py-20 md:py-24"
    >
      {/* Background Image - Much brighter now */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed pointer-events-none brightness-[0.85] contrast-[1.02]"
        style={{ backgroundImage: `url(${imgBg})` }}
      />

      {/* Aesthetic overlay shadow gradients - Significantly lightened */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-black/10 to-black/30 pointer-events-none" />

      {/* Main Container Grid - elevated z-index */}
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16 relative z-10 flex flex-col justify-end space-y-8 md:space-y-12">
        
        {/* Dynamic Marketing Titles */}
        <div className="space-y-4 max-w-3xl">
          <motion.h1
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display font-medium text-4xl sm:text-5xl md:text-6xl text-white leading-[1.05] tracking-tight drop-shadow-md"
          >
            PSG Champions <br />
            of Europe 2026
          </motion.h1>
        </div>

        {/* Info Capsule Badge and custom actions */}
        <div className="flex flex-row flex-wrap items-center gap-4 pt-2">
          
          {/* Symmetrical Left Badge - No changes needed, already light */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            onClick={() => onOpenModal('course')}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#E1F0D4] hover:bg-[#D4E8C4] text-neutral-800 rounded-full font-sans font-medium text-xs sm:text-[13px] tracking-wide transition-all shadow-md cursor-pointer select-none"
          >
            <Sparkles className="w-4 h-4 text-[#4A7F4E] animate-pulse" />
            Relive the Cup Ceremony &amp; Highlights
          </motion.div>

        </div>

      </div>
    </section>
  );
}