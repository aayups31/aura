import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
const CINEMATIC_EASE = [0.16, 1, 0.3, 1];
const PILLARS = [
{
  title: 'Cinematic Identity',
  desc: 'Portfolios that feel immersive, expressive, and emotionally true to the creator. Not static resumes — visual signatures.'
},
{
  title: 'Creative Discovery',
  desc: 'Be found through curated creative worlds tailored to your niche, style, and voice — never buried behind algorithms.'
},
{
  title: 'Unified Presence',
  desc: 'Stop splitting yourself across disconnected platforms. AURA becomes the single home for who you are as an artist.'
}];

export function Manifesto() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start']
  });
  const opacityBloom = useTransform(
    scrollYProgress,
    [0, 0.3, 0.7, 1],
    [0, 1, 1, 0]
  );
  const scaleBloom = useTransform(scrollYProgress, [0, 0.5, 1], [0.92, 1, 1.08]);
  const yTitle = useTransform(scrollYProgress, [0, 1], ['8%', '-8%']);
  return (
    <section
      id="manifesto"
      ref={containerRef}
      className="relative py-40 md:py-56 overflow-hidden">
      
      <motion.div
        style={{
          opacity: opacityBloom,
          scale: scaleBloom
        }}
        className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none">
        
        <div className="w-full max-w-5xl h-[700px] bg-aura-indigo/15 rounded-[100%] blur-[140px]" />
        <div className="absolute w-full max-w-3xl h-[500px] bg-aura-amber/10 rounded-[100%] blur-[120px] mix-blend-screen" />
      </motion.div>

      <motion.div
        style={{
          y: yTitle
        }}
        className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 text-center">
        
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
            duration: 1.2,
            ease: CINEMATIC_EASE
          }}
          className="text-5xl md:text-7xl lg:text-8xl font-serif leading-[1.12] text-balance">
          
          <span className="block">The creative world is</span>
          <span
            className="font-quote block italic pb-[0.1em] bg-gradient-to-br from-aura-amber via-aura-pearl to-aura-indigo bg-clip-text text-transparent"
            style={{
              filter:
              'drop-shadow(0 0 35px rgba(232, 168, 124, 0.4)) drop-shadow(0 0 70px rgba(61, 44, 95, 0.4))'
            }}>
            fragmented.
          </span>
          <span className="block mt-3 text-aura-pearl/40">
            — and so we built —
          </span>
          <span
            className="block bg-gradient-to-tr from-aura-pearl via-aura-amber to-aura-pearl bg-clip-text text-transparent"
            style={{
              filter: 'drop-shadow(0 0 30px rgba(232, 168, 124, 0.35))'
            }}>
            the home it deserves.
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
            once: true,
            margin: '-100px'
          }}
          transition={{
            duration: 1.2,
            delay: 0.3,
            ease: CINEMATIC_EASE
          }}
          className="mt-12 text-lg md:text-xl text-aura-pearl/55 max-w-2xl mx-auto leading-relaxed">
          
          A place where artists aren&apos;t reduced to algorithms, scattered
          across platforms, or flattened into templates. Where creativity is
          treated like what it actually is — deeply, defiantly, beautifully{' '}
          <span className="font-quote italic text-aura-amber/90">human</span>.
        </motion.p>
      </motion.div>

      {/* Pillars */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 mt-28 grid grid-cols-1 md:grid-cols-3 gap-px bg-aura-pearl/5 rounded-3xl overflow-hidden glass-panel">
        {PILLARS.map((pillar, i) =>
        <motion.div
          key={pillar.title}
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
            margin: '-50px'
          }}
          transition={{
            duration: 0.9,
            delay: 0.2 + i * 0.12,
            ease: CINEMATIC_EASE
          }}
          className="group relative p-10 bg-aura-black/60 hover:bg-aura-black/30 transition-colors duration-700 overflow-hidden">
          
            <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-aura-amber/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <h3
            className="text-[2rem] md:text-[3.15rem] font-subtle-serif mb-4 bg-gradient-to-br from-aura-pearl to-aura-amber bg-clip-text text-transparent"
            style={{
              filter: 'drop-shadow(0 0 15px rgba(232, 168, 124, 0.2))'
            }}>
            
              {pillar.title}
            </h3>
            <p className="text-aura-pearl/55 leading-relaxed">{pillar.desc}</p>
          </motion.div>
        )}
      </div>
    </section>);

}
