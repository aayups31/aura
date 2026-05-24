import React, { useEffect, useRef, useState } from 'react';

export function CursorFog() {
  const fogRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    rootRef.current = document.documentElement;
    const target = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.5 };
    const current = { ...target };
    let raf = 0;

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;
      setActive(true);
    };
    const onWindowLeave = () => setActive(false);

    const animate = () => {
      current.x += (target.x - current.x) * 0.08;
      current.y += (target.y - current.y) * 0.08;

      if (fogRef.current) {
        fogRef.current.style.setProperty('--fog-x', `${current.x}px`);
        fogRef.current.style.setProperty('--fog-y', `${current.y}px`);
      }
      if (rootRef.current) {
        rootRef.current.style.setProperty('--fog-x', `${current.x}px`);
        rootRef.current.style.setProperty('--fog-y', `${current.y}px`);
      }

      raf = window.requestAnimationFrame(animate);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerleave', onWindowLeave);
    raf = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerleave', onWindowLeave);
      window.cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={fogRef}
      className={`cursor-fog-layer pointer-events-none fixed inset-0 z-[1] transition-opacity duration-300 ${
      active ? 'opacity-100' : 'opacity-0'}`
      }
    />
  );
}
