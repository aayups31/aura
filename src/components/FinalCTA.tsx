import React from 'react';
import { motion } from 'framer-motion';
const CINEMATIC_EASE = [0.16, 1, 0.3, 1];
export function FinalCTA() {
  return (
    <section
      id="finale"
      className="relative py-40 md:py-60 flex items-center justify-center overflow-hidden">
      
      <div className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.8
          }}
          whileInView={{
            opacity: 1,
            scale: 1
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 2.2,
            ease: CINEMATIC_EASE
          }}
          className="absolute w-[800px] md:w-[1200px] h-[800px] md:h-[1200px] bg-aura-amber/12 rounded-full blur-[150px] mix-blend-screen" />
        
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.7
          }}
          whileInView={{
            opacity: 1,
            scale: 1
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 2.4,
            delay: 0.2,
            ease: CINEMATIC_EASE
          }}
          className="absolute w-[500px] md:w-[700px] h-[500px] md:h-[700px] bg-aura-indigo/25 rounded-full blur-[120px] mix-blend-screen translate-y-[30%]" />
        
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        <motion.h2
          initial={{
            opacity: 0,
            y: 50
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 1.4,
            ease: CINEMATIC_EASE
          }}
          className="text-7xl md:text-8xl lg:text-[10rem] font-serif leading-[1.03] mb-12">
          
          <span
            className="inline-block pb-[0.1em] bg-gradient-to-br from-aura-pearl via-aura-amber to-aura-pearl bg-clip-text text-transparent"
            style={{
              filter:
              'drop-shadow(0 0 40px rgba(232, 168, 124, 0.45)) drop-shadow(0 0 80px rgba(232, 168, 124, 0.25))'
            }}>
            Create beyond
          </span>
          <br />
          <span
            className="font-quote inline-block pb-[0.1em] italic bg-gradient-to-tr from-aura-indigo via-aura-amber to-aura-pearl bg-clip-text text-transparent"
            style={{
              filter:
              'drop-shadow(0 0 45px rgba(232, 168, 124, 0.55)) drop-shadow(0 0 90px rgba(61, 44, 95, 0.4))'
            }}>
            templates.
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
            duration: 1.2,
            delay: 0.25,
            ease: CINEMATIC_EASE
          }}
          className="text-lg md:text-xl text-aura-pearl/55 max-w-2xl mx-auto mb-14">
          
          A world where you don&apos;t adapt to the platform. The platform
          adapts to you. Step in, and{' '}
          <span className="font-quote italic text-aura-amber/90 text-[1.08em] leading-none">create</span>.
        </motion.p>

        <motion.div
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
            delay: 0.4,
            ease: CINEMATIC_EASE
          }}>
          
          <button
            className="font-grotesque relative overflow-hidden group px-12 py-5 rounded-full bg-aura-pearl text-aura-black text-lg transition-transform hover:scale-105 active:scale-95"
            style={{
              fontWeight: 600
            }}>
            
            <span className="relative z-10 flex items-center gap-3">
              Step into AURA
              <svg
                width="18"
                height="18"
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
            <div className="absolute inset-0 bg-aura-amber opacity-0 group-hover:opacity-25 transition-opacity duration-500" />
          </button>
        </motion.div>
      </div>
    </section>);

}
