import React from 'react';
import { motion } from 'motion/react';
import { ArrowLeftRight, ArrowRight } from 'lucide-react';
import { ModalType } from '../types';
import TeamGrid from './TeamGrid';

interface DreamTeamSectionProps {
  onOpenModal: (type: ModalType) => void;
}

const PARTNER_LOGOS = [
  { name: '&Open', logoChar: '&', fullName: '&Open' },
  { name: 'unisport', logoChar: 'U', fullName: 'unisport' },
  { name: 'Aller', logoChar: 'A', fullName: 'Aller' },
  { name: 'verisure', logoChar: 'V', fullName: 'verisure' },
  { name: 'Layerise', logoChar: 'L', fullName: 'Layerise' },
  { name: 'GamerPay', logoChar: 'G', fullName: 'GamerPay' },
  { name: 'BETTER COLLECTIVE', logoChar: 'BC', fullName: 'BETTER COLLECTIVE' }
];

export default function DreamTeamSection({ onOpenModal }: DreamTeamSectionProps) {
  return (
    <section id="trust-and-team" className="w-full bg-[#FCFBF7] pt-16 pb-20 border-t border-neutral-100">
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16 flex flex-col space-y-16">
        
        {/* Dynamic Bidirectional Column Grid (Mobile stack order handled automatically) */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* LEFT COLUMN: Team Grid (Since user flipped: right layout is now on the left) */}
          <div className="lg:col-span-7 order-2 lg:order-1 flex items-center justify-center">
            <TeamGrid />
          </div>

          {/* RIGHT COLUMN: Heading Content Section (User flipped: left layout is now on the right) */}
          <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col space-y-6 md:space-y-8 lg:pl-8">
            
            {/* Primary Headline */}
            <h2 className="font-display font-medium text-4xl sm:text-5xl text-neutral-900 leading-[1.1] tracking-[-0.03em] max-w-md">
              The Legendary <br />
              Champions Squad <br />
              of Europe.
            </h2>

            {/* Subdescription */}
            <p className="font-sans text-neutral-500 text-sm sm:text-[15px] leading-relaxed max-w-sm">
              Discover the individual talent, cohesive tactical precision, and unwavering teamwork that brought the UCL Cup back to Paris.
            </p>

            {/* CTA Container with Booking pill and stacked user count */}
            <div className="flex flex-row flex-wrap items-center gap-5 pt-2">
              
              {/* Hiring? Book a call dark button */}
              <button
                id="book-call-btn"
                onClick={() => onOpenModal('tutor')}
                className="inline-flex items-center gap-3.5 pl-6 pr-2 py-2 bg-neutral-900 hover:bg-neutral-800 text-white rounded-full transition-all duration-300 shadow-sm active:scale-[0.98] cursor-pointer group"
              >
                <span className="font-medium text-xs sm:text-[13px] tracking-wide">View Victory Squad Stats</span>
                <div className="w-8 h-8 rounded-full bg-white text-neutral-900 flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                  <ArrowRight className="w-4 h-4 stroke-[2.5]" />
                </div>
              </button>

              {/* Overlapping team bubbles */}
              <div className="flex items-center gap-2.5">
                <div className="flex -space-x-2.5">
                  {[
                    'https://kelechieze.wordpress.com/wp-content/uploads/2026/05/vitinha-removebg-preview.png',
                    'https://kelechieze.wordpress.com/wp-content/uploads/2026/05/neves-removebg-preview.png',
                    'https://kelechieze.wordpress.com/wp-content/uploads/2026/05/dembele-removebg-preview.png'
                  ].map((src, index) => (
                    <img
                      key={index}
                      src={src}
                      alt="Qualified Team Member"
                      referrerPolicy="no-referrer"
                      className="w-9 h-9 rounded-full object-cover border-2 border-[#FCFBF7] bg-neutral-100"
                    />
                  ))}
                  {/* +728 indicator tag */}
                  <div className="w-9 h-9 rounded-full bg-[#F3EFE7] border-2 border-[#FCFBF7] text-[10px] font-bold text-neutral-600 flex items-center justify-center">
                    +25
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>

        {/* TRUST BANNER ROW */}
        <div className="w-full pt-10 border-t border-neutral-200/60 flex flex-col items-center text-center space-y-6 overflow-hidden">
          
          {/* Header slogan line */}
          <p className="font-sans text-neutral-400 text-xs sm:text-[13px] font-medium tracking-wide">
            Backed by international partners, fans, and club members supporting PSG's gold campaign.
          </p>

          {/* Scrolling Marquee Container with Fade Edge overlays */}
          <div className="w-full relative max-w-5xl overflow-hidden select-none px-4 py-2">
            {/* Edge shadows for visual elegance */}
            <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-[#FCFBF7] to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-[#FCFBF7] to-transparent z-10 pointer-events-none" />

            {/* Scrolling list */}
            <div className="animate-marquee flex flex-row items-center gap-16 min-w-full w-max">
              {/* Double mapping for seamless scroll wrap */}
              {[...PARTNER_LOGOS, ...PARTNER_LOGOS, ...PARTNER_LOGOS].map((logo, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-1.5 grayscale hover:grayscale-0 hover:opacity-100 opacity-60 transition-all cursor-pointer shrink-0"
                  title={logo.fullName}
                >
                  {/* Visual Icon Badge represent design */}
                  <div className="w-6 h-6 rounded-md bg-neutral-900 text-white flex items-center justify-center font-display font-bold text-[11px] leading-none">
                    {logo.logoChar}
                  </div>
                  <span className="font-display font-bold text-sm tracking-tight text-neutral-900 whitespace-nowrap">
                    {logo.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
