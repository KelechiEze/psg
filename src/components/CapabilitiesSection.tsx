import React from 'react';
import { motion } from 'motion/react';
import { Target, Users2, Play, Compass, Award } from 'lucide-react';
import { ModalType } from '../types';

interface CapabilitiesSectionProps {
  onOpenModal: (type: ModalType) => void;
}

const CARDS_DATA = [
  {
    title: "Tactical Masterclass",
    desc: "Perfect positional play, rigorous mid-block counterpressing, and dynamic offensive wingers aligned.",
    img: "https://kelechieze.wordpress.com/wp-content/uploads/2026/05/likoa.jpg",
    author: "Enrique",
    role: "Coach",
    icon: Compass,
    iconColor: "text-blue-500"
  },
  {
    title: "Match-Winning Goals",
    desc: "Stunning diagonal solo run and curl into the top-right corner, deciding the scoreline in the 74th min.",
    img: "https://kelechieze.wordpress.com/wp-content/uploads/2026/05/dembele-removebg-preview.png",
    author: "Dembélé",
    role: "Winger",
    icon: Play,
    iconColor: "text-rose-500"
  },
  {
    title: "Rock Solid Defense",
    desc: "Reliable blocks and clean sheets throughout the knockout phase, breaking regional tournament records.",
    img: "https://kelechieze.wordpress.com/wp-content/uploads/2026/05/marquinhos-removebg-preview.png",
    author: "Marquinhos",
    role: "Captain",
    icon: Target,
    iconColor: "text-emerald-500"
  },
  {
    title: "Engine Room Controls",
    desc: "Tireless midfield tempo control and high-efficiency passing accuracy guiding match rhythm.",
    img: "https://kelechieze.wordpress.com/wp-content/uploads/2026/05/vitinha-removebg-preview.png",
    author: "Vitinha",
    role: "Playmaker",
    icon: Award,
    iconColor: "text-[#FF6B4A]"
  },
  {
    title: "Unifying the Fans",
    desc: "Incredible fan choreography and thunderous drumming that fueled the team across every matchday.",
    img: "https://kelechieze.wordpress.com/wp-content/uploads/2026/05/neves-removebg-preview.png",
    author: "PSG Ultras",
    role: "Support",
    icon: Users2,
    iconColor: "text-indigo-500"
  }
];

export default function CapabilitiesSection({ onOpenModal }: CapabilitiesSectionProps) {
  return (
    <section id="capabilities-row" className="w-full bg-white py-16 sm:py-20 border-b border-neutral-100">
      <div className="w-full max-w-[1440px] mx-auto px-6 sm:px-8 md:px-12 lg:px-16 flex flex-col space-y-12">
        
        {/* Header Title Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <h2 className="font-display font-medium text-3xl sm:text-4xl text-neutral-900 tracking-tight">
              Victory Key Pillars
            </h2>
            <span className="text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 bg-brand-lavender-light text-neutral-700 rounded-full select-none">
              UCL 2026
            </span>
          </div>

          <div className="text-right text-xs text-neutral-400 font-mono">
            PSG Champion Era
          </div>
        </div>

        {/* 5-Column Grid with Horizontal Scroll on Mobile, Flex/Grid on Desktop */}
        <div className="overflow-x-auto pb-4 -mx-6 px-6 sm:mx-0 sm:px-0 no-scrollbar">
          <div className="flex sm:grid sm:grid-cols-5 gap-5 min-w-[1100px] sm:min-w-0">
            
            {CARDS_DATA.map((card, idx) => {
              const CardIcon = card.icon;
              return (
                <motion.div
                  key={idx}
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  onClick={() => onOpenModal('course')}
                  className="w-[245px] sm:w-auto bg-white border border-neutral-100 rounded-[2rem] p-4 flex flex-col justify-between transition-all hover:border-brand-lavender/30 cursor-pointer group shadow-xs"
                >
                  {/* Aspect ratio frame for image layout */}
                  <div className="w-full aspect-[4/2.6] rounded-[1.60rem] overflow-hidden bg-neutral-100 mb-4 relative shadow-2xs">
                    <img
                      src={card.img}
                      alt={card.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center align-middle group-hover:scale-102 transition-transform duration-500"
                    />
                  </div>

                  {/* Title & Desc Container */}
                  <div className="space-y-2 px-1 mb-5">
                    <h4 className="font-display font-semibold text-neutral-800 text-[15px] sm:text-base leading-tight group-hover:text-brand-lavender transition-colors">
                      {card.title}
                    </h4>
                    <p className="text-neutral-400 text-xs leading-normal font-sans line-clamp-3">
                      {card.desc}
                    </p>
                  </div>

                  {/* Card bottom profile bubble layout */}
                  <div className="pt-3 border-t border-neutral-50 flex items-center justify-between px-1">
                    <div className="flex items-center gap-2">
                      <div className="w-6.5 h-6.5 rounded-full bg-neutral-900 text-white flex items-center justify-center text-[10px] font-bold font-display select-none">
                        {card.author[0]}
                      </div>
                      <span className="text-xs font-semibold text-neutral-700 leading-none">{card.author}</span>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <CardIcon className={`w-3.5 h-3.5 ${card.iconColor} shrink-0`} />
                      <span className="text-[10px] font-bold tracking-wider text-neutral-400 uppercase leading-none">{card.role}</span>
                    </div>
                  </div>

                </motion.div>
              );
            })}

          </div>
        </div>

      </div>
    </section>
  );
}
