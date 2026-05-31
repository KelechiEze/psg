import { motion } from 'motion/react';
import { useRef, useEffect } from 'react';

export default function TrendingVideo() {
  // Video refs for ensuring infinite loop
  const video1Ref = useRef<HTMLVideoElement>(null);
  const video2Ref = useRef<HTMLVideoElement>(null);
  const video3Ref = useRef<HTMLVideoElement>(null);
  const video4Ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Ensure all videos play and loop
    const videos = [video1Ref, video2Ref, video3Ref, video4Ref];
    videos.forEach(videoRef => {
      if (videoRef.current) {
        videoRef.current.play().catch(e => console.log("Video play failed:", e));
      }
    });
  }, []);

  return (
    <section id="trending-video-showcase" className="w-full bg-[#FAF9F5] py-20 border-t border-b border-neutral-100">
      <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 md:px-12 lg:px-16 flex flex-col space-y-16">
        
        {/* Title and Header matching the layout style */}
        <div className="flex flex-col space-y-4">
          <span className="text-neutral-400 font-sans font-bold text-[10px] tracking-[0.25em] uppercase">
            CHAMPIONS ARCHIVE
          </span>
          <h2 className="font-display font-medium text-4xl sm:text-5xl text-neutral-900 leading-[1.1] tracking-[-0.03em]">
            Commemorating UCL 2026
          </h2>
          <p className="font-sans text-neutral-500 text-sm sm:text-[15px] leading-relaxed max-w-xl">
            Relive the absolute magical plays, key strategies, and golden crowning that marked PSG's legendary European campaign.
          </p>
        </div>

        {/* Hero Video Section */}
        <div className="relative aspect-[16/10] md:aspect-[21/9] w-full overflow-hidden group rounded-[2.2rem] shadow-xs bg-neutral-900">
          <video
            ref={video1Ref}
            src="/huj1.mp4"
            className="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-all duration-700 pointer-events-none"
            autoPlay
            loop
            muted
            playsInline
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent flex flex-col justify-center px-8 sm:px-12 md:px-20">
            <span className="text-[11px] font-bold text-white/80 uppercase tracking-[0.3em] mb-4">
              HISTORIC NIGHT IN EUROPE
            </span>
            <h3 className="text-3xl md:text-5xl font-display font-bold text-white italic mb-6">
              THE road to PSG
            </h3>
            <p className="text-white/70 text-xs sm:text-sm max-w-xs mb-8">
              Paris Saint-Germain conquers the continent with an absolute modern tactical football showcase.
            </p>
            <button 
              onClick={() => {
                const event = new CustomEvent('open-modal', { detail: 'course' });
                window.dispatchEvent(event);
              }}
              className="w-fit bg-white hover:bg-neutral-100 text-neutral-900 px-7 py-3 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 shadow-md transform hover:scale-103 active:scale-97 cursor-pointer"
            >
              Watch Highlights
            </button>
          </div>
        </div>

        {/* Grid Video Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {/* Card 1 */}
          <div className="relative aspect-square overflow-hidden group rounded-[2.2rem] shadow-xs bg-neutral-900">
            <video
              ref={video2Ref}
              src="/cid2.mp4"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 pointer-events-none"
              autoPlay
              loop
              muted
              playsInline
            />
            {/* Dark vignette to overlay readable text */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-8 md:p-10 z-10">
               <span className="text-[9px] font-bold text-neutral-300 uppercase tracking-widest block mb-2">Tactical Playbook</span>
               <p className="text-white text-lg md:text-xl font-display font-medium leading-snug">
                 Wing Wizardry:<br />Explosive 1v1 Counterattacking
               </p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="relative aspect-square overflow-hidden group rounded-[2.2rem] shadow-xs bg-neutral-900">
            <video
              ref={video3Ref}
              src="/cid3.mp4"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 pointer-events-none"
              autoPlay
              loop
              muted
              playsInline
            />
            {/* Dark vignette to overlay readable text */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-8 md:p-10 z-10">
               <span className="text-[9px] font-bold text-neutral-300 uppercase tracking-widest block mb-2">Squad mentality</span>
               <p className="text-white text-lg md:text-xl font-display font-medium leading-snug">
                 Pristine Consistency:<br />Organizing Under Extreme Pressure
               </p>
            </div>
          </div>
        </div>

        {/* Custom Design Section with Video */}
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center bg-[#FAF9F5] relative overflow-hidden py-8">
           
           {/* LEFT COLUMN: Text Info */}
           <div className="lg:col-span-5 flex flex-col space-y-6">
              <span className="text-[10px] font-bold text-neutral-400 uppercase tracking-[0.3em]">
                exclusive gold collection
              </span>
              <h3 className="text-4xl md:text-5xl font-display font-bold text-neutral-900 leading-none">
                PSG UCL 2026<br />CHAMPIONS EDITION
              </h3>
              <p className="text-neutral-500 text-sm sm:text-[15px] leading-relaxed max-w-sm">
                Take part in the heritage. Explore high-quality premium supporter materials, official victory banners, and personalized player statistics cards.
              </p>
              <button 
                onClick={() => {
                  const event = new CustomEvent('open-modal', { detail: 'join' });
                  window.dispatchEvent(event);
                }}
                className="w-fit bg-neutral-900 hover:bg-neutral-800 text-white px-7 py-3 rounded-full text-xs font-semibold tracking-wider transition-all duration-300 shadow-xs active:scale-[0.98] cursor-pointer"
              >
                Join Supporter Club
              </button>
           </div>

           {/* RIGHT COLUMN: Interactive Video Frame */}
           <div className="lg:col-span-7 flex items-center justify-center">
              <div className="w-full rounded-[2.2rem] overflow-hidden shadow-xs bg-neutral-900">
                <motion.video
                  ref={video4Ref}
                  initial={{ x: 40, opacity: 0 }}
                  whileInView={{ x: 0, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  src="/huj1.mp4"
                  className="w-full h-auto object-cover opacity-95 pointer-events-none"
                  autoPlay
                  loop
                  muted
                  playsInline
                />
              </div>
           </div>
        </div>

      </div>
    </section>
  );
}