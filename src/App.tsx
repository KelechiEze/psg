/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, ChevronLeft, ChevronRight } from 'lucide-react';
import { ModalType, NavItem, PlayerData } from './types';
import DreamTeamSection from './components/DreamTeamSection';
import DesignerSection from './components/DesignerSection';
import MarketingHero from './components/MarketingHero';
import GrowthGrid from './components/GrowthGrid';
import Footer from './components/Footer';
import Modal from './components/Modal';
import BrandTypography from './components/BrandTypography';
import HeroImage from './components/HeroImage';
import ActionOverlay from './components/ActionOverlay';
import TrendingVideo from './components/TrendingVideo';
import PSGStatsCarousel from './components/PSGStatsCarousel';
import GamingMarquee from './components/GamingMarquee';

const PSG_PLAYERS: PlayerData[] = [
  {
    name: "DEMBÉLÉ",
    number: 10,
    position: "Forward",
    image: "https://kelechieze.wordpress.com/wp-content/uploads/2026/05/dembele-removebg-preview.png",
    colorName: "Blood Orange",
    colorHex: "#FF6A13",
    id: "PSG-10552",
    marketValue: "$75M",
    credits: "Champions League Winner 2026",
    styleReport: "Sizzling wing play with explosive final column crossing.",
    stats: [
      { label: "Top Speed", value: "35.2 km/h" },
      { label: "Key Passes", value: "5" },
      { label: "Dribbles", value: "7 / 9" },
      { label: "Rating", value: "9.2" }
    ]
  },
  {
    name: "DÉSIRÉ DOUÉ",
    number: 14, // Example number, please replace with the correct one if needed
    position: "Midfielder",
    image: "https://kelechieze.wordpress.com/wp-content/uploads/2026/05/douee-removebg-preview.png",
    colorName: "Electric Blue", // Example color, adjust as desired
    colorHex: "#1E90FF",       // Example hex, adjust as desired
    id: "PSG-14233",           // Example ID, replace if needed
    marketValue: "$45M",       // Example value, replace if needed
    credits: "Champions League Winner 2026",
    styleReport: "Creative and dynamic attacking midfielder with exceptional dribbling.",
    stats: [
      { label: "Pass Acc.", value: "88.2%" },
      { label: "Key Passes", value: "4" },
      { label: "Dribbles", value: "6 / 8" },
      { label: "Rating", value: "8.4" }
    ]
  },
  {
    name: "K. KVARATSKHELIA",
    number: 7, // Example number, please replace with the correct one if needed
    position: "Forward",
    image: "https://kelechieze.wordpress.com/wp-content/uploads/2026/05/31cc4c8c5c7f8166ce131589e99c9809-removebg-preview.png",
    colorName: "Crimson Red", // Example color, adjust as desired
    colorHex: "#DC143C",       // Example hex, adjust as desired
    id: "PSG-07411",           // Example ID, replace if needed
    marketValue: "$85M",       // Example value, replace if needed
    credits: "Champions League Winner 2026",
    styleReport: "Explosive winger with sublime technique and goal threat from wide areas.",
    stats: [
      { label: "Top Speed", value: "34.5 km/h" },
      { label: "Goal Involv.", value: "12" },
      { label: "Dribbles", value: "8 / 10" },
      { label: "Rating", value: "9.0" }
    ]
  },
  {
    name: "VITINHA",
    number: 17,
    position: "Midfielder",
    image: "https://kelechieze.wordpress.com/wp-content/uploads/2026/05/vitinha-removebg-preview.png",
    colorName: "PSG Royal Blue",
    colorHex: "#0052B4",
    id: "PSG-17382",
    marketValue: "$90M",
    credits: "Champions League Winner 2026",
    styleReport: "Midfield controller with elite match tempo regulation.",
    stats: [
      { label: "Pass Acc.", value: "93.4%" },
      { label: "Distance", value: "11.8 km" },
      { label: "Recoveries", value: "8 balls" },
      { label: "Rating", value: "8.9" }
    ]
  },
  {
    name: "A. HAKIMI",
    number: 2,
    position: "Defender",
    image: "https://kelechieze.wordpress.com/wp-content/uploads/2026/05/hakims-removebg-preview.png",
    colorName: "Hyper Orange",
    colorHex: "#E65C00",
    id: "PSG-02481",
    marketValue: "$70M",
    credits: "Champions League Winner 2026",
    styleReport: "All-action full back commanding extreme pace down the wing.",
    stats: [
      { label: "Total Sprints", value: "32" },
      { label: "Chances", value: "3 created" },
      { label: "Tackles", value: "5 made" },
      { label: "Rating", value: "8.7" }
    ]
  }
];

const NAV_ITEMS: NavItem[] = [
  { id: 'course', label: 'Course', href: '#course' },
  { id: 'pricing', label: 'Pricing', href: '#pricing' },
  { id: 'tutor', label: 'Tutor', href: '#tutor' },
  { id: 'admission', label: 'Admission', href: '#admission' },
  { id: 'about', label: 'About', href: '#about' },
];

export default function App() {
  const [activeModal, setActiveModal] = useState<ModalType>('none');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isBidMode, setIsBidMode] = useState(false);
  const [activePlayerIndex, setActivePlayerIndex] = useState(0);

  const nextPlayer = () => {
    setActivePlayerIndex((prev) => (prev + 1) % PSG_PLAYERS.length);
  };

  const prevPlayer = () => {
    setActivePlayerIndex((prev) => (prev - 1 + PSG_PLAYERS.length) % PSG_PLAYERS.length);
  };

  // Automatic player showcase carousel transition (runs every 5 seconds)
  // Utilizing activePlayerIndex dependency reset prevents visual timing jump if users click manually
  useEffect(() => {
    const timer = setInterval(() => {
      setActivePlayerIndex((prev) => (prev + 1) % PSG_PLAYERS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [activePlayerIndex]);

  // Synchronize modal state redirection events
  useEffect(() => {
    const handleOpenModal = (e: Event) => {
      const customEvent = e as CustomEvent<ModalType>;
      if (customEvent.detail) {
        setActiveModal(customEvent.detail);
      }
    };
    window.addEventListener('open-modal', handleOpenModal);
    return () => window.removeEventListener('open-modal', handleOpenModal);
  }, []);

  const handleOpenModal = (type: ModalType) => {
    setActiveModal(type);
    setIsMobileMenuOpen(false);
  };

  const handleCloseModal = () => {
    setActiveModal('none');
  };

  return (
    <div className="min-h-screen bg-white text-neutral-800 font-sans flex flex-col overflow-x-hidden selection:bg-brand-lavender-light">
      
      {/* Header Navigation */}
      <header className="w-full relative z-40">
        <div className="w-full max-w-7xl mx-auto h-14 md:h-16 px-6 sm:px-8 md:px-12 lg:px-16 flex items-center justify-between">
          
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center"
          >
            <a href="#" className="flex items-center gap-2 group">
              <img 
                src="https://kelechieze.wordpress.com/wp-content/uploads/2026/05/klogo.webp" 
                alt="PSG Logo"
                referrerPolicy="no-referrer"
                className="h-10 w-auto object-contain transition-transform group-hover:scale-105 duration-200"
              />
              <span className="font-display font-bold text-xl tracking-tight text-neutral-900">
                PSG
              </span>
            </a>
          </motion.div>

          {/* Desktop Navigation Menu Links */}
          <nav className="hidden md:flex items-center justify-center space-x-8 lg:space-x-10">
            {NAV_ITEMS.map((item, index) => (
              <motion.button
                key={item.id}
                id={`nav-${item.id}`}
                onClick={() => handleOpenModal(item.id as ModalType)}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="text-neutral-500 hover:text-neutral-900 font-medium text-sm transition-all duration-200 cursor-pointer relative py-1 text-center"
              >
                {item.label}
              </motion.button>
            ))}
          </nav>

          {/* Contact Button & Mobile Toggle */}
          <div className="flex items-center gap-4">
            {/* Desktop Contact CTA */}
            <motion.button
              id="desktop-contact-btn"
              onClick={() => handleOpenModal('contact')}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="hidden md:inline-flex px-7 py-2.5 bg-white border border-neutral-300 hover:border-neutral-900 text-neutral-900 rounded-full font-medium text-xs sm:text-[13px] tracking-wide transition-all duration-300 active:scale-[0.98] cursor-pointer"
            >
              Contact
            </motion.button>

            {/* Mobile Hamburger Menu button */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 -mr-2 rounded-full hover:bg-neutral-50 border border-transparent md:hidden text-neutral-600 transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </header>

      {/* Sonny Hero Section featuring PSG Champions */}
      <section id="sonny-showcase" className="relative w-full overflow-hidden bg-[#F4F3EF] border-b border-neutral-100 flex flex-col">
        <main className="relative min-h-[calc(100vh-100px)] lg:h-[calc(100vh-100px)] w-full flex flex-col lg:flex-row items-center justify-between px-6 lg:px-16 pb-12 lg:pb-0">
          <BrandTypography isBidMode={isBidMode} player={PSG_PLAYERS[activePlayerIndex]} />

          <HeroImage isBidMode={isBidMode} player={PSG_PLAYERS[activePlayerIndex]} />

          {/* Symmetrical Left and Right navigation buttons at middle height (hand level) beside player image */}
          <div className="absolute top-[48%] lg:top-[50%] left-4 lg:left-[28%] z-30 pointer-events-auto">
            <button
              onClick={prevPlayer}
              className="w-12 h-12 rounded-full bg-white/90 hover:bg-white text-neutral-900 border border-neutral-200/50 flex items-center justify-center shadow-lg transition-transform hover:scale-110 active:scale-95 cursor-pointer"
              title="Previous PSG Player"
            >
              <ChevronLeft className="w-6 h-6 stroke-[2.5]" />
            </button>
          </div>

          <div className="absolute top-[48%] lg:top-[50%] right-4 lg:right-[38%] z-30 pointer-events-auto">
            <button
              onClick={nextPlayer}
              className="w-12 h-12 rounded-full bg-white/90 hover:bg-white text-neutral-900 border border-neutral-200/50 flex items-center justify-center shadow-lg transition-transform hover:scale-110 active:scale-95 cursor-pointer"
              title="Next PSG Player"
            >
              <ChevronRight className="w-6 h-6 stroke-[2.5]" />
            </button>
          </div>

          <div className="flex-1 hidden lg:block" />

          <div className="mt-20 lg:mt-0 w-full lg:w-auto">
            <ActionOverlay 
              isBidMode={isBidMode} 
              setIsBidMode={setIsBidMode} 
              player={PSG_PLAYERS[activePlayerIndex]}
            />
          </div>
        </main>
      </section>

      {/* Gaming and Esports Scrolling Marquee Band */}

      {/* Hero Body Layout Area - Removed spacing */}
      <main className="w-full max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Empty container - no spacing */}
        </div>
      </main>

      {/* Trending Video Showcase Section - No space above */}
      <TrendingVideo />

      {/* Parallax Designer Showcase Section */}
      <DesignerSection onOpenModal={handleOpenModal} />
       <GamingMarquee />

      {/* Dream Team Grid Flip Section */}
      <DreamTeamSection onOpenModal={handleOpenModal} />

      {/* Interactive PSG Player Performance / Stats Carousel */}
      <PSGStatsCarousel />

      {/* Marketing Hero Banner Section */}
      <MarketingHero onOpenModal={handleOpenModal} />

      {/* Brand Growth and Directory Grid */}
      <GrowthGrid onOpenModal={handleOpenModal} />

      {/* Brand Detailed Footer Links */}
      <Footer onOpenModal={handleOpenModal} />

      {/* Universal Dynamic Overlay Modal */}
      <Modal
        type={activeModal}
        isOpen={activeModal !== 'none'}
        onClose={handleCloseModal}
      />

    </div>
  );
}