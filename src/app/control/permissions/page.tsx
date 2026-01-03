'use client'

import React, { useState } from 'react'
import { useWalletConnection, useActivePermissions } from '@/hooks/use-protocol'
import {
  LoadingState,
  ErrorState,
  EmptyState,
  SectionHeader,
  Card,
  StatusBadge,
  AddressBadge,
  CountdownTimer,
} from '@/components/atomic'
import ControlLayout from '@/app/control/layout'
import { formatAddress, formatBigInt } from '@/lib/format'

export default function PermissionsPage() {
  const { address, isConnected } = useWalletConnection()
  const { permissions, isLoading, error, refresh } = useActivePermissions(address || null)
  const [selectedPermId, setSelectedPermId] = useState<string | null>(null)
  const [filterStatus, setFilterStatus] = useState<string>('all')

  const filteredPerms = permissions.filter(
    (p) => filterStatus === 'all' || p.status === filterStatus
  )

  if (!isConnected) {
    return (
      <ControlLayout>
        <div className="text-center py-12">Connect wallet to view permissions</div>
      </ControlLayout>
    )
  }

  return (
    <ControlLayout>
      <div className="space-y-6">
        <SectionHeader title="Permission Hierarchy" subtitle="All active permissions in tree structure" />

        {/* Filter Bar */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {['all', 'active', 'expired', 'revoked', 'pending'].map((status) => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-3 py-2 text-xs font-mono rounded border transition-all ${
                filterStatus === status
                  ? 'border-gold bg-gold/10 text-gold'
                  : 'border-gold/20 text-marble/60 hover:border-gold/40'
              }`}
            >
              {status.toUpperCase()}
            </button>
          ))}
        </div>

        {error && <ErrorState error={error} onRetry={refresh} />}
        {isLoading && <LoadingState message="Loading permissions..." />}

        {filteredPerms.length === 0 ? (
          <EmptyState message="No permissions match this filter" />
        ) : (
          <div className="space-y-3">
            {filteredPerms.map((perm) => (
              <Card
                key={perm.id}
                onClick={() => setSelectedPermId(selectedPermId === perm.id ? null : perm.id)}
              >
                <div className="space-y-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="font-mono text-xs text-marble/70 mb-1">
                        {formatAddress(perm.grantor)} → {formatAddress(perm.grantee)}
                      </div>
                      <div className="flex items-center gap-2">
                        <StatusBadge status={perm.status} size="sm" />
                        {perm.timeBounds.end && (
                          <CountdownTimer expiresAt={perm.timeBounds.end} />
                        )}
                      </div>
                    </div>
                  </div>

                  {selectedPermId === perm.id && (
                    <div className="bg-obsidian p-4 rounded border border-gold/20 space-y-2 mt-4">
                      <div className="text-xs font-mono text-gold/70 uppercase tracking-widest">Permission Details</div>
                      <div className="grid grid-cols-2 gap-2 text-xs font-mono text-marble/70">
                        <div>
                          <div className="text-marble/50">ID</div>
                          <div className="text-marble">{perm.id.slice(0, 16)}...</div>
                        </div>
                        <div>
                          <div className="text-marble/50">Asset Tokens</div>
                          <div className="text-marble">{perm.assetScope.tokens.length} token(s)</div>
                        </div>
                        <div>
                          <div className="text-marble/50">Amounts</div>
                          <div className="text-marble">
                            {perm.assetScope.amounts.map((a) => formatBigInt(a)).join(', ')}
                          </div>
                        </div>
                        <div>
                          <div className="text-marble/50">Revocable</div>
                          <div className="text-marble">
                            {perm.revocable.byGrantor ? 'Yes' : 'No'}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>
    </ControlLayout>
  )
}
