/**
 * Utility functions for formatting and data manipulation
 */

export function formatAddress(address: string, truncate = true): string {
  if (!truncate) return address
  return `${address.slice(0, 6)}...${address.slice(-4)}`
}

export function formatBigInt(value: bigint, decimals = 18): string {
  const divisor = 10n ** BigInt(decimals)
  const whole = value / divisor
  const remainder = value % divisor

  if (remainder === 0n) {
    return whole.toString()
  }

  const fractional = remainder.toString().padStart(decimals, '0').replace(/0+$/, '')
  return `${whole}.${fractional}`
}

export function formatUSD(value: bigint | number, decimals = 2): string {
  let num: number
  if (typeof value === 'bigint') {
    num = Number(value)
  } else {
    num = value
  }

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(num)
}

export function formatPercent(value: number, decimals = 2): string {
  return (value * 100).toFixed(decimals) + '%'
}

export function formatTimestamp(timestamp: number): string {
  return new Date(timestamp * 1000).toLocaleString()
}

export function formatRelativeTime(timestamp: number): string {
  const now = Math.floor(Date.now() / 1000)
  const diff = now - timestamp

  if (diff < 60) return 'Just now'
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`
  if (diff < 604800) return `${Math.floor(diff / 86400)}d ago`

  return formatTimestamp(timestamp)
}

export function formatGasEfficiency(gasWei: bigint): string {
  const gwei = Number(gasWei) / 1e9
  return `${gwei.toFixed(2)}gᵂ`
}

export function getTimeRangeTimestamps(
  range: 'last_7d' | 'last_30d' | 'last_90d' | 'all_time'
): [number, number] {
  const now = Math.floor(Date.now() / 1000)
  const oneDay = 86400

  switch (range) {
    case 'last_7d':
      return [now - oneDay * 7, now]
    case 'last_30d':
      return [now - oneDay * 30, now]
    case 'last_90d':
      return [now - oneDay * 90, now]
    case 'all_time':
      return [0, now]
  }
}

export function truncateText(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  return text.slice(0, maxLength - 3) + '...'
}

export function sortByDate<T extends { timestamp: number }>(
  items: T[],
  order: 'asc' | 'desc' = 'desc'
): T[] {
  return [...items].sort((a, b) =>
    order === 'desc' ? b.timestamp - a.timestamp : a.timestamp - b.timestamp
  )
}

export function groupByDate<T extends { timestamp: number }>(items: T[]) {
  const groups: Record<string, T[]> = {}

  items.forEach((item) => {
    const date = new Date(item.timestamp * 1000).toLocaleDateString()
    if (!groups[date]) {
      groups[date] = []
    }
    groups[date].push(item)
  })

  return groups
}
