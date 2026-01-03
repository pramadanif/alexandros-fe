import React from 'react';
import { Card, Headline, Section, Subheadline } from './UI';

export const ProblemSection: React.FC = () => {
  return (
    <Section className="bg-stone">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div>
          <Subheadline className="mb-4 text-oxide">The Collapse</Subheadline>
          <Headline className="text-3xl md:text-4xl mb-8">Static Trust Is a<br/>Structural Failure</Headline>
          <p className="font-mono text-marble/80 text-lg mb-6 leading-relaxed">
            The current cryptographic foundation is cracked. Users sign infinite approvals into the void, blindly delegating power to contracts that cannot be monitored or held accountable.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-4">
            <div className="p-6 border-l-4 border-oxide bg-obsidian shadow-sm">
                <h4 className="font-serif text-oxide text-xl mb-2 font-bold">Infinite Approvals</h4>
                <p className="font-mono text-sm text-marble/70">Wallets drained years later by dormant allowances.</p>
            </div>
            <div className="p-6 border-l-4 border-oxide bg-obsidian shadow-sm">
                <h4 className="font-serif text-oxide text-xl mb-2 font-bold">Blind Delegation</h4>
                <p className="font-mono text-sm text-marble/70">Signing hex data without semantic understanding.</p>
            </div>
            <div className="p-6 border-l-4 border-oxide bg-obsidian shadow-sm">
                <h4 className="font-serif text-oxide text-xl mb-2 font-bold">Zero Revocation</h4>
                <p className="font-mono text-sm text-marble/70">Manual intervention required to stop malicious actors.</p>
            </div>
        </div>
      </div>
    </Section>
  );
};

export const SolutionSection: React.FC = () => {
  return (
    <Section>
        <div className="text-center mb-16">
            <Subheadline className="text-verdigris mb-2">The Architecture</Subheadline>
            <Headline className="text-4xl md:text-5xl">Programmable Trust</Headline>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card title="Scoped Permissions">
                Authority is never absolute. Agents receive granular rights limited by function, value, and target.
            </Card>
            <Card title="Time-Bounded">
                Access expires automatically. Temporal constraints ensure no permission outlives its purpose.
            </Card>
            <Card title="Registry Verified">
                Utilizing ERC-8004, only registered, verified sub-agent logic can interact with the Manager.
            </Card>
            <Card title="Auto-Revocation">
                If the Envio indexer detects anomaly or breach, the Manager Agent revokes access instantly.
            </Card>
        </div>
    </Section>
  );
};
