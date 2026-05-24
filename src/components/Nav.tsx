import React, { useState } from 'react';
import { motion, useScroll, useMotionValueEvent } from 'framer-motion';
export function Nav() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 50);
  });
  return (
    <motion.nav
      initial={{
        y: -100,
        opacity: 0
      }}
      animate={{
        y: 0,
        opacity: 1
      }}
      transition={{
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1]
      }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'py-3' : 'py-5'}`}>
      <div className="relative max-w-7xl mx-auto px-3 md:px-6">
        <div
          className={`relative flex items-center justify-between rounded-[2rem] transition-all duration-500 ${
          scrolled ?
          'px-3.5 py-2.5' :
          'px-4 py-3'}`
          }>
          <a href="#hero" className="group relative isolate overflow-visible z-10 -ml-2 md:-ml-5 flex items-center px-3 py-1.5 rounded-full transition-colors duration-300">
            <span className="relative z-10 font-serif text-[1.28rem] md:text-[1.52rem] tracking-[0.3em] text-aura-pearl">
              AURA
            </span>
            <span className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center font-['Allura'] normal-case text-[2.55rem] md:text-[3.2rem] leading-none tracking-[0.03em] text-transparent bg-[linear-gradient(118deg,rgba(232,168,124,0.9)_0%,rgba(242,239,233,0.92)_48%,rgba(126,103,179,0.86)_100%)] bg-clip-text opacity-0 group-hover:opacity-100 transition-all duration-400">
              <span className="drop-shadow-[0_0_13px_rgba(232,168,124,0.62)]">AURA</span>
            </span>
          </a>

          <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex items-center gap-1 px-2 py-1.5 rounded-full">
            {[
            {
              label: 'Worlds',
              href: '#worlds'
            },
            {
              label: 'Manifesto',
              href: '#manifesto'
            },
            {
              label: 'Creators',
              href: '#creators'
            },
            {
              label: 'Clients',
              href: '#clients'
            }].
            map((item) =>
            <a
              key={item.label}
              href={item.href}
              className="group relative isolate overflow-visible px-3.5 py-1.5 rounded-full text-[0.9rem] uppercase tracking-[0.2em] text-aura-pearl/78 hover:text-aura-pearl transition-all duration-300">
              <span className="relative z-10 block text-center">{item.label}</span>
              <span className="pointer-events-none absolute inset-0 z-0 flex items-center justify-center font-['Allura'] normal-case text-[2.55rem] leading-none tracking-[0.03em] text-transparent bg-[linear-gradient(118deg,rgba(232,168,124,0.86)_0%,rgba(242,239,233,0.9)_48%,rgba(126,103,179,0.8)_100%)] bg-clip-text opacity-0 group-hover:opacity-100 transition-all duration-400">
                <span className="drop-shadow-[0_0_10px_rgba(232,168,124,0.55)]">{item.label}</span>
              </span>
              <span className="absolute left-1/2 -translate-x-1/2 bottom-[0.28rem] w-0 group-hover:w-[58%] h-px bg-aura-amber/65 transition-all duration-300" />
            </a>
            )}
          </div>

          <div className="relative z-10 -mr-2 md:-mr-5 flex items-center gap-2 px-1.5 py-1.5 rounded-full">
            <button className="text-base font-medium text-aura-pearl/78 hover:text-aura-pearl transition-colors duration-300 px-3 py-1.5">
              Sign in
            </button>
            <button className="relative overflow-hidden group px-4 py-2 rounded-full bg-[linear-gradient(110deg,#f2efe9_0%,#e8a87c_52%,#f2efe9_100%)] text-aura-black text-base font-medium transition-transform hover:scale-[1.03] active:scale-[0.98] shadow-[0_7px_18px_rgba(232,168,124,0.35)]">
              <span className="relative z-10 flex items-center gap-2 tracking-[0.07em]">
                Enter AURA
                <svg
                  width="13"
                  height="13"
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
              <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent_0%,rgba(255,255,255,0.6)_48%,transparent_100%)] -translate-x-[120%] group-hover:translate-x-[120%] transition-transform duration-700" />
            </button>
          </div>
        </div>
      </div>
    </motion.nav>);

}
