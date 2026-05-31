import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, ListFilter, Sparkles, TrendingUp } from 'lucide-react';
import { ModalType } from '../types';

interface GrowthGridProps {
  onOpenModal: (type: ModalType) => void;
}

const SERVICES_DIRECTORY = [
  'Pre-Match Tactical Strategy',
  'Press and Media Kit 2026',
  'Sponsor Engagement Models',
  'Post-Match Analysis & Replays',
  'Exclusive Stadium Fan-Cams',
  'Victory Parade Tickets',
  'Official Champions Store'
];

export default function GrowthGrid({ onOpenModal }: GrowthGridProps) {
  return (
    <section id="brand-growth-grid" className="w-full bg-white py-16 sm:py-20 border-b border-neutral-100">
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16 flex flex-col space-y-12">
        
        {/* Row Grid */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* COLUMN 1: Directory Services (colspan-4) */}
          <div className="lg:col-span-4 flex flex-col justify-between p-8 bg-neutral-50/55 rounded-[2rem] border border-neutral-100 min-h-[360px]">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <ListFilter className="w-4 h-4 text-neutral-400" />
                <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest leading-none">Victory Directory</span>
              </div>
              
              <ul className="space-y-4">
                {SERVICES_DIRECTORY.map((serv, index) => (
                  <motion.li
                    key={index}
                    whileHover={{ x: 3 }}
                    onClick={() => onOpenModal('course')}
                    className="flex items-center gap-3 text-neutral-600 hover:text-neutral-900 text-sm font-sans transition-colors cursor-pointer group"
                  >
                    <CheckCircle2 className="w-4 h-4 text-brand-lavender shrink-0" />
                    <span className="group-hover:translate-x-0.5 transition-transform">{serv}</span>
                  </motion.li>
                ))}
              </ul>
            </div>
            
            <div className="pt-6 border-t border-neutral-100 text-[11px] text-neutral-400 font-medium">
              Filter archives by round or statistics category
            </div>
          </div>

          {/* COLUMN 2: Social Media Management (colspan-4) */}
          <div className="lg:col-span-4 flex flex-col justify-between p-8 bg-neutral-50/55 rounded-[2rem] border border-neutral-100 min-h-[360px]">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <TrendingUp className="w-4 h-4 text-neutral-400" />
                <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest leading-none">Media Buzz</span>
              </div>

              <h3 className="font-display font-semibold text-2xl text-neutral-900 leading-tight mb-4">
                Global Fanbase <br />
                Engagement
              </h3>
              <p className="text-neutral-500 text-xs sm:text-[13px] leading-relaxed font-sans max-w-xs">
                A historic social buzz with over 500 million global impressions celebrating our 2026 Champions League win. Check out live fan reactions, victory celebration footage, and real-time community streams.
              </p>
            </div>

            <div className="pt-8">
              <button
                id="social-management-btn"
                onClick={() => onOpenModal('join')}
                className="px-6 py-3 bg-neutral-900 hover:bg-neutral-800 text-white rounded-full text-xs font-semibold tracking-wider uppercase transition-colors duration-300 cursor-pointer shadow-xs"
              >
                Follow Celebrations
              </button>
            </div>
          </div>

          {/* COLUMN 3: Large Brand Together dark block (colspan-4) */}
          <div className="lg:col-span-4 bg-neutral-900 text-white rounded-[2rem] p-8 flex flex-col justify-between min-h-[360px] relative overflow-hidden group shadow-lg">
            {/* Background design accents */}
            <div className="absolute right-0 bottom-0 w-32 h-32 opacity-10 pointer-events-none">
              <svg width="128" height="128" viewBox="0 0 128 128" fill="none" className="text-white">
                <circle cx="128" cy="128" r="96" stroke="currentColor" strokeWidth="3" />
                <circle cx="128" cy="128" r="64" stroke="currentColor" strokeWidth="3" />
              </svg>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-6">
                <Sparkles className="w-4 h-4 text-[#A59CFA] animate-pulse" />
                <span className="text-[10px] font-semibold text-neutral-400 uppercase tracking-widest leading-none">Paris Conquered Europe</span>
              </div>

              <h3 className="font-display font-medium text-3xl text-white leading-tight mb-4">
                Let's Celebrate <br />
                Victory Together!
              </h3>
              <p className="text-neutral-400 text-xs sm:text-[13px] leading-relaxed font-sans max-w-xs">
                A breathtaking campaign from the group stages to the Munich final. Together, supporters and players carved history in stone.
              </p>
            </div>

            <div className="pt-8 z-10">
              <button
                id="grow-brand-together-btn"
                onClick={() => onOpenModal('course')}
                className="w-full sm:w-auto px-6 py-3 bg-white hover:bg-neutral-100 text-neutral-900 rounded-full text-xs font-semibold tracking-wider uppercase transition-all duration-300 flex items-center justify-center gap-2 cursor-pointer shadow-sm active:scale-[0.98]"
              >
                View Champions Portal
                <ArrowUpRight className="w-4 h-4 text-neutral-800" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
