'use client'

import React, { useState, useEffect } from 'react'
import Link from 'next/link'
import { useWalletConnection, useSmartAccountState, useActivePermissions, useAuditLog, useAgentPerformance } from '@/hooks/use-protocol'
import {
  LoadingState,
  ErrorState,
  EmptyState,
  SectionHeader,
  Card,
  StatusBadge,
  MetricCard,
  CountdownTimer,
  AddressBadge,
  SpendingBar,
} from '@/components/atomic'
import ControlLayout from '@/app/control/layout'
import { formatAddress, getTimeRangeTimestamps, formatBigInt, formatRelativeTime } from '@/lib/format'

export default function DashboardPage() {
  const { address, isConnected } = useWalletConnection()
  const { state: accountState, isLoading: accountLoading, error: accountError, refresh: refreshAccount } =
    useSmartAccountState(address || null)
  const { permissions, isLoading: permLoading, error: permError } = useActivePermissions(address || null)
  const { events, isLoading: auditLoading } = useAuditLog(address || null, {
    pageSize: 5,
  })
  const timeRange = getTimeRangeTimestamps('last_7d')

  const [performanceData, setPerformanceData] = useState<any>(null)

  // Get manager performance if manager exists
  useEffect(() => {
    if (accountState?.managerAgent) {
      // This would call useAgentPerformance hook
      // For now, mock the data
      setPerformanceData({
        roi: 0.025, // 2.5%
        executionCount: 12,
        gasEfficiency: 150000000000, // in wei
      })
    }
  }, [accountState?.managerAgent])

  if (!isConnected) {
    return (
      <ControlLayout>
        <div className="flex flex-col items-center justify-center py-24 gap-4">
          <div className="text-4xl opacity-30">🔒</div>
          <div className="font-mono text-marble/60">Wallet not connected</div>
          <Link
            href="/control/auth/connect"
            className="px-6 py-2 bg-tyrian text-obsidian font-serif font-bold rounded hover:bg-[#4a012b] transition-all"
          >
            Connect Wallet
          </Link>
        </div>
      </ControlLayout>
    )
  }

  return (
    <ControlLayout>
      {/* Account Info Header */}
      <div className="mb-12 space-y-4">
        <SectionHeader
          title="Smart Account Overview"
          subtitle="Current status, permissions, and key metrics"
        />

        {accountError && <ErrorState error={accountError} onRetry={refreshAccount} />}

        {accountLoading && <LoadingState message="Loading account state..." />}

        {accountState && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <div className="font-mono text-xs text-gold/70 mb-2">Smart Account Address</div>
              <AddressBadge address={formatAddress(accountState.address, false)} showCopy />
            </Card>

            <Card>
              <div className="font-mono text-xs text-gold/70 mb-2">Account Status</div>
              <div className="flex items-center gap-2">
                <StatusBadge status={accountState.status as any} />
                <span className="font-mono text-sm text-marble/60">Chain ID: {accountState.chainId}</span>
              </div>
            </Card>
          </div>
        )}
      </div>

      {/* Active Permissions Section */}
      <div className="mb-12 space-y-4">
        <div className="flex justify-between items-center">
          <SectionHeader title="Active Permissions" subtitle="Root permission and sub-agents" />
          <Link
            href="/control/permissions"
            className="font-mono text-sm text-gold hover:text-marble transition-colors"
          >
            View full hierarchy →
          </Link>
        </div>

        {permError && <ErrorState error={permError} />}

        {permLoading && <LoadingState message="Loading permissions..." />}

        {permissions.length === 0 ? (
          <EmptyState message="No active permissions" />
        ) : (
          <div className="space-y-3">
            {permissions.slice(0, 5).map((perm) => (
              <Card key={perm.id} onClick={() => window.location.href = `/control/permissions#${perm.id}`}>
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="font-mono text-xs text-marble/70 mb-1">
                      {formatAddress(perm.grantee)} → {formatAddress(perm.grantor)}
                    </div>
                    <div className="flex items-center gap-2">
                      <StatusBadge status={perm.status} size="sm" />
                      {perm.timeBounds.end && (
                        <CountdownTimer expiresAt={perm.timeBounds.end} />
                      )}
                    </div>
                  </div>
                  {perm.assetScope.amounts.length > 0 && (
                    <div className="text-right">
                      <div className="font-mono text-xs text-marble/70 mb-1">Spending Limit</div>
                      <div className="font-serif font-bold text-marble">
                        {formatBigInt(perm.assetScope.amounts[0])} tokens
                      </div>
                    </div>
                  )}
                </div>
              </Card>
            ))}

            {permissions.length > 5 && (
              <div className="text-center">
                <Link
                  href="/control/permissions"
                  className="font-mono text-sm text-gold hover:text-marble transition-colors"
                >
                  View all {permissions.length} permissions →
                </Link>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Performance Metrics */}
      {performanceData && (
        <div className="mb-12 space-y-4">
          <SectionHeader
            title="Manager Performance (Last 7 Days)"
            subtitle="Envio-sourced metrics"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <MetricCard
              label="ROI"
              value={`+${(performanceData.roi * 100).toFixed(2)}%`}
              direction="up"
            />
            <MetricCard
              label="Executions"
              value={performanceData.executionCount}
            />
            <MetricCard
              label="Avg Gas"
              value={(performanceData.gasEfficiency / 1e9).toFixed(2)}
              unit="gᵂ"
            />
          </div>

          <Link
            href="/control/performance"
            className="inline-block font-mono text-sm text-gold hover:text-marble transition-colors"
          >
            View detailed metrics →
          </Link>
        </div>
      )}

      {/* Recent Activity */}
      <div className="mb-12 space-y-4">
        <div className="flex justify-between items-center">
          <SectionHeader title="Recent Activity (Last 5 Events)" />
          <Link
            href="/control/audit"
            className="font-mono text-sm text-gold hover:text-marble transition-colors"
          >
            View audit log →
          </Link>
        </div>

        {auditLoading && <LoadingState message="Loading audit log..." />}

        {events.length === 0 ? (
          <EmptyState message="No recent events" />
        ) : (
          <div className="space-y-3">
            {events.slice(0, 5).map((event) => (
              <Card key={event.id}>
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <div className="font-mono text-xs text-gold/70 mb-1">
                      {formatRelativeTime(event.timestamp)}
                    </div>
                    <div className="font-mono text-sm text-marble">
                      {event.type.replace('_', ' ').toUpperCase()}
                    </div>
                    {event.details.reason && (
                      <div className="font-mono text-xs text-marble/60 mt-1">
                        Reason: {event.details.reason}
                      </div>
                    )}
                  </div>
                  <div className="text-right">
                    <StatusBadge status={event.details.status as any} size="sm" />
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="space-y-4">
        <SectionHeader title="Quick Actions" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button className="border border-gold/30 bg-stone p-4 rounded font-serif font-bold text-marble hover:border-gold hover:bg-stone/80 transition-all">
            Revoke Manager Agent
          </button>
          <button className="border border-gold/30 bg-stone p-4 rounded font-serif font-bold text-marble hover:border-gold hover:bg-stone/80 transition-all">
            Adjust Spending Caps
          </button>
          <button className="border border-gold/30 bg-stone p-4 rounded font-serif font-bold text-marble hover:border-gold hover:bg-stone/80 transition-all">
            View Authorization Code
          </button>
          <button className="border border-gold/30 bg-stone p-4 rounded font-serif font-bold text-marble hover:border-gold hover:bg-stone/80 transition-all">
            Refresh Data
          </button>
        </div>
      </div>
    </ControlLayout>
  )
}
