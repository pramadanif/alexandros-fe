'use client'

import React, { useState } from 'react'
import { useAgentRegistry, useAgent } from '@/hooks/use-protocol'
import {
  LoadingState,
  ErrorState,
  EmptyState,
  SectionHeader,
  Card,
  VerificationBadge,
  Modal,
} from '@/components/atomic'
import ControlLayout from '@/app/control/layout'
import { formatAddress } from '@/lib/format'

export default function AgentsPage() {
  const { agents, isLoading, error } = useAgentRegistry()
  const [selectedAgentId, setSelectedAgentId] = useState<string | null>(null)
  const { agent: selectedAgent } = useAgent(selectedAgentId as any)
  const [filterRisk, setFilterRisk] = useState<string>('all')

  const filteredAgents = agents.filter(
    (a) => filterRisk === 'all' || a.riskProfile === filterRisk
  )

  return (
    <ControlLayout>
      <div className="space-y-6">
        <SectionHeader
          title="ERC-8004 Agent Registry"
          subtitle="All registered agents on the protocol"
        />

        {/* Filter Bar */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {['all', 'conservative', 'moderate', 'aggressive'].map((risk) => (
            <button
              key={risk}
              onClick={() => setFilterRisk(risk)}
              className={`px-3 py-2 text-xs font-mono rounded border transition-all ${
                filterRisk === risk
                  ? 'border-gold bg-gold/10 text-gold'
                  : 'border-gold/20 text-marble/60 hover:border-gold/40'
              }`}
            >
              {risk.toUpperCase()}
            </button>
          ))}
        </div>

        {error && <ErrorState error={error} />}
        {isLoading && <LoadingState message="Loading agents..." />}

        {filteredAgents.length === 0 ? (
          <EmptyState message="No agents match this filter" />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredAgents.map((agent) => (
              <Card
                key={agent.id}
                onClick={() => setSelectedAgentId(agent.id)}
              >
                <div className="space-y-2">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-serif font-bold text-marble">{agent.name}</div>
                      <div className="font-mono text-xs text-marble/60">
                        {formatAddress(agent.id)}
                      </div>
                    </div>
                    <VerificationBadge status={agent.verificationStatus} />
                  </div>

                  <div className="flex gap-2 text-xs">
                    <span className="px-2 py-1 bg-obsidian text-gold/70 rounded font-mono">
                      {agent.strategyType}
                    </span>
                    <span className="px-2 py-1 bg-obsidian text-marble/70 rounded font-mono">
                      {agent.riskProfile}
                    </span>
                  </div>

                  <div className="text-xs text-marble/60">
                    {agent.currentDelegators} delegator(s)
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {/* Agent Detail Modal */}
        <Modal
          isOpen={selectedAgentId !== null && !!selectedAgent}
          onClose={() => setSelectedAgentId(null)}
          title={selectedAgent?.name || 'Agent Details'}
        >
          {selectedAgent && (
            <div className="space-y-4">
              <div>
                <div className="text-xs text-marble/70 font-mono mb-1">Address</div>
                <div className="font-mono text-sm text-marble break-all">{selectedAgent.id}</div>
              </div>

              <div>
                <div className="text-xs text-marble/70 font-mono mb-1">Code Hash</div>
                <div className="font-mono text-sm text-marble break-all">
                  {selectedAgent.codeHash.slice(0, 20)}...
                </div>
              </div>

              <div className="flex gap-2">
                <div className="px-3 py-1.5 bg-obsidian text-gold text-xs font-mono rounded border border-gold/20">
                  {selectedAgent.strategyType}
                </div>
                <div className="px-3 py-1.5 bg-obsidian text-marble/70 text-xs font-mono rounded border border-gold/20">
                  {selectedAgent.riskProfile}
                </div>
              </div>

              {selectedAgent.description && (
                <div>
                  <div className="text-xs text-marble/70 font-mono mb-2">Description</div>
                  <div className="text-sm text-marble">{selectedAgent.description}</div>
                </div>
              )}

              <div className="bg-obsidian p-3 rounded border border-gold/20">
                <div className="text-xs text-marble/70 font-mono mb-2">Stats</div>
                <div className="grid grid-cols-2 gap-2 text-xs font-mono text-marble/60">
                  <div>Delegators: {selectedAgent.currentDelegators}</div>
                  <div>Registered: {new Date(selectedAgent.registrationDate * 1000).toLocaleDateString()}</div>
                </div>
              </div>
            </div>
          )}
        </Modal>
      </div>
    </ControlLayout>
  )
}
