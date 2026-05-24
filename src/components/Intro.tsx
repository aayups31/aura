import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
const CINEMATIC_EASE = [0.16, 1, 0.3, 1];
export function Intro({ onEnter }: {onEnter: () => void;}) {
  const [exiting, setExiting] = useState(false);
  const handleExit = () => {
    if (exiting) return;
    setExiting(true);
    setTimeout(onEnter, 1600);
  };
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    const onWheel = (e: WheelEvent) => {
      if (e.deltaY > 0) handleExit();
    };
    const onKey = (e: KeyboardEvent) => {
      if (['ArrowDown', 'PageDown', 'Space', ' ', 'Enter'].includes(e.key)) {
        handleExit();
      }
    };
    let touchStartY = 0;
    const onTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0].clientY;
    };
    const onTouchMove = (e: TouchEvent) => {
      const dy = touchStartY - e.touches[0].clientY;
      if (dy > 30) handleExit();
    };
    window.addEventListener('wheel', onWheel, {
      passive: true
    });
    window.addEventListener('keydown', onKey);
    window.addEventListener('touchstart', onTouchStart, {
      passive: true
    });
    window.addEventListener('touchmove', onTouchMove, {
      passive: true
    });
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [exiting]);
  return (
    <AnimatePresence>
      {!exiting &&
      <motion.div
        key="intro"
        exit={{
          opacity: 0
        }}
        transition={{
          duration: 1.4,
          ease: CINEMATIC_EASE
        }}
        onClick={handleExit}
        className="fixed inset-0 z-[200] flex flex-col items-center justify-center overflow-hidden cursor-pointer bg-aura-black"
        role="dialog"
        aria-label="Welcome to AURA — scroll to enter">
        
          {/* Soft cinematic gradient */}
          <motion.div
          initial={{
            opacity: 0,
            scale: 1.05
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          exit={{
            opacity: 0,
            scale: 1.1
          }}
          transition={{
            duration: 2.4,
            ease: CINEMATIC_EASE
          }}
          className="absolute inset-0 pointer-events-none">
          
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_30%,rgba(232,168,124,0.18),transparent_60%),radial-gradient(ellipse_at_70%_70%,rgba(61,44,95,0.28),transparent_65%)]" />
            <motion.div
            animate={{
              x: [0, 30, 0],
              y: [0, -20, 0]
            }}
            transition={{
              duration: 22,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
            className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-aura-amber/8 blur-[160px] mix-blend-screen" />
          
            <motion.div
            animate={{
              x: [0, -40, 0],
              y: [0, 30, 0]
            }}
            transition={{
              duration: 26,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
            className="absolute bottom-1/4 right-1/4 w-[700px] h-[700px] rounded-full bg-aura-indigo/15 blur-[180px] mix-blend-screen" />
          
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
          exit={{
            opacity: 0,
            y: -10
          }}
          transition={{
            duration: 1.4,
            ease: CINEMATIC_EASE,
            delay: 1.6
          }}
          className="font-sans relative z-10 -mt-16 md:-mt-24 mb-10 md:mb-14 text-xs md:text-sm uppercase tracking-[0.5em] text-aura-pearl/55"
          style={{
            textShadow: '0 0 30px rgba(232, 168, 124, 0.4)'
          }}>
          
            The cinematic network
          </motion.p>

          {/* Calligraphy wordmark with painterly write-on */}
          <div className="relative z-10 w-full flex justify-center select-none">
            <motion.div
              initial={{
                opacity: 0,
                y: 40,
                scale: 0.96
              }}
              animate={{
                opacity: 1,
                y: 0,
                scale: 1
              }}
              exit={{
                opacity: 0,
                y: -18,
                scale: 1.04,
                filter: 'blur(8px)'
              }}
              transition={{
                  duration: 1.8,
                  ease: CINEMATIC_EASE,
                  delay: 0.25
              }}
              className="relative w-full flex justify-center">
              <motion.h1
                initial={{
                  opacity: 0,
                  y: 18,
                  scale: 0.985
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1
                }}
                exit={{
                  opacity: 0,
                  y: -8
                }}
                transition={{
                  duration: 1.3,
                  delay: 0.45,
                  ease: [0.2, 0.9, 0.2, 1]
                }}
                aria-label="AURA"
                className="intro-aura-script intro-aura-flow relative -mt-2 md:-mt-4 text-center px-3 md:px-6 text-[27vw] md:text-[17vw] leading-[1.06]">
                <span className="intro-aura-wordmark">
                  <span className="intro-aura-letter intro-aura-a1">{'\uE013'}</span>
                  <span className="intro-aura-letter intro-aura-u">U</span>
                  <span className="intro-aura-letter intro-aura-r">R</span>
                  <span className="intro-aura-letter intro-aura-a2">{'\uE011'}</span>
                </span>
              </motion.h1>
            </motion.div>
          </div>

          <motion.div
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
            y: 10
          }}
          transition={{
            duration: 1.8,
            ease: CINEMATIC_EASE,
            delay: 3.2
          }}
          className="absolute bottom-14 inset-x-0 z-10 flex flex-col items-center gap-4 pointer-events-none">
          
            <span
            className="font-sans text-[10px] uppercase tracking-[0.45em] text-aura-pearl/70"
            style={{
              textShadow: '0 0 20px rgba(232, 168, 124, 0.5)'
            }}>
            
              Scroll to enter
            </span>
            <motion.div
            animate={{
              y: [0, 10, 0],
              opacity: [0.3, 1, 0.3]
            }}
            transition={{
              duration: 2.8,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
            className="w-[1px] h-14 bg-gradient-to-b from-aura-amber/80 via-aura-pearl/50 to-transparent" />
          
          </motion.div>
        </motion.div>
      }
    </AnimatePresence>);

}
