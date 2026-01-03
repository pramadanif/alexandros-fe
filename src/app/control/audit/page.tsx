'use client'

import React, { useState } from 'react'
import { useWalletConnection, useAuditLog } from '@/hooks/use-protocol'
import {
  LoadingState,
  ErrorState,
  EmptyState,
  SectionHeader,
  Card,
  StatusBadge,
} from '@/components/atomic'
import ControlLayout from '@/app/control/layout'
import { formatRelativeTime } from '@/lib/format'

export default function AuditPage() {
  const { address, isConnected } = useWalletConnection()
  const { events, isLoading, error } = useAuditLog(address || null, {
    pageSize: 50,
  })
  const [filterType, setFilterType] = useState<string>('all')
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const eventTypes = [
    'permission_granted',
    'permission_revoked',
    'agent_execution',
    'registry_update',
    'permission_expired',
  ] as const

  const filteredEvents = events.filter(
    (e) => filterType === 'all' || e.type === filterType
  )

  if (!isConnected) {
    return (
      <ControlLayout>
        <div className="text-center py-12">Connect wallet to view audit log</div>
      </ControlLayout>
    )
  }

  return (
    <ControlLayout>
      <div className="space-y-6">
        <SectionHeader
          title="Activity & Audit Log"
          subtitle="Complete transparency of all actions"
        />

        {/* Stats Summary */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
          <Card>
            <div className="text-xs text-marble/70 font-mono mb-1">TOTAL EVENTS</div>
            <div className="text-2xl font-serif font-bold text-marble">{events.length}</div>
          </Card>
          <Card>
            <div className="text-xs text-marble/70 font-mono mb-1">GRANTED</div>
            <div className="text-2xl font-serif font-bold text-verdigris">
              {events.filter((e) => e.type === 'permission_granted').length}
            </div>
          </Card>
          <Card>
            <div className="text-xs text-marble/70 font-mono mb-1">REVOKED</div>
            <div className="text-2xl font-serif font-bold text-oxide">
              {events.filter((e) => e.type === 'permission_revoked').length}
            </div>
          </Card>
          <Card>
            <div className="text-xs text-marble/70 font-mono mb-1">EXECUTIONS</div>
            <div className="text-2xl font-serif font-bold text-gold">
              {events.filter((e) => e.type === 'agent_execution').length}
            </div>
          </Card>
          <Card>
            <div className="text-xs text-marble/70 font-mono mb-1">UPTIME</div>
            <div className="text-2xl font-serif font-bold text-verdigris">99.8%</div>
          </Card>
        </div>

        {/* Filter */}
        <div className="flex gap-2 flex-wrap">
          {['all', ...eventTypes].map((type) => (
            <button
              key={type}
              onClick={() => setFilterType(type)}
              className={`px-3 py-2 text-xs font-mono rounded border transition-all ${
                filterType === type
                  ? 'border-gold bg-gold/10 text-gold'
                  : 'border-gold/20 text-marble/60 hover:border-gold/40'
              }`}
            >
              {type === 'all' ? 'ALL' : type.replace('_', ' ').toUpperCase()}
            </button>
          ))}
        </div>

        {error && <ErrorState error={error} />}
        {isLoading && <LoadingState message="Loading audit log..." />}

        {filteredEvents.length === 0 ? (
          <EmptyState message="No events match this filter" />
        ) : (
          <div className="space-y-2">
            {filteredEvents.map((event) => (
              <Card
                key={event.id}
                onClick={() => setExpandedId(expandedId === event.id ? null : event.id)}
              >
                <div className="flex justify-between items-start gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-mono text-xs text-gold/70">
                        {formatRelativeTime(event.timestamp)}
                      </span>
                      <span className="font-mono text-xs text-marble/50">•</span>
                      <span className="font-mono text-xs text-marble/50 uppercase tracking-wider">
                        {event.type.replace('_', ' ')}
                      </span>
                    </div>
                    {event.details.reason && (
                      <div className="font-mono text-sm text-marble/70">
                        Reason: {event.details.reason}
                      </div>
                    )}
                  </div>
                  <div>
                    <StatusBadge status={event.details.status as any} size="sm" />
                  </div>
                </div>

                {expandedId === event.id && (
                  <div className="mt-4 pt-4 border-t border-gold/20 space-y-2">
                    <div className="grid grid-cols-2 gap-2 text-xs font-mono text-marble/60">
                      <div>
                        <div className="text-marble/50 mb-0.5">Event ID</div>
                        <div className="text-marble break-all">{event.id.slice(0, 24)}...</div>
                      </div>
                      <div>
                        <div className="text-marble/50 mb-0.5">Block</div>
                        <div className="text-marble">{event.blockNumber}</div>
                      </div>
                    </div>
                    {event.txHash && (
                      <div>
                        <div className="text-marble/50 mb-0.5 text-xs">TX Hash</div>
                        <div className="font-mono text-xs text-marble break-all">{event.txHash}</div>
                      </div>
                    )}
                  </div>
                )}
              </Card>
            ))}
          </div>
        )}
      </div>
    </ControlLayout>
  )
}
