'use client'

import React, { useState } from 'react'
import { useWalletConnection, useActivePermissions } from '@/hooks/use-protocol'
import {
  LoadingState,
  EmptyState,
  SectionHeader,
  Card,
  MetricCard,
} from '@/components/atomic'
import ControlLayout from '@/app/control/layout'

export default function PerformancePage() {
  const { address, isConnected } = useWalletConnection()
  const { permissions } = useActivePermissions(address || null)
  const [timeRange, setTimeRange] = useState<'last_7d' | 'last_30d' | 'all_time'>('last_7d')

  // Get active agents
  const activeAgents = permissions.filter((p) => p.status === 'active').map((p) => p.grantee)

  if (!isConnected) {
    return (
      <ControlLayout>
        <div className="text-center py-12">Connect wallet to view performance</div>
      </ControlLayout>
    )
  }

  return (
    <ControlLayout>
      <div className="space-y-6">
        <SectionHeader
          title="Performance & Trust Monitor"
          subtitle="Envio-sourced metrics per agent"
        />

        {/* Time Range Selector */}
        <div className="flex gap-2 mb-6">
          {(['last_7d', 'last_30d', 'all_time'] as const).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 text-sm font-mono rounded border transition-all ${
                timeRange === range
                  ? 'border-gold bg-gold/10 text-gold'
                  : 'border-gold/20 text-marble/60 hover:border-gold/40'
              }`}
            >
              {range === 'last_7d' ? '7D'
                : range === 'last_30d' ? '30D'
                : 'ALL'}
            </button>
          ))}
        </div>

        {activeAgents.length === 0 ? (
          <EmptyState message="No active agents to monitor" />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {activeAgents.map((agentId, idx) => (
              <Card key={idx}>
                <div className="space-y-4">
                  <div className="font-serif font-bold text-marble">Sub-Agent {String.fromCharCode(65 + idx)}</div>

                  {/* Mock Performance Data */}
                  <div className="grid grid-cols-2 gap-3">
                    <MetricCard label="ROI" value="+2.3%" />
                    <MetricCard label="Gas" value="145.2" unit="gᵂ" />
                    <MetricCard label="Executions" value="8" />
                    <MetricCard label="Success" value="100%" />
                  </div>

                  <div className="bg-obsidian p-3 rounded border border-gold/20 text-xs font-mono text-marble/60">
                    <div className="text-marble/50 mb-1">Spending</div>
                    <div className="text-marble">$24,500 / $100,000</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </ControlLayout>
  )
}
