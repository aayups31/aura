import React, { useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MotionIcon,
  DesignIcon,
  PhotographyIcon,
  ArtIcon,
  WebIcon,
  UIUXIcon } from
'./icons';
const CINEMATIC_EASE = [0.16, 1, 0.3, 1];
const WORLDS = [
{
  id: 'motion',
  title: 'Motion',
  icon: MotionIcon,
  specialties: ['Video Editing', 'VFX', 'Motion Graphics', 'Cinematics'],
  tagline: 'Time, space, and rhythm.',
  quote: 'The cut is where meaning is made.',
  img: 'https://images.unsplash.com/photo-1500051638674-ff996a0ec29e?q=80&w=1600&auto=format&fit=crop'
},
{
  id: 'design',
  title: 'Design',
  icon: DesignIcon,
  specialties: ['Graphic Design', 'Branding', 'Posters', 'Creative Assets'],
  tagline: 'Visual systems and identity.',
  quote: 'Design is how it feels before you read it.',
  img: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=1600&auto=format&fit=crop'
},
{
  id: 'photography',
  title: 'Photography',
  icon: PhotographyIcon,
  specialties: ['Portrait', 'Automotive', 'Fashion', 'Cinematic'],
  tagline: 'Capturing light and truth.',
  quote: 'Every frame is a small act of remembering.',
  img: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?q=80&w=1600&auto=format&fit=crop'
},
{
  id: 'art',
  title: 'Art',
  icon: ArtIcon,
  specialties: ['Digital Art', 'Illustration', 'Concept Art'],
  tagline: 'Imagination made visible.',
  quote: 'A blank page is the only honest beginning.',
  img: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?q=80&w=1600&auto=format&fit=crop'
},
{
  id: 'web',
  title: 'Web',
  icon: WebIcon,
  specialties: ['Creative Dev', 'Interactive', 'Experimental', 'WebGL'],
  tagline: 'Code as a creative medium.',
  quote: 'Build worlds that respond to a touch.',
  img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1600&auto=format&fit=crop'
},
{
  id: 'uiux',
  title: 'UI/UX',
  icon: UIUXIcon,
  specialties: ['Product Design', 'Systems', 'User Experience'],
  tagline: 'Designing human interaction.',
  quote: 'Good interfaces disappear into the experience.',
  img: 'https://images.unsplash.com/photo-1559028012-481c04fa702d?q=80&w=1600&auto=format&fit=crop'
}];

export function CreativeWorlds() {
  const [active, setActive] = useState(0);
  const world = WORLDS[active];
  const Icon = world.icon;
  const total = WORLDS.length;
  const next = useCallback(() => setActive((i) => (i + 1) % total), [total]);
  const prev = useCallback(
    () => setActive((i) => (i - 1 + total) % total),
    [total]
  );

  return (
    <section id="worlds" className="relative py-24 md:py-32 overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 mb-14">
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
            once: true,
            margin: '-100px'
          }}
          transition={{
            duration: 1,
            ease: CINEMATIC_EASE
          }}
          className="text-5xl md:text-7xl font-serif">
          
          Explore where{' '}
          <span className="creativity-phrase">creativity</span>{' '}
          bends reality.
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
            once: true,
            margin: '-100px'
          }}
          transition={{
            duration: 1,
            delay: 0.2,
            ease: CINEMATIC_EASE
          }}
          className="mt-6 text-lg text-aura-pearl/55 max-w-xl">
          
          Across disciplines and mediums. Infinite directions. Step into the
          universe that calls to you.
        </motion.p>
      </div>

      {/* Cinematic 16:9 viewer with side-arrow controls */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <div className="relative">
          {/* Left arrow — overlaid on card edge */}
          <button
            onClick={prev}
            aria-label="Previous world"
            className="absolute z-30 left-2 md:-left-5 top-1/2 -translate-y-1/2 w-11 h-11 md:w-14 md:h-14 rounded-full glass-panel flex items-center justify-center hover:bg-aura-pearl/15 hover:border-aura-amber/40 transition-all duration-300">
            
            <svg
              width="18"
              height="18"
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

          {/* Right arrow — overlaid on card edge */}
          <button
            onClick={next}
            aria-label="Next world"
            className="absolute z-30 right-2 md:-right-5 top-1/2 -translate-y-1/2 w-11 h-11 md:w-14 md:h-14 rounded-full glass-panel flex items-center justify-center hover:bg-aura-pearl/15 hover:border-aura-amber/40 transition-all duration-300">
            
            <svg
              width="18"
              height="18"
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

          <div className="relative rounded-3xl overflow-hidden glass-panel">
            <div className="relative aspect-[16/9] overflow-hidden">
              <AnimatePresence mode="sync">
                <motion.img
                  key={world.img}
                  src={world.img}
                  alt={`${world.title} cinematic still`}
                  initial={{
                    opacity: 0,
                    scale: 1.08
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1
                  }}
                  exit={{
                    opacity: 0,
                    scale: 1.04
                  }}
                  transition={{
                    duration: 1.4,
                    ease: CINEMATIC_EASE
                  }}
                  className="absolute inset-0 w-full h-full object-cover grayscale-[40%] contrast-110" />
                
              </AnimatePresence>

              <div className="absolute inset-0 bg-gradient-to-tr from-aura-indigo/40 via-transparent to-aura-amber/20 mix-blend-overlay" />
              <div className="absolute inset-0 bg-gradient-to-t from-aura-black via-aura-black/40 to-aura-black/30" />
              <div className="absolute inset-0 crt-overlay pointer-events-none" />

              <div className="relative z-10 h-full flex flex-col justify-between p-6 md:p-12">
                <div className="flex items-start justify-between">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={world.id + '-icon'}
                      initial={{
                        opacity: 0,
                        y: -10
                      }}
                      animate={{
                        opacity: 1,
                        y: 0
                      }}
                      exit={{
                        opacity: 0,
                        y: -10
                      }}
                      transition={{
                        duration: 0.8,
                        ease: CINEMATIC_EASE
                      }}
                      className="p-3 rounded-2xl glass-panel">
                      
                      <Icon className="w-7 h-7 md:w-9 md:h-9 text-aura-amber" />
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="max-w-2xl">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={world.id + '-body'}
                      initial={{
                        opacity: 0,
                        y: 20
                      }}
                      animate={{
                        opacity: 1,
                        y: 0
                      }}
                      exit={{
                        opacity: 0,
                        y: -20
                      }}
                      transition={{
                        duration: 1,
                        ease: CINEMATIC_EASE
                      }}>
                      
                      <h3
                        className="text-5xl md:text-7xl lg:text-8xl font-serif leading-none mb-4 bg-gradient-to-br from-aura-pearl via-aura-amber to-aura-pearl/70 bg-clip-text text-transparent"
                        style={{
                          filter:
                          'drop-shadow(0 0 25px rgba(232, 168, 124, 0.35))'
                        }}>
                        
                        {world.title}
                      </h3>
                      <p className="font-serif italic text-lg md:text-2xl text-aura-pearl/85 max-w-xl mb-3">
                        &ldquo;{world.quote}&rdquo;
                      </p>
                      <p className="text-sm text-aura-pearl/55 mb-6">
                        {world.tagline}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {world.specialties.map((spec) =>
                        <span
                          key={spec}
                          className="text-xs px-3 py-1.5 rounded-full border border-aura-pearl/15 bg-aura-black/40 text-aura-pearl/70">
                          
                            {spec}
                          </span>
                        )}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>

          {/* Simple dot indicators — manual click only */}
          <div className="mt-8 flex items-center justify-center gap-3">
            {WORLDS.map((w, i) =>
            <button
              key={w.id}
              onClick={() => setActive(i)}
              aria-label={`Go to ${w.title}`}
              className="group flex flex-col items-center gap-2">
              
                <div
                className={`h-[2px] w-10 rounded-full transition-all duration-500 ${i === active ? 'bg-aura-amber shadow-[0_0_10px_rgba(232,168,124,0.6)]' : 'bg-aura-pearl/15 group-hover:bg-aura-pearl/40'}`} />
              
                <span
                className={`text-[10px] uppercase tracking-[0.2em] transition-colors duration-300 ${i === active ? 'text-aura-pearl' : 'text-aura-pearl/30 group-hover:text-aura-pearl/60'}`}>
                
                  {w.title}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>);

}
