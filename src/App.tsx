import React, { useState } from 'react';
import { Noise } from './components/Noise';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { CreativeWorlds } from './components/CreativeWorlds';
import { Manifesto } from './components/Manifesto';
import { FeaturedCreators } from './components/FeaturedCreators';
import { ForClients } from './components/ForClients';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { Intro } from './components/Intro';
import { CursorFog } from './components/CursorFog';
export function App() {
  const [entered, setEntered] = useState(false);
  return (
    <div className="relative min-h-screen bg-aura-black text-aura-pearl selection:bg-aura-amber/30 selection:text-aura-black font-sans">
      <CursorFog />
      <Noise />

      {!entered && <Intro onEnter={() => setEntered(true)} />}

      <Nav />

      <main className="relative z-10">
        <Hero />
        <CreativeWorlds />
        <Manifesto />
        <FeaturedCreators />
        <ForClients />
        <FinalCTA />
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>);

}
