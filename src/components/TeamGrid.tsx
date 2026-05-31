import React from 'react';
import { motion } from 'motion/react';
import { Check } from 'lucide-react';

export default function TeamGrid() {
  const imgMike = 'https://kelechieze.wordpress.com/wp-content/uploads/2026/05/vitinha-removebg-preview.png';
  const imgLatisha = 'https://kelechieze.wordpress.com/wp-content/uploads/2026/05/marquinhos-removebg-preview.png';
  const imgAsger = 'https://kelechieze.wordpress.com/wp-content/uploads/2026/05/dembele-removebg-preview.png';

  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 max-w-[620px] mx-auto">
      
      {/* COLUMN 1: Vitinha & Remote Talent Pool */}
      <div className="flex flex-col gap-5">
        {/* Mike Portrait Card */}
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="relative bg-blue-100 rounded-[2rem] overflow-hidden aspect-[4/4.8] shadow-xs flex flex-col justify-end group border border-neutral-100"
        >
          <img
            src={imgMike}
            alt="Vitinha - Midfielder"
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain object-bottom align-middle"
          />
          {/* Label Badge */}
          <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-2xl p-3.5 flex items-center justify-between shadow-xs">
            <div>
              <h4 className="font-display font-semibold text-neutral-800 text-sm">Vitinha</h4>
              <p className="text-[11px] text-neutral-400 font-medium">Midfield MVP</p>
            </div>
            <div className="w-5.5 h-5.5 bg-neutral-900 rounded-full flex items-center justify-center text-white">
              <Check className="w-3 h-3 stroke-[3]" />
            </div>
          </div>
        </motion.div>

        {/* Remote Talent Pool Card */}
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="bg-[#D3CBF9] rounded-[2rem] p-7 md:p-8 flex flex-col justify-center min-h-[190px] shadow-xs border border-[#C6BDEE]"
        >
          <h3 className="font-display font-semibold text-neutral-800 text-[18px] md:text-[20px] leading-tight mb-3">
            PSG Academy Pride
          </h3>
          <p className="text-neutral-600 outline-none text-xs leading-relaxed font-sans">
            Homegrown superstars and world-class arrivals, fully integrated into Luis Enrique's tactical blueprint for supreme consistency.
          </p>
        </motion.div>
      </div>

      {/* COLUMN 2: Quick & Adaptable & Asger */}
      <div className="flex flex-col gap-5 pt-0 md:pt-4">
        {/* Quick and Adaptable Card */}
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="bg-[#E4F3EC] rounded-[2rem] p-7 md:p-8 flex flex-col justify-center min-h-[190px] shadow-xs border border-[#D5EAE0]"
        >
          <h3 className="font-display font-semibold text-[#183B2B] text-[18px] md:text-[20px] leading-tight mb-3">
            Elite Transition <br />and Speed
          </h3>
          <p className="text-[#3A5D4C] text-xs leading-relaxed font-sans">
            Quick recovery and immediate acceleration. Transitioning from defense to attack in under 4.5 seconds.
          </p>
        </motion.div>

        {/* Asger Portrait Card */}
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="relative bg-orange-100 rounded-[2rem] overflow-hidden aspect-[4/4.8] shadow-xs flex flex-col justify-end group border border-neutral-100"
        >
          <img
            src={imgAsger}
            alt="Dembélé - Forward"
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain object-bottom align-middle"
          />
          {/* Label Badge */}
          <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-2xl p-3.5 flex items-center justify-between shadow-xs">
            <div>
              <h4 className="font-display font-semibold text-neutral-800 text-sm">Dembélé</h4>
              <p className="text-[11px] text-neutral-400 font-medium">Wing Dominance</p>
            </div>
            <div className="w-5.5 h-5.5 bg-neutral-900 rounded-full flex items-center justify-center text-white">
              <Check className="w-3 h-3 stroke-[3]" />
            </div>
          </div>
        </motion.div>
      </div>

      {/* COLUMN 3: Latisha & Rest Assured */}
      <div className="flex flex-col gap-5">
        {/* Latisha Portrait Card */}
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="relative bg-slate-200 rounded-[2rem] overflow-hidden aspect-[4/4.8] shadow-xs flex flex-col justify-end group border border-neutral-100"
        >
          <img
            src={imgLatisha}
            alt="Marquinhos - Captain"
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain object-bottom align-middle"
          />
          {/* Label Badge */}
          <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md rounded-2xl p-3.5 flex items-center justify-between shadow-xs">
            <div>
              <h4 className="font-display font-semibold text-neutral-800 text-sm">Marquinhos</h4>
              <p className="text-[11px] text-neutral-400 font-medium">Defensive Rock</p>
            </div>
            <div className="w-5.5 h-5.5 bg-neutral-900 rounded-full flex items-center justify-center text-white">
              <Check className="w-3 h-3 stroke-[3]" />
            </div>
          </div>
        </motion.div>

        {/* Rest Assured Card */}
        <motion.div
          whileHover={{ y: -4 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="bg-[#FEDCC5] rounded-[2rem] p-7 md:p-8 flex flex-col justify-center min-h-[190px] shadow-xs relative overflow-hidden border border-[#FCD0B1]"
        >
          {/* Decorative Arch lines in top right */}
          <div className="absolute top-0 right-0 w-24 h-24 pointer-events-none opacity-40">
            <svg width="96" height="96" viewBox="0 0 96 96" fill="none" className="text-[#FF6B4A]">
              <circle cx="96" cy="0" r="32" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="96" cy="0" r="54" stroke="currentColor" strokeWidth="1.5" />
              <circle cx="96" cy="0" r="76" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </div>

          <p className="text-[#642D0F] text-sm md:text-[15px] font-sans font-medium leading-relaxed z-10">
            Zero goals conceded in the final critical 30 minutes of the knockout stages. Impeccable defensive discipline.
          </p>
        </motion.div>
      </div>

    </div>
  );
}
