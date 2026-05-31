import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Menu } from 'lucide-react';
import { ModalType } from '../types';

interface DesignerSectionProps {
  onOpenModal: (type: ModalType) => void;
}

export default function DesignerSection({ onOpenModal }: DesignerSectionProps) {
  const imgDominic = 'https://kelechieze.wordpress.com/wp-content/uploads/2026/05/jiko.jpg';

  return (
    <section
      id="designer-parallax"
      className="relative w-full min-h-[90vh] flex flex-col justify-between overflow-hidden text-white bg-neutral-950 py-12 md:py-16 selection:bg-[#FF6B4A]/40"
    >
      {/* Fixed Cinematic Background Image - Increased brightness, reduced overlay darkness */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat bg-fixed pointer-events-none brightness-[0.75]"
        style={{ backgroundImage: `url(${imgDominic})` }}
      />

      {/* Decorative dark gradient mask for text readability - MUCH lighter now */}
      <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/60 via-transparent to-neutral-950/30 pointer-events-none" />

      {/* Grid Content Container - Z-index elevated */}
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16 relative z-10 flex-1 flex flex-col justify-between">
        
        {/* TOP ROW: Floating Badge Header - More transparent background */}
        <div className="flex justify-between items-center w-full">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 bg-neutral-900/50 backdrop-blur-md px-5 py-2 rounded-full border border-neutral-700/50 shadow-lg text-xs"
          >
            {/* Split orange/white circle logo item */}
            <div className="w-4 h-4 rounded-full bg-gradient-to-r from-[#FF6B4A] to-[#FF6B4A]/30 border border-[#FF6B4A]" />
            <span className="font-display font-medium tracking-wide text-neutral-100">Luis Enrique</span>
            <div className="w-[1px] h-3 bg-neutral-600 mx-1" />
            <span className="text-neutral-300">Head Coach</span>
          </motion.div>
        </div>

        {/* MIDDLE ROW: Standard Grid Layout (Left Text vs Right Bios) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8 items-center py-16">
          
          {/* LEFT COLUMN: Main slogan & status - Made background more transparent */}
          <div className="flex flex-col space-y-5 items-start">
            {/* Status light tag - More transparent */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-neutral-900/40 backdrop-blur-md rounded-full border border-neutral-700/50 text-[11px] leading-none text-neutral-200 font-medium font-mono select-none">
              <span className="w-2 h-2 rounded-full bg-[#FF6B4A] animate-pulse" />
              UCL 2026 Winner
            </div>

            {/* Title text - Slightly darker for contrast against lighter background */}
            <h2 className="font-display font-medium text-3xl sm:text-4xl md:text-5xl text-white leading-[1.15] tracking-tight max-w-md drop-shadow-md">
              The Strategic <br />
              Mastermind of <br />
              PSG Europe Run
            </h2>
          </div>

          {/* RIGHT COLUMN: Bio & Call to action button */}
          <div className="flex flex-col space-y-6 md:space-y-8 md:pl-12 items-start justify-center">
            
            {/* Description Paragraph - Brighter text with subtle shadow */}
            <p className="font-sans text-neutral-100 text-sm sm:text-[15px] leading-relaxed max-w-sm drop-shadow-sm">
              Standard tactical systems meet elite team-building. Under the management of Luis Enrique, Paris Saint-Germain developed an unstoppable mental fortitude to claim the absolute peak of European victory.
            </p>

            {/* Customized 'See my works' Orange Pill Button */}
            <button
              id="see-works-btn"
              onClick={() => onOpenModal('course')}
              className="group inline-flex items-center pl-6 pr-2 py-2 bg-[#FF6B4A] hover:bg-[#E05232] text-white rounded-full transition-all duration-300 shadow-lg shadow-[#FF6B4A]/15 active:scale-[0.98] cursor-pointer"
            >
              <span className="font-medium text-xs sm:text-[13px] tracking-wide mr-4">Analyze Tactics</span>
              {/* White circle containing target arrow */}
              <div className="w-8 h-8 rounded-full bg-white text-neutral-900 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                <ArrowRight className="w-4 h-4 stroke-[2.5]" />
              </div>
            </button>

          </div>

        </div>

        {/* BOTTOM ROW: Massively styled Dominic text overlay sitting at base - Slightly reduced opacity */}
        <div className="w-full text-center mt-auto overflow-hidden">
          <h1 className="font-display font-bold text-[14vw] leading-none tracking-tighter text-white select-none opacity-80 drop-shadow-lg">
            CHAMPIONS
          </h1>
        </div>

      </div>
    </section>
  );
}