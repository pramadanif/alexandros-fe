'use client';

import React from 'react';
import { HeroSection } from '@/components/HeroSection';
import { ProblemSection, SolutionSection } from '@/components/ProblemSolution';
import { FeaturesSection } from '@/components/Features';
import { EnvioSection } from '@/components/EnvioSection';
import { ArchitectureSection } from '@/components/Architecture';
import { Separator, Button } from '@/components/UI';

const Footer: React.FC = () => (
  <footer className="bg-stone border-t border-gold/20 py-12 px-6">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
      <div className="text-center md:text-left">
        <h2 className="font-serif text-2xl text-marble tracking-widest mb-2 font-bold">ALEXANDROS</h2>
        <p className="font-mono text-sm text-gold">Trust should be enforced, not assumed.</p>
      </div>
      
      <div className="flex space-x-8 font-mono text-sm text-marble/60">
        <a href="#" className="hover:text-gold transition-colors">DOCS</a>
        <a href="#" className="hover:text-gold transition-colors">GITHUB</a>
        <a href="#" className="hover:text-gold transition-colors">X / TWITTER</a>
      </div>
    </div>
    <div className="mt-12 text-center text-xs text-marble/40 font-mono">
        © 2024 ALEXANDROS PROTOCOL. ALL RIGHTS RESERVED.
    </div>
  </footer>
);

export default function Home() {
  return (
    <div className="bg-obsidian min-h-screen text-marble selection:bg-tyrian selection:text-white">
      {/* Navbar Overlay */}
      <nav className="fixed top-0 w-full z-50 px-6 py-4 flex justify-between items-center bg-obsidian/90 backdrop-blur-md border-b border-gold/20 shadow-sm">
        <div className="font-serif font-bold text-xl tracking-widest text-gold">ALEXANDROS</div>
        <div className="hidden md:flex space-x-8 font-mono text-xs tracking-wider text-marble/60 font-medium">
            <a href="#architecture" className="hover:text-gold transition-colors">ARCHITECTURE</a>
            <a href="#features" className="hover:text-gold transition-colors">CAPABILITIES</a>
            <a href="#envio" className="hover:text-gold transition-colors">MONITORING</a>
        </div>
        <Button variant="secondary" className="scale-75 origin-right">Launch App</Button>
      </nav>

      <main>
        <HeroSection />
        <ProblemSection />
        <Separator />
        <SolutionSection />
        <FeaturesSection />
        <EnvioSection />
        <ArchitectureSection />
      </main>

      <Footer />
    </div>
  );
}
