/**
 * ALEXANDROS React Hooks
 * Data fetching, wallet state, and local state management
 */

'use client'

import { useEffect, useState, useCallback } from 'react'
import {
  Address,
  Permission,
  AgentMetadata,
  AgentPerformance,
  AuditEvent,
  SmartAccountState,
  ListResponse,
  FilterOptions,
} from '@/types/protocol'
import { apiClient, envioClient, smartAccountProvider } from '@/lib/api-client'

// ======================
// Wallet & Connection
// ======================
export function useWalletConnection() {
  const [address, setAddress] = useState<Address | null>(null)
  const [isConnected, setIsConnected] = useState(false)
  const [chainId, setChainId] = useState<number | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const connect = useCallback(async () => {
    setIsLoading(true)
    setError(null)

    try {
      // This will integrate with MetaMask Smart Accounts Kit
      if (typeof window !== 'undefined' && (window as any).ethereum) {
        const accounts = await (window as any).ethereum.request({
          method: 'eth_requestAccounts',
        })
        const chain = await (window as any).ethereum.request({
          method: 'eth_chainId',
        })

        setAddress(accounts[0])
        setChainId(parseInt(chain, 16))
        setIsConnected(true)
      } else {
        throw new Error('MetaMask not found')
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Connection failed')
    } finally {
      setIsLoading(false)
    }
  }, [])

  return { address, isConnected, chainId, isLoading, error, connect }
}

// ======================
// Smart Account State
// ======================
export function useSmartAccountState(address: Address | null) {
  const [state, setState] = useState<SmartAccountState | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    if (!address) return

    setIsLoading(true)
    setError(null)

    try {
      const result = await smartAccountProvider.getState(address)
      setState(result)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch account state')
    } finally {
      setIsLoading(false)
    }
  }, [address])

  useEffect(() => {
    refresh()
    const interval = setInterval(refresh, 10000) // Poll every 10s
    return () => clearInterval(interval)
  }, [refresh])

  return { state, isLoading, error, refresh }
}

// ======================
// Permissions
// ======================
export function useActivePermissions(accountAddress: Address | null) {
  const [permissions, setPermissions] = useState<Permission[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    if (!accountAddress) return

    setIsLoading(true)
    setError(null)

    try {
      const result = await apiClient.getActivePermissions(accountAddress)
      setPermissions(result.data.items)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch permissions')
    } finally {
      setIsLoading(false)
    }
  }, [accountAddress])

  useEffect(() => {
    refresh()
    const interval = setInterval(refresh, 10000)
    return () => clearInterval(interval)
  }, [refresh])

  return { permissions, isLoading, error, refresh }
}

// ======================
// Agents
// ======================
export function useAgentRegistry(filters?: FilterOptions) {
  const [agents, setAgents] = useState<AgentMetadata[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    setIsLoading(true)
    setError(null)

    try {
      const result = await apiClient.getAllAgents(filters)
      setAgents(result.data.items)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch agents')
    } finally {
      setIsLoading(false)
    }
  }, [filters])

  useEffect(() => {
    refresh()
  }, [refresh])

  return { agents, isLoading, error, refresh }
}

export function useAgent(agentId: Address | null) {
  const [agent, setAgent] = useState<AgentMetadata | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    if (!agentId) return

    const fetch = async () => {
      setIsLoading(true)
      setError(null)

      try {
        const result = await apiClient.getAgent(agentId)
        setAgent(result.data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch agent')
      } finally {
        setIsLoading(false)
      }
    }

    fetch()
  }, [agentId])

  return { agent, isLoading, error }
}

// ======================
// Performance
// ======================
export function useAgentPerformance(
  agentId: Address | null,
  timeRange: [number, number]
) {
  const [performance, setPerformance] = useState<AgentPerformance | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    if (!agentId) return

    setIsLoading(true)
    setError(null)

    try {
      const result = await apiClient.getAgentPerformance(agentId, timeRange)
      setPerformance(result.data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch performance')
    } finally {
      setIsLoading(false)
    }
  }, [agentId, timeRange])

  useEffect(() => {
    refresh()
    const interval = setInterval(refresh, 10000)
    return () => clearInterval(interval)
  }, [refresh])

  return { performance, isLoading, error, refresh }
}

// ======================
// Audit Log
// ======================
export function useAuditLog(
  accountAddress: Address | null,
  filters?: FilterOptions & { page?: number; pageSize?: number }
) {
  const [events, setEvents] = useState<AuditEvent[]>([])
  const [total, setTotal] = useState(0)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const refresh = useCallback(async () => {
    if (!accountAddress) return

    setIsLoading(true)
    setError(null)

    try {
      const result = await apiClient.getAuditLog(accountAddress, filters)
      setEvents(result.data.items)
      setTotal(result.data.total)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch audit log')
    } finally {
      setIsLoading(false)
    }
  }, [accountAddress, filters])

  useEffect(() => {
    refresh()
  }, [refresh])

  return { events, total, isLoading, error, refresh }
}

// ======================
// Authorization Flow
// ======================
export function useEIP7702Authorization(chainId: number | null) {
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [scope, setScope] = useState<any>(null)

  useEffect(() => {
    if (!chainId) return

    const fetch = async () => {
      setIsLoading(true)
      setError(null)

      try {
        const result = await apiClient.getPermissionScope(chainId)
        setScope(result.data)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch scope')
      } finally {
        setIsLoading(false)
      }
    }

    fetch()
  }, [chainId])

  const sign = useCallback(
    async (walletAddress: Address) => {
      try {
        setError(null)

        if (!scope) throw new Error('Scope not loaded')

        // This will sign the actual EIP-7702 payload
        if (typeof window !== 'undefined' && (window as any).ethereum) {
          const signature = await (window as any).ethereum.request({
            method: 'personal_sign',
            params: [JSON.stringify(scope), walletAddress],
          })

          await apiClient.submitAuthorization({
            signature,
            walletAddress,
            chainId: chainId!,
          })

          return signature
        } else {
          throw new Error('MetaMask not available')
        }
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Signing failed'
        setError(message)
        throw err
      }
    },
    [scope, chainId]
  )

  return { scope, isLoading, error, sign }
}
