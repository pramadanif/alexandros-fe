import React from 'react';
import { Headline, Section, Subheadline } from './UI';

export const EnvioSection: React.FC = () => {
  return (
    <Section className="bg-obsidian overflow-hidden">
      <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
        <svg width="400" height="400" viewBox="0 0 400 400">
            <circle cx="200" cy="200" r="100" stroke="#3A5A4A" strokeWidth="2" fill="none" />
            <circle cx="200" cy="200" r="150" stroke="#3A5A4A" strokeWidth="1" fill="none" strokeDasharray="10 10" />
            <line x1="200" y1="0" x2="200" y2="400" stroke="#3A5A4A" strokeWidth="1" />
            <line x1="0" y1="200" x2="400" y2="200" stroke="#3A5A4A" strokeWidth="1" />
        </svg>
      </div>

      <div className="flex flex-col lg:flex-row gap-16 items-center">
        <div className="flex-1">
            <Subheadline className="text-verdigris mb-4">The All-Seeing Eye</Subheadline>
            <Headline className="text-4xl mb-6">Real-Time<br/>System Awareness</Headline>
            <p className="font-mono text-marble/80 text-lg mb-6">
                On-chain logic is blind to context. Envio provides the eyes. 
            </p>
            <p className="font-mono text-marble/60 text-sm mb-8 leading-relaxed">
                By indexing events in real-time, ALEXANDROS detects anomalies, performance drops, or unauthorized access attempts the moment they occur. This data stream feeds directly into the Manager Agent to trigger immediate revocation or adjustments.
            </p>
            
            <div className="space-y-4">
                <div className="flex items-center space-x-4">
                    <span className="h-2 w-2 bg-verdigris rounded-full animate-pulse"></span>
                    <span className="font-mono text-verdigris text-xs uppercase tracking-widest font-bold">Indexing Agent Activities</span>
                </div>
                <div className="flex items-center space-x-4">
                    <span className="h-2 w-2 bg-verdigris rounded-full animate-pulse delay-75"></span>
                    <span className="font-mono text-verdigris text-xs uppercase tracking-widest font-bold">Monitoring Spending Limits</span>
                </div>
                <div className="flex items-center space-x-4">
                    <span className="h-2 w-2 bg-verdigris rounded-full animate-pulse delay-150"></span>
                    <span className="font-mono text-verdigris text-xs uppercase tracking-widest font-bold">Verifying EIP-7702 Signatures</span>
                </div>
            </div>
        </div>

        <div className="flex-1 w-full relative">
            {/* Abstract Data Viz */}
            <div className="bg-stone border border-verdigris/30 p-6 relative shadow-md">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-verdigris to-transparent opacity-50"></div>
                
                <div className="font-mono text-xs text-verdigris mb-2 flex justify-between font-bold">
                    <span>EVENT_LOG: 0x48...9A</span>
                    <span>BLOCK: 18239401</span>
                </div>
                <div className="h-32 flex items-end justify-between space-x-1">
                    {[40, 65, 30, 80, 55, 90, 45, 70, 20, 60, 85, 50].map((h, i) => (
                        <div key={i} style={{ height: `${h}%` }} className="w-full bg-verdigris/30 border-t border-verdigris hover:bg-verdigris/60 transition-colors"></div>
                    ))}
                </div>
                <div className="mt-4 border-t border-verdigris/20 pt-4 flex justify-between items-center">
                    <div className="text-marble font-serif text-sm font-bold">STATUS: <span className="text-verdigris">OPTIMAL</span></div>
                    <div className="text-xs font-mono text-marble/50">Latency: 12ms</div>
                </div>
            </div>
        </div>
      </div>
    </Section>
  );
};
