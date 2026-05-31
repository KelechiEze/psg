import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle, Sparkles, BookOpen, Users, DollarSign, Award, Send, ChevronRight, GraduationCap } from 'lucide-react';
import { ModalType } from '../types';

interface ModalProps {
  type: ModalType;
  isOpen: boolean;
  onClose: () => void;
}

export default function Modal({ type, isOpen, onClose }: ModalProps) {
  // ESC key listener to close modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Handle forms
  const [formState, setFormState] = useState({ name: '', email: '', message: '', course: 'design' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Reset form when modal changes
  useEffect(() => {
    if (isOpen) {
      setFormState({ name: '', email: '', message: '', course: 'design' });
      setIsSuccess(false);
      setIsSubmitting(false);
    }
  }, [isOpen, type]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formState.name || !formState.email) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1200);
  };

  if (!isOpen || type === 'none') return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop overlay */}
        <motion.div
          id="modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.4 }}
          exit={{ opacity: 0 }}
          onClick={(e) => {
            if ((e.target as HTMLElement).id === 'modal-backdrop') {
              onClose();
            }
          }}
          className="absolute inset-0 bg-neutral-900/60 backdrop-blur-xs"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 15 }}
          transition={{ type: 'spring', duration: 0.4, bounce: 0.15 }}
          className="relative bg-white rounded-[2rem] shadow-2xl w-full max-w-lg z-10 overflow-hidden border border-neutral-100 flex flex-col max-h-[85vh]"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-8 py-6 border-b border-neutral-100">
            <h3 className="font-display font-semibold text-xl text-neutral-900 capitalize flex items-center gap-2">
              {type === 'join' && <Sparkles className="w-6 h-6 text-[#0052B4] animate-pulse" />}
              {type === 'contact' && <Send className="w-5 h-5 text-[#0052B4]" />}
              {type === 'course' && <BookOpen className="w-6 h-6 text-[#0052B4]" />}
              {type === 'pricing' && <DollarSign className="w-6 h-6 text-[#0052B4]" />}
              {type === 'tutor' && <Users className="w-6 h-6 text-[#0052B4]" />}
              {type === 'admission' && <GraduationCap className="w-6 h-6 text-[#0052B4]" />}
              {type === 'about' && <Award className="w-6 h-6 text-[#0052B4]" />}
              {type === 'join' && 'Join the Supporter Club'}
              {type === 'contact' && 'Inquire Orders / Support'}
              {type === 'course' && 'Munich 2026 Finals Road'}
              {type === 'pricing' && 'Supporter Membership Tiers'}
              {type === 'tutor' && 'Victory Squad MVP Stats'}
              {type === 'admission' && 'Final Championship Timeline'}
              {type === 'about' && 'UCL 2026 Golden Cup Journey'}
              {type === 'more' && 'PSG 2026 Campaign Info'}
            </h3>
            <button
              id="close-modal-btn"
              onClick={onClose}
              className="p-2 rounded-full hover:bg-neutral-50 text-neutral-400 hover:text-neutral-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Modal Scroll Container */}
          <div className="p-8 overflow-y-auto flex-1 text-neutral-600 space-y-6">
            
            {/* JOIN THE CLASS MODAL */}
            {type === 'join' && (
              <div id="join-class-panel">
                {isSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8 space-y-4"
                  >
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-50 rounded-full text-emerald-500 mb-2">
                      <CheckCircle className="w-10 h-10" />
                    </div>
                    <h4 className="font-display font-semibold text-2xl text-neutral-900">Successfully Joined!</h4>
                    <p className="text-neutral-500 max-w-sm mx-auto">
                      Thank you for joining the PSG Champions Club, <span className="font-medium text-neutral-800">{formState.name}</span>! We just sent an email to <span className="font-medium text-neutral-800">{formState.email}</span> with your exclusive digital victory badge, official wallpapers, and premium community links.
                    </p>
                    <button
                      id="success-join-close"
                      onClick={onClose}
                      className="mt-6 px-6 py-2.5 bg-neutral-900 hover:bg-neutral-800 text-white font-medium rounded-full transition-all"
                    >
                      Awesome!
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <p className="text-sm text-neutral-500">
                      Become an official member of the Paris Saint-Germain fan club. Select your desired supporter tier and fill in your details.
                    </p>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">Your Name</label>
                      <input
                        type="text"
                        required
                        placeholder="John Doe"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 outline-none focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">Email Address</label>
                      <input
                        type="email"
                        required
                        placeholder="john@example.com"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 outline-none focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">Supporter Tier</label>
                      <select
                        value={formState.course}
                        onChange={(e) => setFormState({ ...formState, course: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 outline-none focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900 transition-all bg-white"
                      >
                        <option value="standard">Standard Fan Base</option>
                        <option value=" ultras">Official Ultras Union</option>
                        <option value="vip">Golden VIP Member</option>
                        <option value="sponsor">Youth Academy Sponsor</option>
                      </select>
                    </div>
                    <button
                      id="join-submit-btn"
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full mt-6 py-3.5 bg-neutral-900 hover:bg-neutral-800 text-white rounded-full font-medium transition-colors shadow-sm cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Securing membership...
                        </>
                      ) : (
                        'Join Official Support Club'
                      )}
                    </button>
                  </form>
                )}
              </div>
            )}

            {/* CONTACT MODAL */}
            {type === 'contact' && (
              <div id="contact-panel">
                {isSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center py-8 space-y-4"
                  >
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-emerald-50 rounded-full text-emerald-500 mb-2">
                      <CheckCircle className="w-10 h-10" />
                    </div>
                    <h4 className="font-display font-semibold text-2xl text-neutral-900">Message Received!</h4>
                    <p className="text-neutral-500 max-w-sm mx-auto">
                      Thanks, <span className="font-medium text-neutral-800">{formState.name}</span>. Our club operations coordinator will reach out to you at <span className="font-medium text-neutral-800">{formState.email}</span> within the next 24 business hours.
                    </p>
                    <button
                      id="success-contact-close"
                      onClick={onClose}
                      className="mt-6 px-6 py-2.5 bg-neutral-900 hover:bg-neutral-800 text-white font-medium rounded-full transition-all"
                    >
                      Done
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <p className="text-sm text-neutral-500">
                      Have questions about tickets, official merchandise, tour dates, or academy plans? Leave us a line and we will get back to you shortly.
                    </p>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">Full Name</label>
                      <input
                        type="text"
                        required
                        placeholder="Sarah Connor"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 outline-none focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">Email Address</label>
                      <input
                        type="email"
                        required
                        placeholder="sarah@corp.com"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 outline-none focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900 transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">Message</label>
                      <textarea
                        required
                        rows={4}
                        placeholder="Specify how we can help you..."
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border border-neutral-200 outline-none focus:border-neutral-900 focus:ring-1 focus:ring-neutral-900 transition-all resize-none"
                      />
                    </div>
                    <button
                      id="contact-submit-btn"
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full mt-6 py-3.5 bg-neutral-900 hover:bg-neutral-800 text-white rounded-full font-medium transition-colors shadow-sm cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
                    >
                      {isSubmitting ? (
                        <>
                          <svg className="animate-spin h-5 w-5 text-white" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                          </svg>
                          Sending...
                        </>
                      ) : (
                        'Submit Inquiry'
                      )}
                    </button>
                  </form>
                )}
              </div>
            )}

            {/* COURSE CATALOG MODAL */}
            {type === 'course' && (
              <div id="course-panel" className="space-y-6">
                <p className="text-sm text-neutral-500">
                  Explore Paris Saint-Germain's spectacular roadmap through each knockout stage leading up to the 2026 UEFA Champions League pinnacle.
                </p>
                <div className="space-y-4">
                  {[
                    { title: 'Group Stage Supremacy & Mid-Block Drills', duration: '6 Matches', level: 'Undefeated Top Seed', track: 'Europe' },
                    { title: 'Quarter-Finals Masterclass vs Real Madrid', duration: '2 Legs', level: 'Aggregate Win 4-3', track: 'Tactical' },
                    { title: 'Semi-Final Thriller & Aggressive Comeback', duration: '2 Legs', level: 'Aggregate Win 3-1', track: 'Resilience' },
                    { title: 'The Grand Finale in Munich (PSG 3 - 2 Chelsea)', duration: 'Cup Day', level: '90 Min Crowning Glory', track: 'Golden Cup' }
                  ].map((course, index) => (
                    <div
                      key={index}
                      className="p-5 border border-neutral-100 rounded-2xl hover:border-neutral-900/40 hover:bg-neutral-50/50 transition-all flex justify-between items-center group cursor-pointer"
                    >
                      <div>
                        <span className="text-[10px] font-semibold tracking-wider uppercase px-2.5 py-1 bg-blue-50 text-blue-800 rounded-full">
                          {course.track}
                        </span>
                        <h5 className="font-display font-medium text-neutral-800 text-base mt-2 group-hover:text-blue-600 transition-colors">
                          {course.title}
                        </h5>
                        <p className="text-xs text-neutral-400 mt-1">
                          {course.duration} &bull; {course.level}
                        </p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-neutral-300 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* PRICING MODAL */}
            {type === 'pricing' && (
              <div id="pricing-panel" className="space-y-6">
                <p className="text-sm text-neutral-500">
                  Select your support tier to unlock premium, collector-edition club benefits. Secure checkout with digital membership keys.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-6 border border-neutral-200 rounded-2xl flex flex-col justify-between">
                    <div>
                      <h4 className="font-display font-medium text-neutral-800 text-lg">Standard Fan Base</h4>
                      <p className="text-xs text-neutral-400 mt-1">Ideal for remote global supporters</p>
                      <div className="my-4 font-display font-bold text-3xl text-neutral-900">$0<span className="text-sm font-normal text-neutral-400">/mo</span></div>
                      <ul className="text-xs text-neutral-500 space-y-2 mt-4">
                        <li>&bull; Access to victory match replays</li>
                        <li>&bull; Commemorative phone wallpapers</li>
                        <li>&bull; Supporter community forum logs</li>
                      </ul>
                    </div>
                  </div>
                  <div className="p-6 border-2 border-[#0052B4] rounded-2xl flex flex-col justify-between bg-neutral-50/55 relative">
                    <span className="absolute -top-3 right-4 text-[9px] font-semibold tracking-wider uppercase px-2.5 py-1 bg-[#0052B4] text-white rounded-full">
                      POPULAR
                    </span>
                    <div>
                      <h4 className="font-display font-semibold text-neutral-800 text-lg">Official Ultras Union</h4>
                      <p className="text-xs text-[#0052B4] font-medium mt-1">High-priority fan package</p>
                      <div className="my-4 font-display font-bold text-3xl text-neutral-900">$19<span className="text-sm font-normal text-neutral-400">/mo</span></div>
                      <ul className="text-xs text-neutral-600 space-y-2 mt-4">
                        <li>&bull; Priority 2026/27 ticket pre-sale</li>
                        <li>&bull; 15% discount code on official store</li>
                        <li>&bull; Signed players digital gallery keys</li>
                        <li>&bull; Registered supporters badge card</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* TUTORS MODAL */}
            {type === 'tutor' && (
              <div id="tutors-panel" className="space-y-6">
                <p className="text-sm text-neutral-500">
                  Meet the key superstars who maintained spectacular physical endurance and tactical consistency during our UCL 2026 run.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { name: 'Vitinha Chang', role: 'UEFA MVP Controller', company: 'Midfield Maestro' },
                    { name: 'Ousmane Dembélé', role: 'Wing Wizard', company: 'PSG Attack Lead' },
                    { name: 'Marquinhos', role: 'Team Captain', company: 'Defensive Anchor' },
                    { name: 'G. Donnarumma', role: 'Golden Glove Winner', company: 'Goalkeeper Wall' }
                  ].map((t, idx) => (
                    <div key={idx} className="p-4 border border-neutral-100 rounded-2xl flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-blue-50 text-blue-800 flex items-center justify-center font-display font-bold text-sm">
                        {t.name.split(' ').map(n=>n[0]).join('')}
                      </div>
                      <div>
                        <h5 className="font-display font-medium text-neutral-800 text-sm leading-snug">{t.name}</h5>
                        <p className="text-[11px] text-neutral-400 font-medium">{t.role}</p>
                        <p className="text-[10px] text-blue-600 font-semibold uppercase mt-0.5">{t.company}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ADMISSION GUIDE */}
            {type === 'admission' && (
              <div id="admission-panel" className="space-y-5">
                <p className="text-sm text-neutral-500">
                  Review the sequential milestone achievements of the 2026 Paris Saint-Germain tactical crown.
                </p>
                <ol className="space-y-4">
                  {[
                    { step: '01', title: 'Group Stage Domination', desc: 'Slaying defensive lines inside the group of death to establish high goal-scoring records.' },
                    { step: '02', title: 'Knockout Stage Resilience', desc: 'Adapting to demanding system counterpress tactics over high stakes extra-times.' },
                    { step: '03', title: 'The Munich Triumph', desc: 'Lifting the golden trophy on May 31, 2026, creating legendary heritage.' }
                  ].map((s, idx) => (
                    <li key={idx} className="flex gap-4 p-4 border border-neutral-100 rounded-2xl">
                      <span className="font-display font-bold text-2xl text-blue-600 leading-none">{s.step}</span>
                      <div>
                        <h5 className="font-display font-semibold text-neutral-800 text-sm">{s.title}</h5>
                        <p className="text-xs text-neutral-400 mt-1 leading-normal">{s.desc}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {/* ABOUT CORESTACK */}
            {type === 'about' && (
              <div id="about-panel" className="space-y-5">
                <p className="text-sm leading-relaxed text-neutral-500">
                  PSG's Champions League triumph of 2026 marks the absolute culmination of stellar tactical systems, team resilience, and unmatched loyalty from supporters in Paris and around the globe.
                </p>
                <p className="text-sm leading-relaxed text-neutral-500">
                  Instead of relying solely on individual moments, Head Coach Luis Enrique built a collective engine that controlled match tempos in Munich to capture the golden trophy in spectacular fashion.
                </p>
                <div className="grid grid-cols-3 gap-3 border-t border-b border-neutral-100 py-6 text-center mt-6">
                  <div>
                    <div className="font-display font-bold text-2xl text-neutral-900">28</div>
                    <div className="text-[9px] font-semibold text-neutral-400 uppercase tracking-widest mt-1">Goals Scored</div>
                  </div>
                  <div>
                    <div className="font-display font-bold text-2xl text-neutral-900">6</div>
                    <div className="text-[9px] font-semibold text-neutral-400 uppercase tracking-widest mt-1">Clean Sheets</div>
                  </div>
                  <div>
                    <div className="font-display font-bold text-2xl text-neutral-900">100%</div>
                    <div className="text-[9px] font-semibold text-neutral-400 uppercase tracking-widest mt-1">Our Passion</div>
                  </div>
                </div>
              </div>
            )}

            {/* LEARN MORE MODAL */}
            {type === 'more' && (
              <div id="more-panel" className="space-y-5">
                <h4 className="font-display font-semibold text-lg text-neutral-800">UCL 2026 Campaign Victory</h4>
                <p className="text-sm leading-relaxed text-neutral-500">
                  Relive every major game-winning play, tactical setup, and victory interview from our historic 2026 European run.
                </p>
                <ul className="space-y-3 mt-4 text-xs text-neutral-600">
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                    <span><strong>Impeccable Transitions</strong>: Quick transition charts outlining how Luis Enrique transformed counter-pressing rules.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                    <span><strong>Goalkeeper Golden Glove</strong>: Access stats showing Donnarumma's penalty shot blocks and defensive organizing.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 shrink-0" />
                    <span><strong>Commemorative Supporter Tokens</strong>: Official verified fan credentials to hold as digital souvenirs.</span>
                  </li>
                </ul>
                <div className="pt-4">
                  <button
                    id="more-pricing-redirect-btn"
                    onClick={() => {
                      onClose();
                      // Timeout to let close animate smoothly before showing join modal
                      setTimeout(() => {
                        window.dispatchEvent(new CustomEvent('open-modal', { detail: 'pricing' }));
                      }, 200);
                    }}
                    className="w-full text-center py-3 border border-blue-600 border-dashed text-blue-600 font-semibold rounded-2xl hover:bg-neutral-50 transition-colors"
                  >
                    View Supporter Tiers
                  </button>
                </div>
              </div>
            )}

          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
