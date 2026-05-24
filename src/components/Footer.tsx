import React from 'react';
export function Footer() {
  return (
    <footer className="relative border-t border-aura-pearl/5">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <div className="mb-6">
              <span
                className="font-serif text-4xl tracking-[0.18em] -mr-[0.18em] bg-gradient-to-br from-aura-pearl via-aura-amber to-aura-pearl bg-clip-text text-transparent"
                style={{
                  filter: 'drop-shadow(0 0 20px rgba(232, 168, 124, 0.3))'
                }}>
                
                AURA
              </span>
            </div>
            <p
              className="font-serif text-3xl md:text-4xl italic max-w-sm bg-gradient-to-br from-aura-pearl via-aura-amber to-aura-indigo bg-clip-text text-transparent"
              style={{
                filter: 'drop-shadow(0 0 20px rgba(232, 168, 124, 0.25))'
              }}>
              
              Creativity is human.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-medium mb-5 text-aura-pearl uppercase tracking-widest">
              Platform
            </h4>
            <ul className="space-y-3 text-sm text-aura-pearl/50">
              <li>
                <a
                  href="#worlds"
                  className="hover:text-aura-amber transition-colors">
                  
                  Discover
                </a>
              </li>
              <li>
                <a
                  href="#worlds"
                  className="hover:text-aura-amber transition-colors">
                  
                  Creative Worlds
                </a>
              </li>
              <li>
                <a
                  href="#clients"
                  className="hover:text-aura-amber transition-colors">
                  
                  For Clients
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-aura-amber transition-colors">
                  Pricing
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-medium mb-5 text-aura-pearl uppercase tracking-widest">
              Company
            </h4>
            <ul className="space-y-3 text-sm text-aura-pearl/50">
              <li>
                <a
                  href="#manifesto"
                  className="hover:text-aura-amber transition-colors">
                  
                  Manifesto
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-aura-amber transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-aura-amber transition-colors">
                  Privacy
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-aura-amber transition-colors">
                  Terms
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-aura-pearl/5 text-xs text-aura-pearl/40">
          <p>
            © {new Date().getFullYear()} AURA Ecosystem. All rights reserved.
          </p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-aura-pearl transition-colors">
              Twitter
            </a>
            <a href="#" className="hover:text-aura-pearl transition-colors">
              Instagram
            </a>
            <a href="#" className="hover:text-aura-pearl transition-colors">
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </footer>);

}