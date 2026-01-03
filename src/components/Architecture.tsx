import React from 'react';
import { Button, Headline, Section, Separator } from './UI';

export const ArchitectureSection: React.FC = () => {
  return (
    <>
    <Section>
        <Headline className="text-center text-3xl mb-12">Operational Sequence</Headline>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6 border border-gold/30 bg-stone">
                <div className="font-serif text-6xl text-gold/30 mb-4">I</div>
                <h4 className="font-serif text-xl text-marble mb-2 font-bold">Authorize</h4>
                <p className="font-mono text-sm text-marble/70">User signs a single EIP-7702 batch permission, delegating root control to the Manager Agent.</p>
            </div>
            <div className="text-center p-6 border border-gold/30 bg-stone">
                <div className="font-serif text-6xl text-gold/30 mb-4">II</div>
                <h4 className="font-serif text-xl text-marble mb-2 font-bold">Deploy</h4>
                <p className="font-mono text-sm text-marble/70">Manager consults ERC-8004 Registry, verifies Sub-Agents, and grants scoped access.</p>
            </div>
            <div className="text-center p-6 border border-gold/30 bg-stone">
                <div className="font-serif text-6xl text-gold/30 mb-4">III</div>
                <h4 className="font-serif text-xl text-marble mb-2 font-bold">Enforce</h4>
                <p className="font-mono text-sm text-marble/70">Envio monitors execution. Manager automatically adjusts or revokes permissions based on data.</p>
            </div>
        </div>
    </Section>

    <Separator />

    <Section id="architecture">
        <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
                <Headline className="text-4xl">System Architecture</Headline>
                <p className="font-mono text-marble/60 mt-4">Pure System Design. No Metaphors.</p>
            </div>

            {/* Diagram */}
            <div className="relative border border-gold/30 p-8 md:p-16 bg-white/50 backdrop-blur-sm shadow-xl">
                <div className="flex flex-col gap-12 items-center">
                    
                    {/* User */}
                    <div className="w-48 p-4 border-2 border-marble text-center bg-white shadow-md">
                        <span className="font-serif text-marble font-bold">USER (EOA)</span>
                    </div>

                    {/* Connection Line */}
                    <div className="h-8 w-px bg-gold relative">
                        <span className="absolute left-4 top-1/2 -translate-y-1/2 font-mono text-[10px] text-gold w-32 font-bold">EIP-7702 AUTH</span>
                    </div>

                    {/* Manager */}
                    <div className="w-64 p-6 border-2 border-gold bg-stone text-center relative shadow-lg">
                        <span className="font-serif text-gold font-bold text-lg">MANAGER AGENT</span>
                        <div className="absolute -right-32 top-1/2 -translate-y-1/2 w-24 h-px bg-gold/50"></div>
                        <div className="absolute -right-64 top-1/2 -translate-y-1/2 border border-gold/50 p-2 text-xs font-mono text-gold bg-white">
                            ERC-8004 REGISTRY
                        </div>
                    </div>

                    {/* Fork */}
                    <div className="relative w-64 h-8">
                         <div className="absolute top-0 left-1/2 w-px h-full bg-gold"></div>
                         <div className="absolute bottom-0 left-0 w-full h-px bg-gold"></div>
                         <div className="absolute bottom-0 left-0 w-px h-4 bg-gold"></div>
                         <div className="absolute bottom-0 right-0 w-px h-4 bg-gold"></div>
                    </div>

                    {/* Sub Agents */}
                    <div className="flex justify-between w-full max-w-lg">
                        <div className="w-32 p-3 border border-marble/30 bg-white text-center">
                            <span className="font-mono text-xs text-marble/70">SUB-AGENT A</span>
                        </div>
                        <div className="w-32 p-3 border border-marble/30 bg-white text-center">
                            <span className="font-mono text-xs text-marble/70">SUB-AGENT B</span>
                        </div>
                    </div>

                    {/* Envio Loop */}
                    <div className="absolute top-1/2 -left-4 md:-left-12 bottom-0 w-12 md:w-24 border-l border-b border-verdigris rounded-bl-3xl pointer-events-none opacity-60"></div>
                    <div className="absolute top-1/2 -left-4 md:-left-12 translate-y-[-50%]">
                         <div className="bg-white border border-verdigris p-2 text-[10px] font-mono text-verdigris -rotate-90 origin-center font-bold">
                            ENVIO INDEXER
                         </div>
                    </div>
                </div>
            </div>
        </div>
    </Section>
    </>
  );
};
