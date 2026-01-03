import React from 'react';
import { Button, Headline, Section } from './UI';
import { IconScroll } from './Icons';

export const HeroSection: React.FC = () => {
  return (
    <div className="relative min-h-screen flex flex-col justify-center items-center bg-obsidian overflow-hidden border-b-4 border-gold">
      {/* Background Architectural Elements */}
      <div className="absolute inset-0 pointer-events-none opacity-10">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                    <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#2A2F35" strokeWidth="0.5"/>
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
            {/* Center Pillar Illusion */}
            <rect x="50%" y="0" width="1" height="100%" fill="#2A2F35" opacity="0.1" />
        </svg>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center space-y-12 mt-20">
        
        {/* Top Ornament */}
        <div className="flex justify-center items-center space-x-4 mb-4">
            <div className="h-px w-24 bg-gold"></div>
            <span className="text-gold font-serif text-sm tracking-[0.3em] font-bold">EST. ETHEREUM MMXIV</span>
            <div className="h-px w-24 bg-gold"></div>
        </div>

        <Headline className="text-5xl md:text-7xl lg:text-8xl leading-none text-marble">
          Autonomous<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-b from-gold to-tyrian">Permission</span><br />
          Infrastructure
        </Headline>

        <p className="text-marble/80 font-mono text-lg md:text-xl max-w-3xl mx-auto border-l-2 border-gold pl-6 text-left font-medium">
            ALEXANDROS is an agentic smart account system that verifies, delegates, and revokes authority in real time.
        </p>

        <div className="flex flex-col md:flex-row items-center justify-center gap-6 mt-8">
            <Button variant="primary" onClick={() => window.open('#dashboard', '_self')}>Launch Dashboard</Button>
            <Button variant="secondary" onClick={() => document.getElementById('architecture')?.scrollIntoView({ behavior: 'smooth' })}>Read Architecture</Button>
        </div>

        <div className="pt-8">
            <p className="text-gold text-xs font-mono uppercase tracking-widest font-bold">
                Built on EIP-7702 • ERC-8004 • Envio
            </p>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-gold opacity-80">
        <IconScroll className="w-8 h-8" />
      </div>
    </div>
  );
};
