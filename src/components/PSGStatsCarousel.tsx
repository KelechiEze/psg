import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, TrendingUp, Trophy, Sparkles } from 'lucide-react';

interface PlayerStatItem {
  id: string;
  number: string;
  name: string;
  role: string;
  statsTitle: string;
  quote: string;
  largeImage: string;
  thumbImage: string;
  ratingValue: string;
  metricLabel: string;
  metricVal: string;
}

const PLAYERS_STATS_DATA: PlayerStatItem[] = [
  {
    id: "pacho",
    number: "51",
    name: "Willian Pacho",
    role: "Defensive Anchor",
    statsTitle: "Impenetrable Backline Titan",
    quote: "A mountain in our central defense. Completed 9 key tackles, won all aerial duels, and formed an unbreakable partnership to maintain supreme dominance.",
    largeImage: "https://kelechieze.wordpress.com/wp-content/uploads/2026/05/pacho-removebg-preview.png",
    thumbImage: "https://kelechieze.wordpress.com/wp-content/uploads/2026/05/pacho-removebg-preview.png",
    ratingValue: "9.5",
    metricLabel: "Tackles Under pressure",
    metricVal: "100% Won"
  },
  {
    id: "ruiz",
    number: "08",
    name: "Fabián Ruiz",
    role: "Midfield Controller",
    statsTitle: "Elite Orchestrator",
    quote: "Sublime elegance in central midfield. Conducted play with 89 passes, recovered possession 11 times, and controlled the match flow with exceptional composure.",
    largeImage: "https://kelechieze.wordpress.com/wp-content/uploads/2026/05/ruiz-removebg-preview.png",
    thumbImage: "https://kelechieze.wordpress.com/wp-content/uploads/2026/05/ruiz-removebg-preview.png",
    ratingValue: "9.4",
    metricLabel: "Possession Recoveries",
    metricVal: "11 Times"
  },
  {
    id: "doue",
    number: "14",
    name: "Désiré Doué",
    role: "Creative Winger",
    statsTitle: "Dynamic Flank Engine",
    quote: "Daring and unstoppable. Broke defensive lines with incredible direct runs, creating four clear goal-scoring opportunities and supplying the crucial final ball.",
    largeImage: "https://kelechieze.wordpress.com/wp-content/uploads/2026/05/doue-removebg-preview.png",
    thumbImage: "https://kelechieze.wordpress.com/wp-content/uploads/2026/05/doue-removebg-preview.png",
    ratingValue: "9.2",
    metricLabel: "Key Chances Created",
    metricVal: "4 Key Assists"
  },
  {
    id: "donnarumma",
    number: "99",
    name: "Gianluigi Donnarumma",
    role: "Golden Glove Winner",
    statsTitle: "Impenetrable Aerial Fortress",
    quote: "Unbelievable shot-stopping. Pulled off 3 miraculous reflex saves to deny close-range strikes, claiming key aerial battles to ensure the historic gold trophy in Munich.",
    largeImage: "https://kelechieze.wordpress.com/wp-content/uploads/2026/05/goalkeeer-removebg-preview.png",
    thumbImage: "https://kelechieze.wordpress.com/wp-content/uploads/2026/05/goalkeeer-removebg-preview.png",
    ratingValue: "9.8",
    metricLabel: "Matches Saved Corners",
    metricVal: "6 Absolute Saves"
  }
];

export default function PSGStatsCarousel() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % PLAYERS_STATS_DATA.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + PLAYERS_STATS_DATA.length) % PLAYERS_STATS_DATA.length);
  };

  // Autoplay function running every 5 seconds, similar to the transition flow seen in the video
  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 6000);
    return () => clearInterval(timer);
  }, [activeIndex]);

  const activePlayer = PLAYERS_STATS_DATA[activeIndex];

  return (
    <section id="psg-interactive-stats" className="w-full bg-[#FAF9F5] py-20 px-6 sm:px-8 md:px-12 lg:px-16 border-t border-neutral-100 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Description Title */}
        <div className="mb-14 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Trophy className="w-5 h-5 text-amber-500" />
              <span className="text-[11px] font-bold text-neutral-400 uppercase tracking-widest">TACTICS INTERACTIVE CORNER</span>
            </div>
            <h2 className="font-display font-medium text-4xl sm:text-5xl text-neutral-900 leading-none tracking-[-0.03em]">
              UCL 2026 Player <br />
              Performance Board
            </h2>
          </div>
          <p className="font-sans text-neutral-500 text-sm max-w-sm leading-relaxed">
            Exactly modeled after UEFA performance ratings. Match details and tactile quotes extracted using camera footage and analytical records of our European campaign.
          </p>
        </div>

        {/* Outer Split layout - Replica of the precision layout observed in the reference review slider video */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch pt-2">
          
          {/* Left Side: Index & Vertical title (col span 2) */}
          <div className="lg:col-span-2 flex flex-row lg:flex-col justify-between items-center lg:items-start border-b lg:border-b-0 lg:border-r border-neutral-200/60 pb-6 lg:pb-0 lg:pr-6">
            
            {/* Number Counter */}
            <div className="font-mono text-sm tracking-widest text-neutral-400">
              <span className="font-bold text-neutral-900 text-lg">0{activeIndex + 1}</span> / 0{PLAYERS_STATS_DATA.length}
            </div>

            {/* Vertical word tag (matching the "Reviews" visual accent) */}
            <div className="lg:rotate-[-90deg] lg:origin-left lg:translate-x-3 lg:mt-32 font-display text-xs font-bold uppercase tracking-[0.25em] text-neutral-400 select-none">
              REVIEWS &amp; STATS
            </div>

            {/* Secondary rating indicator */}
            <div className="hidden lg:flex flex-col items-start gap-1">
              <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider">MVP Rating</span>
              <span className="font-display font-bold text-2xl text-[#0052B4]">{activePlayer.ratingValue} / 10</span>
            </div>

          </div>

          {/* Center-Left Side: Thumbnail Selection Strip & Center Large portrait (col span 5) */}
          <div className="lg:col-span-10 xl:col-span-5 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
            
            {/* Clickable Small Thumbnail strip row (matches left layout stack) */}
            <div className="sm:col-span-4 flex flex-row sm:flex-col justify-start gap-4 h-full xl:justify-center overflow-x-auto sm:overflow-visible pb-3 sm:pb-0">
              {PLAYERS_STATS_DATA.map((player, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={player.id}
                    onClick={() => setActiveIndex(idx)}
                    className={`relative p-2.5 rounded-2xl border-2 transition-all duration-300 w-16 h-16 sm:w-20 sm:h-20 shrink-0 flex items-center justify-center bg-white group cursor-pointer ${
                      isActive 
                        ? 'border-[#0052B4] shadow-md scale-105' 
                        : 'border-neutral-200/50 hover:border-neutral-400 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img 
                      src={player.thumbImage} 
                      alt={player.name} 
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain object-bottom"
                    />
                    
                    {/* Glowing Selection Target Marker Ring, matching the pulsing teal/white interactive circle in the video */}
                    {isActive && (
                      <span className="absolute -top-1 -right-1 w-4.5 h-4.5 rounded-full bg-[#0052B4] text-white flex items-center justify-center shadow-md animate-pulse">
                        <span className="w-1.5 h-1.5 rounded-full bg-white" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Giant active portrait image card framing (tall aspect ratio to match video) */}
            <div className="sm:col-span-8 bg-gradient-to-t from-neutral-200/60 to-blue-50/50 rounded-[2.5rem] flex flex-col justify-end aspect-[3/4] md:aspect-[4/5] overflow-hidden border border-neutral-100 shadow-sm relative group">
              
              {/* Corner rating badge */}
              <div className="absolute top-5 left-5 px-3 py-1.5 bg-neutral-900/95 backdrop-blur-md rounded-full text-[11px] font-mono text-white tracking-widest font-semibold flex items-center gap-1.5 z-20 shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-spin-slow" />
                UEFA MVP RATING: {activePlayer.ratingValue}
              </div>

              <AnimatePresence mode="wait">
                <motion.img
                  key={activePlayer.id}
                  initial={{ opacity: 0, scale: 0.95, y: 15 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -15 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  src={activePlayer.largeImage}
                  alt={activePlayer.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-[90%] object-contain object-bottom z-10 select-none group-hover:scale-105 transition-transform duration-500"
                />
              </AnimatePresence>

              {/* Sophisticated bottom label overlay background */}
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#FAF9F5] via-[#FAF9F5]/40 to-transparent pointer-events-none z-0" />
            </div>

          </div>

          {/* Right Side: Quote, Rating, Info and Chevron controls (col span 5) */}
          <div className="lg:col-span-12 xl:col-span-5 flex flex-col justify-center space-y-6 pt-6 lg:pt-0 xl:pl-8">
            
            {/* Rating metadata block name */}
            <div className="space-y-1">
              <span className="text-xs font-semibold text-[#0052B4] uppercase tracking-wider">
                {activePlayer.role}
              </span>
              <h3 className="font-display font-semibold text-3xl text-neutral-800 leading-none">
                {activePlayer.name}
              </h3>
              <p className="text-xs font-medium text-neutral-400">
                {activePlayer.statsTitle}
              </p>
            </div>

            {/* Large layout blockquote review quote */}
            <div className="relative border-l-2 border-[#0052B4] pl-6 py-2">
              <AnimatePresence mode="wait">
                <motion.p
                  key={activePlayer.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.4 }}
                  className="text-neutral-700 font-sans text-base sm:text-lg md:text-[19px] leading-relaxed italic"
                >
                  "{activePlayer.quote}"
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Key Match Metric statistics */}
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-neutral-200/60">
              <div className="p-4 bg-white rounded-2xl shadow-xxs border border-neutral-100">
                <div className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">Match statistic</div>
                <div className="font-display font-semibold text-neutral-500 text-xs mt-1">{activePlayer.metricLabel}</div>
                <div className="font-display font-bold text-xl text-[#0052B4] mt-1">{activePlayer.metricVal}</div>
              </div>
              <div className="p-4 bg-white rounded-2xl shadow-xxs border border-neutral-100">
                <div className="text-[10px] uppercase font-bold text-neutral-400 tracking-wider">Cup Action Status</div>
                <div className="font-display font-semibold text-neutral-500 text-xs mt-1">Munich Finals</div>
                <div className="font-display font-bold text-emerald-600 text-sm mt-1.5 flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse inline-block" />
                  CHAMPION GOLD
                </div>
              </div>
            </div>

            {/* Click Navigation Controls row featuring the round active slider button observed in the reference video */}
            <div className="flex items-center gap-4 pt-6">
              
              <button
                onClick={prevSlide}
                className="w-11 h-11 rounded-full border border-neutral-200 bg-white hover:bg-neutral-50 text-neutral-800 transition-all active:scale-95 flex items-center justify-center cursor-pointer"
                title="Previous Slide"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>

              {/* The iconic bright highlight round arrow button seen directly at the bottom-right of the video */}
              <button
                onClick={nextSlide}
                className="w-14 h-14 rounded-full bg-amber-400 hover:bg-amber-500 text-neutral-900 transition-all duration-300 transform active:scale-95 shadow-md flex items-center justify-center group cursor-pointer"
                title="Next Slide"
              >
                <ArrowRight className="w-5 h-5 stroke-[2.5] group-hover:translate-x-0.5 transition-transform" />
              </button>
              
              <span className="text-xs font-mono text-neutral-400 select-none">
                Interactive Tactics Board &bull; Click card or arrow keys to rotate
              </span>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
