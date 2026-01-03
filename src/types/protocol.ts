/**
 * ALEXANDROS Protocol Type Definitions
 * Systems-oriented types for permission, agent, and performance data
 */

// ======================
// Address & Chain Types
// ======================
export type Address = string & { readonly __brand: 'Address' }
export type TxHash = string & { readonly __brand: 'TxHash' }
export type BlockNumber = number & { readonly __brand: 'BlockNumber' }

export const createAddress = (addr: string): Address => {
  if (!addr.startsWith('0x') || addr.length !== 42) {
    throw new Error('Invalid Ethereum address')
  }
  return addr.toLowerCase() as Address
}

export const createTxHash = (hash: string): TxHash => {
  if (!hash.startsWith('0x') || hash.length !== 66) {
    throw new Error('Invalid transaction hash')
  }
  return hash.toLowerCase() as TxHash
}

// ======================
// Permission Types
// ======================
export type PermissionStatus = 'active' | 'expired' | 'revoked' | 'pending'

export interface AssetScope {
  tokens: Address[]
  amounts: bigint[]
}

export interface ContractScope {
  whitelist?: Address[]
  blacklist?: Address[]
}

export interface FunctionScope {
  selectors: string[]
}

export interface TimeBounds {
  start: BlockNumber
  end: BlockNumber | null
}

export interface RevocationCapability {
  byGrantor: boolean
  byGrantee: boolean
}

export interface Permission {
  id: string
  grantor: Address
  grantee: Address
  assetScope: AssetScope
  contractScope?: ContractScope
  functionScope?: FunctionScope
  timeBounds: TimeBounds
  revocable: RevocationCapability
  status: PermissionStatus
  revokedAt?: BlockNumber
  revokedReason?: 'underperformance' | 'user' | 'protocol' | 'expired'
  revokedTx?: TxHash
  createdAt: number
  updatedAt: number
}

// ======================
// Smart Account Types
// ======================
export interface SmartAccountState {
  address: Address
  chainId: number
  balance: bigint
  nonce: number
  status: 'active' | 'idle' | 'pending_auth'
  managerAgent?: {
    address: Address
    verificationStatus: 'verified' | 'banned' | 'pending'
  }
}

// ======================
// Agent Types (ERC-8004)
// ======================
export type RiskProfile = 'conservative' | 'moderate' | 'aggressive'
export type VerificationStatus = 'verified' | 'banned' | 'pending' | 'updated'
export type StrategyType = 'yield' | 'swap' | 'bridge' | 'dex_aggregation' | 'custom'

export interface AgentMetadata {
  id: Address
  name: string
  codeHash: string
  verificationStatus: VerificationStatus
  riskProfile: RiskProfile
  strategyType: StrategyType
  description?: string
  recommendedSpendLimit?: bigint
  recommendedTimeLimit?: number // seconds
  supportedAssets: Address[]
  currentDelegators: number
  lastRegistryUpdate: number
  registrationDate: number
  codeUpdates?: {
    timestamp: number
    oldHash: string
    newHash: string
  }[]
  banReason?: string
  banDate?: number
}

// ======================
// Performance Types (Envio)
// ======================
export interface AgentPerformance {
  agentId: Address
  timeRange: [number, number]
  metrics: {
    roi: number
    drawdown: number
    gasEfficiency: bigint
    executionCount: number
    successRate: number
    lastExecution: number
  }
  permissions: {
    activeLimit: bigint
    usedThisPeriod: bigint
    expiresAt: number | null
    lastModified: {
      timestamp: number
      reason: 'user' | 'underperformance' | 'admin' | 'expired'
      modifiedBy: Address
    }
  }
}

export type AuditEventType =
  | 'permission_granted'
  | 'permission_revoked'
  | 'agent_execution'
  | 'registry_update'
  | 'permission_expired'
  | 'policy_violation'

export interface ExecutionEvent {
  timestamp: number
  txHash: TxHash
  type: AuditEventType
  details: {
    assetToken?: Address
    assetAmount?: bigint
    roiOnTx?: number
    newLimit?: bigint
    reason?: string
    grantor?: Address
    grantee?: Address
    initiatedBy?: 'user' | 'protocol' | 'system' | 'manager'
    status: 'success' | 'failed' | 'pending'
  }
}

export interface AuditEvent extends ExecutionEvent {
  id: string
  blockNumber: BlockNumber
}

// ======================
// Authorization Types
// ======================
export interface AuthorizationPayload {
  managerAgent: Address
  spendingCap: bigint
  asset: Address
  duration?: number
  revocationRights: 'at_will' | 'bounded'
}

export interface AuthorizationSignature {
  payload: AuthorizationPayload
  signature: string
  timestamp: number
  chainId: number
}

// ======================
// UI State Types
// ======================
export interface FilterOptions {
  timeRange?: 'last_7d' | 'last_30d' | 'last_90d' | 'all_time' | [number, number]
  status?: PermissionStatus[]
  asset?: Address[]
  agent?: Address[]
  initiatedBy?: ('user' | 'protocol' | 'system' | 'manager')[]
  riskProfile?: RiskProfile[]
  strategyType?: StrategyType[]
}

export interface PaginationState {
  page: number
  pageSize: number
  total: number
}

// ======================
// API Response Types
// ======================
export interface ApiResponse<T> {
  data: T
  timestamp: number
  error?: string
}

export interface ListResponse<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
}
