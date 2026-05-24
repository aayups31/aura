import React from 'react';
import { motion } from 'framer-motion';
const CINEMATIC_EASE = [0.16, 1, 0.3, 1];
const TALENT_CATEGORIES = [
{
  label: 'Brands',
  desc: 'Build a distinct visual identity that lives across every touchpoint — built by people who care about the bar.'
},
{
  label: 'Startups',
  desc: 'Move from vision to launch with founders who understand product storytelling, motion, and visual restraint.'
},
{
  label: 'Agencies',
  desc: 'Extend your team with specialists ready to plug into demanding workflows without losing creative voice.'
},
{
  label: 'Studios & Founders',
  desc: 'Find collaborators who can hold the bar — from concept to final frame, from pitch deck to premiere.'
}];

const STATS = [
{
  value: 'Vetted',
  label: 'Hand-curated talent network'
},
{
  value: 'Global',
  label: 'Creators across 40+ countries'
},
{
  value: 'Direct',
  label: 'No middlemen, no gatekeepers'
}];

export function ForClients() {
  return (
    <section
      id="clients"
      className="relative py-40 px-6 md:px-12 max-w-7xl mx-auto border-t border-aura-pearl/5 mt-20 overflow-hidden">
      
      <div className="absolute inset-0 pointer-events-none -z-10">
        <div className="absolute top-1/4 right-0 w-[700px] h-[700px] bg-aura-amber/8 rounded-full blur-[150px] mix-blend-screen" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-aura-indigo/15 rounded-full blur-[140px] mix-blend-screen" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-24">
        <div className="order-2 lg:order-1 relative">
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.92
            }}
            whileInView={{
              opacity: 1,
              scale: 1
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 1.2,
              ease: CINEMATIC_EASE
            }}
            className="aspect-square md:aspect-[4/3] rounded-3xl overflow-hidden glass-panel p-2 relative">
            
            <div className="w-full h-full rounded-2xl overflow-hidden relative">
              <div className="absolute inset-0 bg-aura-amber/15 mix-blend-overlay z-10" />
              <div className="absolute inset-0 bg-gradient-to-t from-aura-black/60 via-transparent to-transparent z-10" />
              <img
                src="https://images.unsplash.com/photo-1561070791-2526d30994b5?q=80&w=1000&auto=format&fit=crop"
                alt="Creative studio environment"
                className="w-full h-full object-cover grayscale-[20%] contrast-125" />
              
            </div>
          </motion.div>
        </div>

        <div className="order-1 lg:order-2">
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
            className="text-4xl md:text-6xl font-serif leading-tight mb-8">
            
            For the ones building{' '}
            <span
              className="italic bg-gradient-to-br from-aura-amber via-aura-pearl to-aura-indigo bg-clip-text text-transparent"
              style={{
                filter: 'drop-shadow(0 0 25px rgba(232, 168, 124, 0.3))'
              }}>
              
              worlds of their own.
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
              delay: 0.15,
              ease: CINEMATIC_EASE
            }}
            className="text-lg text-aura-pearl/65 mb-6 leading-relaxed">
            
            Creative work shapes how ideas are perceived. Whether you&apos;re
            launching a brand, scaling a studio, or telling a story that needs
            to land — AURA is the single destination to discover creators who
            can bring it to life.
          </motion.p>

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
              delay: 0.25,
              ease: CINEMATIC_EASE
            }}
            className="text-base text-aura-pearl/50 mb-10 leading-relaxed">
            
            From cinematic editors and VFX artists to product designers and
            creative developers — discover talent that meets your standard of
            craft, directly.
          </motion.p>

          <motion.button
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
              delay: 0.35,
              ease: CINEMATIC_EASE
            }}
            className="group relative overflow-hidden px-8 py-4 rounded-full bg-aura-pearl text-aura-black font-medium transition-transform hover:scale-105 active:scale-95">
            
            <span className="relative z-10 flex items-center gap-2">
              Hire on AURA
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2">
                
                <path
                  d="M5 12h14M12 5l7 7-7 7"
                  strokeLinecap="round"
                  strokeLinejoin="round" />
                
              </svg>
            </span>
          </motion.button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-aura-pearl/5 rounded-3xl overflow-hidden glass-panel">
        {TALENT_CATEGORIES.map((cat, i) =>
        <motion.div
          key={cat.label}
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
            duration: 0.9,
            delay: i * 0.1,
            ease: CINEMATIC_EASE
          }}
          className="group relative p-10 bg-aura-black/60 hover:bg-aura-black/40 transition-colors duration-500">
          
            <div className="flex items-center gap-4 mb-3">
              <div className="w-1.5 h-1.5 rounded-full bg-aura-amber shadow-[0_0_12px_rgba(232,168,124,0.8)]" />
              <h3
              className="text-[2rem] md:text-[2.35rem] font-subtle-serif bg-gradient-to-br from-aura-pearl to-aura-amber/80 bg-clip-text text-transparent"
              style={{
                filter: 'drop-shadow(0 0 15px rgba(232, 168, 124, 0.15))'
              }}>
              
                {cat.label}
              </h3>
            </div>
            <p className="text-aura-pearl/55 leading-relaxed pl-5 max-w-md">
              {cat.desc}
            </p>
          </motion.div>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        {STATS.map((stat, i) =>
        <motion.div
          key={stat.value}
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
            duration: 0.9,
            delay: 0.2 + i * 0.1,
            ease: CINEMATIC_EASE
          }}
          className="text-center flex flex-col items-center">
          
            <p
            className="font-subtle-serif text-[3.25rem] md:text-[4.2rem] mb-2 bg-gradient-to-r from-aura-amber to-aura-pearl bg-clip-text text-transparent"
            style={{
              filter: 'drop-shadow(0 0 20px rgba(232, 168, 124, 0.3))'
            }}>
            
              {stat.value}
            </p>
            <p className="text-sm text-aura-pearl/50 tracking-wide">
              {stat.label}
            </p>
          </motion.div>
        )}
      </div>
    </section>);

}
