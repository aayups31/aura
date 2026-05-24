import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
const CINEMATIC_EASE = [0.16, 1, 0.3, 1];
export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  });
  const yBg = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacityBg = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const yText = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-12 pb-8">
      
      {/* Atmospheric Background */}
      <motion.div
        style={{
          y: yBg,
          opacity: opacityBg
        }}
        className="absolute inset-0 z-0 pointer-events-none flex items-center justify-center">
        
        <div className="absolute w-[800px] h-[800px] bg-aura-amber/12 rounded-full blur-[120px] mix-blend-screen translate-x-[-20%] translate-y-[-10%]" />
        <div className="absolute w-[600px] h-[600px] bg-aura-indigo/25 rounded-full blur-[100px] mix-blend-screen translate-x-[30%] translate-y-[20%]" />
        <div className="absolute w-[400px] h-[400px] bg-aura-amber/8 rounded-full blur-[80px] mix-blend-screen translate-y-[40%]" />
      </motion.div>

      {/* Main Content */}
      <motion.p
        initial={{
          opacity: 0,
          y: 12
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          duration: 1.1,
          delay: 0.15,
          ease: CINEMATIC_EASE
        }}
        className="absolute top-24 md:top-28 left-0 right-0 z-20 text-center text-[10px] md:text-xs tracking-[0.32em] uppercase text-aura-pearl/58">
        Concept landing page for market research
      </motion.p>

      <motion.div
        style={{
          y: yText
        }}
        className="relative z-10 w-full max-w-none mx-auto px-6 flex flex-col items-center text-center">
        <h1 className="font-serif text-balance leading-[0.7] text-center">
          <span className="hero-human-fade relative z-10 block mb-[-1.02em] text-[clamp(3.05rem,8.8vw,8.2rem)] bg-gradient-to-br from-aura-pearl via-aura-pearl/95 to-aura-pearl/80 bg-clip-text text-transparent">
            Human
          </span>
          <span className="relative z-20 block mt-[-0.46em] text-[clamp(8rem,26vw,24rem)]">
            <CreativityWord delay={0.42} />
          </span>
          <span
            className="hero-deserve-fade relative z-10 block mt-[-2.2em] pb-[0.16em] -mb-[0.16em] leading-[1.04] text-[clamp(1.95rem,5.1vw,4.8rem)] tracking-tight bg-gradient-to-r from-aura-pearl via-aura-pearl/95 to-aura-amber/95 bg-clip-text text-transparent"
            style={{
              filter: 'drop-shadow(0 0 16px rgba(242, 239, 233, 0.2))'
            }}>
            deserves more than a profile
          </span>
        </h1>

      </motion.div>

      <motion.p
        initial={{
          opacity: 0,
          y: 10
        }}
        animate={{
          opacity: 1,
          y: 0
        }}
        transition={{
          duration: 1.4,
          delay: 1.8,
          ease: CINEMATIC_EASE
        }}
        className="absolute bottom-10 md:bottom-12 left-0 right-0 z-20 font-sans text-center text-sm md:text-base tracking-[0.25em] uppercase text-aura-pearl/74">
        
        A world for those who refuse to be a template
      </motion.p>

    </section>);

}
function CreativityWord({ delay = 0 }: {delay?: number;}) {
  return (
    <span
      className="hero-creativity-shell relative inline-block align-bottom overflow-visible pb-[0.2em] -mb-[0.08em]"
      data-text="creativity">
      <motion.span
        initial={{
          y: '108%',
          opacity: 0,
          rotate: 2
        }}
        animate={{
          y: 0,
          opacity: 1,
          rotate: 0
        }}
        transition={{
          duration: 1.4,
          delay,
          ease: CINEMATIC_EASE
        }}
        className="hero-creativity-word font-serif inline-block tracking-[0.02em] bg-gradient-to-br from-aura-amber via-aura-pearl to-aura-amber bg-clip-text text-transparent"
        style={{
          filter:
          'drop-shadow(0 0 35px rgba(232, 168, 124, 0.5)) drop-shadow(0 0 70px rgba(232, 168, 124, 0.2))'
        }}>
        creativity
      </motion.span>
    </span>);

}
