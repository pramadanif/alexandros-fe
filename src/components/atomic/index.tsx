/**
 * ALEXANDROS Atomic Components
 * Minimal, reusable UI building blocks
 */

import React from 'react'

// ======================
// Address Components
// ======================
export const AddressBadge: React.FC<{
  address: string
  truncate?: boolean
  showCopy?: boolean
}> = ({ address, truncate = true, showCopy = true }) => {
  const display = truncate ? `${address.slice(0, 6)}...${address.slice(-4)}` : address

  const handleCopy = () => {
    navigator.clipboard.writeText(address)
  }

  return (
    <div className="flex items-center gap-2 font-mono text-sm text-marble bg-stone p-2 rounded">
      <span>{display}</span>
      {showCopy && (
        <button
          onClick={handleCopy}
          className="text-gold hover:text-tyrian transition-colors"
          title="Copy address"
        >
          📋
        </button>
      )}
    </div>
  )
}

// ======================
// Status Badges
// ======================
export type StatusType = 'active' | 'expired' | 'revoked' | 'pending' | 'underperforming'

export const StatusBadge: React.FC<{ status: StatusType; size?: 'sm' | 'md' }> = ({
  status,
  size = 'md',
}) => {
  const statusConfig: Record<StatusType, { bg: string; text: string; label: string }> = {
    active: { bg: 'border-verdigris', text: 'text-verdigris', label: 'Active' },
    expired: { bg: 'border-oxide', text: 'text-oxide', label: 'Expired' },
    revoked: { bg: 'border-marble/30', text: 'text-marble/50', label: 'Revoked' },
    pending: { bg: 'border-gold', text: 'text-gold', label: 'Pending' },
    underperforming: { bg: 'border-oxide', text: 'text-oxide', label: 'Underperforming' },
  }

  const config = statusConfig[status]
  const sizeClass = size === 'sm' ? 'px-2 py-1 text-xs' : 'px-3 py-1.5 text-sm'

  return (
    <div
      className={`${sizeClass} font-mono border ${config.bg} ${config.text} rounded inline-block`}
    >
      {config.label}
    </div>
  )
}

// ======================
// Verification Badge
// ======================
export type VerificationType = 'verified' | 'banned' | 'pending' | 'updated'

export const VerificationBadge: React.FC<{ status: VerificationType }> = ({ status }) => {
  const config: Record<VerificationType, { icon: string; color: string; label: string }> = {
    verified: { icon: '✓', color: 'text-verdigris', label: 'Verified' },
    banned: { icon: '⛔', color: 'text-oxide', label: 'Banned' },
    pending: { icon: '⏳', color: 'text-gold', label: 'Pending' },
    updated: { icon: '🔄', color: 'text-gold', label: 'Updated' },
  }

  const c = config[status]

  return (
    <div className={`flex items-center gap-1 font-mono text-sm ${c.color}`}>
      <span>{c.icon}</span>
      <span>{c.label}</span>
    </div>
  )
}

// ======================
// Metric Card
// ======================
export const MetricCard: React.FC<{
  label: string
  value: string | number
  unit?: string
  direction?: 'up' | 'down' | 'neutral'
}> = ({ label, value, unit, direction = 'neutral' }) => {
  return (
    <div className="bg-stone border border-gold/20 p-4 rounded">
      <div className="text-marble/70 font-mono text-xs uppercase tracking-widest mb-2">
        {label}
      </div>
      <div className="flex items-baseline gap-2">
        <div className="text-2xl font-serif font-bold text-marble">{value}</div>
        {unit && <div className="text-marble/60 text-sm font-mono">{unit}</div>}
      </div>
    </div>
  )
}

// ======================
// Spending Bar
// ======================
export const SpendingBar: React.FC<{
  used: bigint
  total: bigint
  unit?: string
}> = ({ used, total, unit = '$' }) => {
  const percentage = total > 0n ? Number((used * 100n) / total) : 0
  const usedDisplay = (used / 10n ** 18n).toString()
  const totalDisplay = (total / 10n ** 18n).toString()

  return (
    <div className="space-y-2">
      <div className="flex justify-between font-mono text-sm">
        <span className="text-marble">{usedDisplay}</span>
        <span className="text-marble/60">{totalDisplay} {unit}</span>
      </div>
      <div className="w-full h-2 bg-stone border border-gold/20 rounded overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-gold to-tyrian transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

// ======================
// Countdown Timer
// ======================
export const CountdownTimer: React.FC<{ expiresAt: number }> = ({ expiresAt }) => {
  const [remaining, setRemaining] = React.useState<string>('—')

  React.useEffect(() => {
    const update = () => {
      const now = Math.floor(Date.now() / 1000)
      const diff = expiresAt - now

      if (diff <= 0) {
        setRemaining('Expired')
      } else if (diff < 3600) {
        setRemaining(`${Math.floor(diff / 60)}m`)
      } else if (diff < 86400) {
        setRemaining(`${Math.floor(diff / 3600)}h`)
      } else {
        setRemaining(`${Math.floor(diff / 86400)}d`)
      }
    }

    update()
    const interval = setInterval(update, 1000)
    return () => clearInterval(interval)
  }, [expiresAt])

  return <span className="font-mono text-sm text-gold">{remaining}</span>
}

// ======================
// Copy Button
// ======================
export const CopyButton: React.FC<{ text: string; label?: string }> = ({
  text,
  label = 'Copy',
}) => {
  const [copied, setCopied] = React.useState(false)

  const handleCopy = () => {
    navigator.clipboard.writeText(text)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <button
      onClick={handleCopy}
      className="px-3 py-2 font-mono text-sm border border-gold/40 text-gold hover:border-gold hover:bg-gold/5 transition-all rounded"
    >
      {copied ? '✓ Copied' : label}
    </button>
  )
}

// ======================
// Loading State
// ======================
export const LoadingState: React.FC<{ message?: string }> = ({
  message = 'Loading...',
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 gap-4">
      <div className="w-8 h-8 border-2 border-gold border-t-transparent rounded-full animate-spin" />
      <div className="font-mono text-sm text-marble/60">{message}</div>
    </div>
  )
}

// ======================
// Error State
// ======================
export const ErrorState: React.FC<{ error: string; onRetry?: () => void }> = ({
  error,
  onRetry,
}) => {
  return (
    <div className="bg-oxide/10 border border-oxide p-4 rounded space-y-3">
      <div className="font-mono text-sm text-oxide">⚠️ Error</div>
      <div className="font-mono text-sm text-oxide/80">{error}</div>
      {onRetry && (
        <button
          onClick={onRetry}
          className="px-3 py-2 text-sm border border-oxide text-oxide hover:bg-oxide hover:text-obsidian transition-all rounded"
        >
          Retry
        </button>
      )}
    </div>
  )
}

// ======================
// Empty State
// ======================
export const EmptyState: React.FC<{ message: string; icon?: string }> = ({
  message,
  icon = '—',
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-12 gap-2">
      <div className="text-4xl opacity-30">{icon}</div>
      <div className="font-mono text-sm text-marble/60">{message}</div>
    </div>
  )
}

// ======================
// Section Header
// ======================
export const SectionHeader: React.FC<{
  title: string
  subtitle?: string
}> = ({ title, subtitle }) => {
  return (
    <div className="mb-6 border-b border-gold/20 pb-4">
      <h2 className="font-serif text-2xl font-bold text-marble mb-1">{title}</h2>
      {subtitle && <p className="font-mono text-sm text-marble/60">{subtitle}</p>}
    </div>
  )
}

// ======================
// Card Container
// ======================
export const Card: React.FC<{
  children: React.ReactNode
  onClick?: () => void
  className?: string
}> = ({ children, onClick, className = '' }) => {
  return (
    <div
      onClick={onClick}
      className={`border border-gold/20 bg-stone p-6 rounded ${
        onClick ? 'cursor-pointer hover:border-gold hover:shadow-md transition-all' : ''
      } ${className}`}
    >
      {children}
    </div>
  )
}

// ======================
// Modal Container
// ======================
export const Modal: React.FC<{
  isOpen: boolean
  onClose: () => void
  title: string
  children: React.ReactNode
}> = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-obsidian border border-gold/20 rounded max-w-lg w-full mx-4">
        <div className="flex justify-between items-center border-b border-gold/20 p-6">
          <h3 className="font-serif text-xl font-bold text-marble">{title}</h3>
          <button
            onClick={onClose}
            className="text-marble/60 hover:text-marble transition-colors text-xl"
          >
            ✕
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  )
}
