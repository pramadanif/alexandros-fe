import React from 'react';
import { Card, Headline, Section, Subheadline } from './UI';
import { IconKey, IconShield, IconBolt, IconScale, IconEye } from './Icons';

export const FeaturesSection: React.FC = () => {
  const features = [
    {
      icon: <IconKey className="text-gold w-8 h-8" />,
      title: "Advanced Permissions (EIP-7702)",
      desc: "Granular, revocable, hierarchical authority injected into smart accounts. No contract upgrades needed."
    },
    {
      icon: <IconShield className="text-gold w-8 h-8" />,
      title: "Agent Verification (ERC-8004)",
      desc: "A decentralized registry ensuring only verified code logic can be delegated authority."
    },
    {
      icon: <IconBolt className="text-gold w-8 h-8" />,
      title: "Autonomous Enforcement",
      desc: "Permissions scale or revoke without user interaction based on pre-defined rule sets."
    },
    {
      icon: <IconEye className="text-gold w-8 h-8" />,
      title: "Envio Real-Time Indexing",
      desc: "Live monitoring of agent actions and performance, feeding data back to the Manager Agent."
    },
    {
      icon: <IconScale className="text-gold w-8 h-8" />,
      title: "Recurring Allowances",
      desc: "Automated operational payments and subscriptions without repetitive manual signing."
    }
  ];

  return (
    <Section className="bg-stone/30">
      <div className="mb-12 border-b border-gold/20 pb-4">
        <Headline className="text-3xl">System Capabilities</Headline>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((f, i) => (
            <div key={i} className="group p-8 border border-gold/30 hover:border-gold transition-colors bg-obsidian shadow-sm hover:shadow-xl relative overflow-hidden">
                 {/* Hover Glow - Darker on light bg */}
                <div className="absolute inset-0 bg-gold/10 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
                
                <div className="mb-6 opacity-100 group-hover:scale-110 transition-transform duration-300">
                    {f.icon}
                </div>
                <h4 className="font-serif text-marble text-xl font-bold mb-3 group-hover:text-gold transition-colors">{f.title}</h4>
                <p className="font-mono text-sm text-marble/70 leading-relaxed group-hover:text-marble/90">{f.desc}</p>
            </div>
        ))}
      </div>
    </Section>
  );
};
