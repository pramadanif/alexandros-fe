/**
 * ALEXANDROS API Client
 * Handles communication with:
 * - Backend API
 * - Envio GraphQL
 * - Smart Account state
 * - ERC-8004 Registry
 */

import {
  Address,
  AgentMetadata,
  AgentPerformance,
  AuditEvent,
  Permission,
  SmartAccountState,
  ListResponse,
  ApiResponse,
  FilterOptions,
} from '@/types/protocol'

// API Configuration
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api'
const ENVIO_URL = process.env.NEXT_PUBLIC_ENVIO_URL || 'http://localhost:8000/graphql'

// ======================
// HTTP Client
// ======================
class APIClient {
  private baseUrl: string

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    try {
      const response = await fetch(`${this.baseUrl}${endpoint}`, {
        headers: {
          'Content-Type': 'application/json',
          ...options.headers,
        },
        ...options,
      })

      if (!response.ok) {
        throw new Error(`API error: ${response.status}`)
      }

      return await response.json()
    } catch (error) {
      console.error('API request failed:', error)
      throw error
    }
  }

  // Auth endpoints
  async getPermissionScope(chainId: number) {
    return this.request<{
      managerAgent: Address
      spendingCap: string
      asset: Address
      duration: number
    }>('/auth/permission-scope', {
      method: 'GET',
    })
  }

  async submitAuthorization(payload: {
    signature: string
    walletAddress: Address
    chainId: number
  }) {
    return this.request('/auth/authorize', {
      method: 'POST',
      body: JSON.stringify(payload),
    })
  }

  // Account endpoints
  async getSmartAccountState(address: Address) {
    return this.request<SmartAccountState>(`/account/${address}`, {
      method: 'GET',
    })
  }

  async getActivePermissions(accountAddress: Address) {
    return this.request<ListResponse<Permission>>(
      `/account/${accountAddress}/permissions`,
      {
        method: 'GET',
      }
    )
  }

  // Agent endpoints
  async getAllAgents(filters?: FilterOptions) {
    const params = new URLSearchParams()
    if (filters?.riskProfile) {
      params.append('riskProfile', filters.riskProfile.join(','))
    }
    if (filters?.strategyType) {
      params.append('strategyType', filters.strategyType.join(','))
    }

    return this.request<ListResponse<AgentMetadata>>(
      `/agents?${params.toString()}`,
      {
        method: 'GET',
      }
    )
  }

  async getAgent(agentId: Address) {
    return this.request<AgentMetadata>(`/agents/${agentId}`, {
      method: 'GET',
    })
  }

  // Performance endpoints
  async getManagerPerformance(
    managerId: Address,
    timeRange: [number, number]
  ) {
    return this.request<AgentPerformance>(
      `/performance/manager/${managerId}?from=${timeRange[0]}&to=${timeRange[1]}`,
      {
        method: 'GET',
      }
    )
  }

  async getAgentPerformance(
    agentId: Address,
    timeRange: [number, number]
  ) {
    return this.request<AgentPerformance>(
      `/performance/agent/${agentId}?from=${timeRange[0]}&to=${timeRange[1]}`,
      {
        method: 'GET',
      }
    )
  }

  // Audit endpoints
  async getAuditLog(
    accountAddress: Address,
    filters?: FilterOptions & { page?: number; pageSize?: number }
  ) {
    const params = new URLSearchParams()
    if (filters?.timeRange && Array.isArray(filters.timeRange)) {
      params.append('from', String(filters.timeRange[0]))
      params.append('to', String(filters.timeRange[1]))
    }
    if (filters?.status) {
      params.append('status', filters.status.join(','))
    }
    if (filters?.page) params.append('page', String(filters.page))
    if (filters?.pageSize) params.append('pageSize', String(filters.pageSize))

    return this.request<ListResponse<AuditEvent>>(
      `/audit/${accountAddress}?${params.toString()}`,
      {
        method: 'GET',
      }
    )
  }

  async getAuditSummary(accountAddress: Address, timeRange: [number, number]) {
    return this.request(`/audit/${accountAddress}/summary?from=${timeRange[0]}&to=${timeRange[1]}`, {
      method: 'GET',
    })
  }
}

// ======================
// Envio GraphQL Client
// ======================
class EnvioClient {
  private url: string

  constructor(url: string = ENVIO_URL) {
    this.url = url
  }

  private async query<T>(query: string, variables?: Record<string, any>): Promise<T> {
    try {
      const response = await fetch(this.url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query, variables }),
      })

      if (!response.ok) {
        throw new Error(`GraphQL error: ${response.status}`)
      }

      const result = await response.json()
      if (result.errors) {
        throw new Error(`GraphQL error: ${result.errors[0].message}`)
      }

      return result.data as T
    } catch (error) {
      console.error('Envio GraphQL query failed:', error)
      throw error
    }
  }

  async getAgentPerformance(agentId: Address, timeRange: [number, number]) {
    const query = `
      query AgentPerformance($agentId: String!, $from: Int!, $to: Int!) {
        agentPerformance(id: $agentId, from: $from, to: $to) {
          roi
          drawdown
          gasEfficiency
          executionCount
          successRate
          lastExecution
        }
      }
    `
    return this.query<{ agentPerformance: AgentPerformance }>(query, {
      agentId,
      from: timeRange[0],
      to: timeRange[1],
    })
  }

  async getAuditEvents(
    accountId: Address,
    timeRange: [number, number],
    filters?: FilterOptions
  ) {
    const query = `
      query AuditEvents($accountId: String!, $from: Int!, $to: Int!) {
        auditEvents(accountId: $accountId, from: $from, to: $to) {
          id
          timestamp
          txHash
          type
          details {
            assetToken
            assetAmount
            roiOnTx
            reason
            initiatedBy
            status
          }
        }
      }
    `
    return this.query<{ auditEvents: AuditEvent[] }>(query, {
      accountId,
      from: timeRange[0],
      to: timeRange[1],
    })
  }

  async getSubAgentStatus(agentIds: Address[]) {
    const query = `
      query SubAgentStatus($ids: [String!]!) {
        subAgents(ids: $ids) {
          id
          status
          roi
          executionCount
          lastExecution
        }
      }
    `
    return this.query<{ subAgents: any[] }>(query, { ids: agentIds })
  }
}

// ======================
// Smart Account Provider
// ======================
class SmartAccountProvider {
  // Mock implementation - will integrate with actual Smart Account SDK
  async getState(address: Address): Promise<SmartAccountState> {
    // In production, this would:
    // 1. Call MetaMask Smart Accounts Kit
    // 2. Query actual smart account state
    // 3. Cache results with TTL
    return {
      address,
      chainId: 1,
      balance: 0n,
      nonce: 0,
      status: 'idle',
    }
  }

  async getPermissions(address: Address): Promise<Permission[]> {
    // Would query EIP-7702 permissions registry
    return []
  }
}

// ======================
// Singleton Instances
// ======================
export const apiClient = new APIClient()
export const envioClient = new EnvioClient()
export const smartAccountProvider = new SmartAccountProvider()

// Export types for convenience
export type { APIClient, EnvioClient, SmartAccountProvider }
