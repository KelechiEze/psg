import React from 'react';
import { motion } from 'motion/react';
import { Mail, Shield, Check, Phone, Globe, Terminal } from 'lucide-react';
import { ModalType } from '../types';

interface FooterProps {
  onOpenModal: (type: ModalType) => void;
}

export default function Footer({ onOpenModal }: FooterProps) {
  return (
    <footer className="w-full bg-neutral-950 text-white pt-16 pb-12 overflow-hidden selection:bg-brand-lavender/40 border-t border-neutral-900">
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16 flex flex-col space-y-12">
        
        {/* Main Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pb-12 border-b border-neutral-900">
          
          {/* Logo Brand Descriptor Column - Col 4 */}
          <div className="md:col-span-4 flex flex-col space-y-4">
            <a href="#" className="flex items-center gap-2 group">
              <img 
                src="https://kelechieze.wordpress.com/wp-content/uploads/2026/05/klogo.webp" 
                alt="PSG Logo"
                referrerPolicy="no-referrer"
                className="h-10 w-auto object-contain transition-transform group-hover:scale-105 duration-200"
              />
              <span className="font-display font-bold text-xl tracking-tight text-white">
                PSG
              </span>
            </a>
            <p className="text-neutral-500 text-xs sm:text-[13px] leading-relaxed font-sans max-w-sm">
              Commemorating our historic 2026 UEFA Champions League triumph. Uniting our loyal global fanbase with technical mastery and pure passion.
            </p>
          </div>

          {/* Column 2: Analytics - Col 2 */}
          <div className="md:col-span-2.5 flex flex-col space-y-4">
            <h5 className="font-display font-semibold text-neutral-300 text-[13px] sm:text-[14px] uppercase tracking-wider">
              Tactics Board
            </h5>
            <ul className="space-y-2.5">
              {['Round of 16', 'Quarter Finals', 'Semi Finals', 'The Grand Finale'].map((item, index) => (
                <li key={index}>
                  <button
                    onClick={() => onOpenModal('course')}
                    className="text-neutral-500 hover:text-white text-xs sm:text-[13px] transition-colors cursor-pointer text-left font-sans"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Email Marketing - Col 2 */}
          <div className="md:col-span-2.5 flex flex-col space-y-4">
            <h5 className="font-display font-semibold text-neutral-300 text-[13px] sm:text-[14px] uppercase tracking-wider">
              Fan Zone
            </h5>
            <ul className="space-y-2.5">
              {['Supporter Club', 'Wallpapers & Kits', 'Match Highlights', 'Victory Parade'].map((item, index) => (
                <li key={index}>
                  <button
                    onClick={() => onOpenModal('admission')}
                    className="text-neutral-500 hover:text-white text-xs sm:text-[13px] transition-colors cursor-pointer text-left font-sans"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Ad Campaigns - Col 3 */}
          <div className="md:col-span-3 flex flex-col space-y-4">
            <h5 className="font-display font-semibold text-neutral-300 text-[13px] sm:text-[14px] uppercase tracking-wider">
              Official Merch
            </h5>
            <p className="text-neutral-500 text-xs leading-relaxed font-sans max-w-xs">
              Get the limited-edition UCL 2026 champions jersey with golden player numbering.
            </p>
            <div className="pt-2">
              <button
                id="footer-contact-cta"
                onClick={() => onOpenModal('contact')}
                className="px-5 py-2.5 bg-[#FF6B4A] hover:bg-orange-600 text-white rounded-full font-sans font-semibold text-xs tracking-wide transition-all uppercase cursor-pointer"
              >
                Inquire Order
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Symmetrical Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6 pt-2">
          
          {/* Copyright Slogan */}
          <div className="flex items-center gap-3 text-neutral-500 text-xs font-medium">
            <span>&copy; {new Date().getFullYear()} Paris Saint-Germain. All rights reserved.</span>
            <span className="hidden sm:inline text-neutral-700">|</span>
            <button onClick={() => onOpenModal('about')} className="hover:text-neutral-300 transition-colors">
              Terms &amp; Victory Timeline
            </button>
          </div>

          {/* Small Symmetrical Circles & Socials */}
          <div className="flex items-center gap-4 text-neutral-400">
            {/* Symmetrical Phone & Globe */}
            <a href="tel:+1234567890" className="p-2 bg-neutral-900 hover:bg-neutral-800 rounded-full hover:text-white transition-colors" title="Call Sales">
              <Phone className="w-4 h-4" />
            </a>
            <a href="#" onClick={(e) => { e.preventDefault(); onOpenModal('about'); }} className="p-2 bg-neutral-900 hover:bg-neutral-800 rounded-full hover:text-white transition-colors" title="Global Coverage">
              <Globe className="w-4 h-4" />
            </a>
            <a href="#" onClick={(e) => { e.preventDefault(); onOpenModal('tutor'); }} className="p-2 bg-neutral-900 hover:bg-neutral-800 rounded-full hover:text-white transition-colors" title="Support Portal">
              <Terminal className="w-4 h-4" />
            </a>
          </div>

        </div>

      </div>
    </footer>
  );
}
