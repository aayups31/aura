import React, { useCallback, useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
const CINEMATIC_EASE = [0.16, 1, 0.3, 1];
const CREATORS = [
{
  name: 'Elena Rostova',
  role: 'Cinematic Editor',
  location: 'Berlin, DE',
  img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop'
},
{
  name: 'Marcus Chen',
  role: 'VFX Artist',
  location: 'London, UK',
  img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&auto=format&fit=crop'
},
{
  name: 'Sarah Jenkins',
  role: 'Digital Artist',
  location: 'New York, US',
  img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=800&auto=format&fit=crop'
},
{
  name: 'David Osei',
  role: 'Creative Developer',
  location: 'Toronto, CA',
  img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=800&auto=format&fit=crop'
},
{
  name: 'Aisha Patel',
  role: 'UI/UX Systems',
  location: 'Remote',
  img: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=800&auto=format&fit=crop'
}];

export function FeaturedCreators() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const updateButtons = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < el.scrollWidth - el.clientWidth - 4);
  }, []);
  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    updateButtons();
    el.addEventListener('scroll', updateButtons, {
      passive: true
    });
    window.addEventListener('resize', updateButtons);
    return () => {
      el.removeEventListener('scroll', updateButtons);
      window.removeEventListener('resize', updateButtons);
    };
  }, [updateButtons]);
  const scrollBy = (dir: 1 | -1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('[data-creator-card]');
    const step = card ? card.offsetWidth + 32 : el.clientWidth * 0.8;
    el.scrollBy({
      left: dir * step,
      behavior: 'smooth'
    });
  };
  return (
    <section id="creators" className="relative py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-14 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div>
          <motion.h2
            initial={{
              opacity: 0,
              y: 30
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 1,
              ease: CINEMATIC_EASE
            }}
            className="text-5xl md:text-7xl font-serif mb-4">
            
            Visionaries{' '}
            <span
              className="italic bg-gradient-to-br from-aura-amber via-aura-pearl to-aura-indigo bg-clip-text text-transparent"
              style={{
                filter: 'drop-shadow(0 0 25px rgba(232, 168, 124, 0.3))'
              }}>
              
              shaping tomorrow.
            </span>
          </motion.h2>
          <motion.p
            initial={{
              opacity: 0,
              y: 20
            }}
            whileInView={{
              opacity: 1,
              y: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 1,
              delay: 0.1,
              ease: CINEMATIC_EASE
            }}
            className="text-lg text-aura-pearl/55 max-w-md">
            
            A glimpse into the artists, designers, and storytellers already
            inside AURA.
          </motion.p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => scrollBy(-1)}
            disabled={!canPrev}
            aria-label="Previous creators"
            className="w-11 h-11 rounded-full glass-panel flex items-center justify-center hover:bg-aura-pearl/10 hover:border-aura-amber/40 transition-all duration-300 disabled:opacity-30 disabled:hover:bg-transparent">
            
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5">
              
              <path
                d="M15 18l-6-6 6-6"
                strokeLinecap="round"
                strokeLinejoin="round" />
              
            </svg>
          </button>
          <button
            onClick={() => scrollBy(1)}
            disabled={!canNext}
            aria-label="Next creators"
            className="w-11 h-11 rounded-full glass-panel flex items-center justify-center hover:bg-aura-pearl/10 hover:border-aura-amber/40 transition-all duration-300 disabled:opacity-30 disabled:hover:bg-transparent">
            
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5">
              
              <path
                d="M9 18l6-6-6-6"
                strokeLinecap="round"
                strokeLinejoin="round" />
              
            </svg>
          </button>
        </div>
      </div>

      {/* Snap-scrolling carousel */}
      <div className="relative">
        {/* Edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-12 md:w-24 bg-gradient-to-r from-aura-black to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-12 md:w-24 bg-gradient-to-l from-aura-black to-transparent z-10" />

        <div
          ref={scrollerRef}
          className="no-scrollbar flex gap-6 md:gap-8 overflow-x-auto snap-x snap-mandatory scroll-smooth px-6 md:px-12 pb-4">
          
          {CREATORS.map((creator, i) =>
          <CreatorCard key={creator.name} creator={creator} index={i} />
          )}
          {/* Trailing spacer so last card can fully snap from the left */}
          <div className="shrink-0 w-2 md:w-6" aria-hidden />
        </div>
      </div>
    </section>);

}
function CreatorCard({
  creator,
  index



}: {creator: (typeof CREATORS)[0];index: number;}) {
  return (
    <motion.div
      data-creator-card
      initial={{
        opacity: 0,
        y: 30
      }}
      whileInView={{
        opacity: 1,
        y: 0
      }}
      viewport={{
        once: true,
        amount: 0.2
      }}
      transition={{
        duration: 0.9,
        delay: index * 0.06,
        ease: CINEMATIC_EASE
      }}
      className="group relative shrink-0 snap-start w-[280px] md:w-[360px] cursor-pointer">
      
      <div className="relative h-[420px] md:h-[480px] rounded-3xl overflow-hidden">
        <div className="absolute inset-0 bg-aura-black/35 z-10 group-hover:bg-transparent transition-colors duration-700" />
        <div className="absolute inset-0 bg-gradient-to-t from-aura-black via-aura-black/30 to-transparent z-20 opacity-85 group-hover:opacity-95 transition-opacity duration-500" />

        <img
          src={creator.img}
          alt={creator.name}
          className="absolute inset-0 w-full h-full object-cover grayscale-[25%] group-hover:grayscale-0 group-hover:scale-[1.04] transition-all duration-1000 ease-out" />
        

        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-7 z-30">
          <p className="text-xs uppercase tracking-[0.25em] text-aura-pearl/55 mb-3">
            {creator.location}
          </p>
          <h3
            className="text-3xl md:text-4xl font-serif leading-none mb-2 bg-gradient-to-br from-aura-pearl to-aura-amber bg-clip-text text-transparent"
            style={{
              filter: 'drop-shadow(0 0 18px rgba(232, 168, 124, 0.25))'
            }}>
            
            {creator.name}
          </h3>
          <p className="text-sm italic text-aura-pearl/70">{creator.role}</p>
        </div>
      </div>
    </motion.div>);

}