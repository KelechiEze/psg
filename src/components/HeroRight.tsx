import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { ModalType } from '../types';

interface HeroRightProps {
  onOpenModal: (type: ModalType) => void;
}

export default function HeroRight({ onOpenModal }: HeroRightProps) {
  // exact image paths generated
  const imgOrange = '/src/assets/images/student_orange_1780223466340.png';
  const imgWhite = '/src/assets/images/student_white_1780223485340.png';
  const imgGreen = '/src/assets/images/student_green_1780223502875.png';

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="relative w-full max-w-[580px] aspect-[1.15] mx-auto select-none"
    >
      {/* Decorative Sparkle 1 (Left near orange girl) */}
      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        className="absolute left-[-2%] top-[45%] z-20"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-[#8CB194] w-6 h-6">
          <path d="M12 0L14.83 9.17L24 12L14.83 14.83L12 24L9.17 14.83L0 12L9.17 9.17L12 0Z" fill="currentColor" />
        </svg>
      </motion.div>

      {/* Decorative Sparkle 2 (Bottom right near purple capsule) */}
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 1 }}
        className="absolute right-[22%] bottom-[16%] z-20"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-[#8CB194] w-5 h-5">
          <path d="M12 0L14.83 9.17L24 12L14.83 14.83L12 24L9.17 14.83L0 12L9.17 9.17L12 0Z" fill="currentColor" />
        </svg>
      </motion.div>

      {/* Lavender Dot (Top right floating) */}
      <div className="absolute right-[12%] top-[12%] w-3 h-3 rounded-full bg-[#B4AEFA]/80 z-10" />

      {/* Light Blue Circle (Bottom right floating) */}
      <div className="absolute right-[16%] bottom-[4%] w-6 h-6 rounded-full bg-[#BEE5F5] z-10" />

      {/* 2x2 Interactive Layout Grid */}
      <div className="w-full h-full grid grid-cols-2 gap-4 md:gap-5">
        
        {/* CARD 1: Top-Left replaced with automatic MP4 video */}
        <div className="relative flex flex-col justify-end">
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="w-full aspect-[4/4.5] bg-[#C1EDFC] rounded-[2.2rem] overflow-hidden relative shadow-xs"
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover object-center align-middle"
            >
              <source src="https://assets.mixkit.co/videos/preview/mixkit-woman-working-on-a-laptop-in-a-coffee-shop-34338-large.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
            
            {/* Top-Right Floating Action Badge with interactive tooltip click */}
            <button
              id="badge-explore-courses"
              onClick={() => onOpenModal('course')}
              className="absolute top-3 right-3 w-12 h-12 rounded-full bg-[#C1EDFC] border-[3px] border-white text-neutral-800 hover:text-brand-lavender hover:scale-105 active:scale-95 transition-all flex items-center justify-center cursor-pointer shadow-xs group z-10"
              title="Explore Courses"
            >
              <ArrowUpRight className="w-5 h-5 stroke-[2.5] group-hover:rotate-12 transition-transform" />
            </button>
          </motion.div>
        </div>

        {/* CARD 2: Top-Right replaced with automatic MP4 video */}
        <div className="relative flex flex-col justify-end pt-12 md:pt-16 pl-1 pr-1">
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="w-full aspect-[4/4.5] bg-[#D5D1F6] rounded-[2.2rem] overflow-hidden shadow-xs relative"
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover object-center align-middle"
            >
              <source src="https://assets.mixkit.co/videos/preview/mixkit-student-working-at-his-desk-in-a-sunny-classroom-34316-large.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            {/* Click to open tutor bio modal */}
            <div 
              onClick={() => onOpenModal('tutor')}
              className="absolute inset-0 bg-transparent hover:bg-black/5 transition-all cursor-pointer z-10"
            />
          </motion.div>
        </div>

        {/* CARD 3: Bottom-Left replaced with automatic MP4 video */}
        <div className="relative flex flex-col justify-start pt-4 pr-1">
          <motion.div
            whileHover={{ scale: 1.02 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            className="w-full aspect-[4/4.3] bg-[#E1F0D4] rounded-[2.2rem] overflow-hidden shadow-xs relative"
          >
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover object-center align-middle"
            >
              <source src="https://assets.mixkit.co/videos/preview/mixkit-young-woman-working-on-a-laptop-34308-large.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            {/* Click to open admission information */}
            <div 
              onClick={() => onOpenModal('admission')}
              className="absolute inset-0 bg-transparent hover:bg-black/5 transition-all cursor-pointer z-10"
            />
          </motion.div>
        </div>

        {/* CARD 4: Brand logo replacing the overlapping concentric rings ("audi logo") */}
        <div className="relative flex flex-col justify-start pt-4 items-start pl-1 pr-1">
          <motion.button
            id="rings-badge-btn"
            whileHover={{ scale: 1.03 }}
            onClick={() => onOpenModal('about')}
            className="w-[85%] aspect-[2.1/1] bg-white border border-neutral-200/60 rounded-[2rem] flex items-center justify-center gap-2 cursor-pointer hover:border-neutral-400 transition-all relative overflow-hidden group shadow-sm px-4"
          >
            <img 
              src="https://kelechieze.wordpress.com/wp-content/uploads/2026/05/klogo.webp" 
              alt="PSG Logo"
              referrerPolicy="no-referrer"
              className="h-8 w-auto object-contain transition-transform group-hover:scale-105 duration-200"
            />
            <span className="font-display font-bold text-base sm:text-lg tracking-tight text-neutral-905">
              PSG
            </span>
          </motion.button>
        </div>

      </div>
    </motion.div>
  );
}
