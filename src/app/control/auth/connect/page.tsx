'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  useWalletConnection,
  useEIP7702Authorization,
} from '@/hooks/use-protocol'
import {
  LoadingState,
  ErrorState,
  AddressBadge,
  CopyButton,
} from '@/components/atomic'
import { formatAddress } from '@/lib/format'

export default function ConnectPage() {
  const router = useRouter()
  const { address, chainId, isConnected, isLoading: connectLoading, error: connectError, connect } =
    useWalletConnection()
  const { scope, isLoading: scopeLoading, error: scopeError, sign } = useEIP7702Authorization(chainId)
  const [signingError, setSigningError] = useState<string | null>(null)
  const [isSigning, setIsSigning] = useState(false)

  const handleConnect = async () => {
    try {
      await connect()
    } catch (err) {
      console.error('Connection failed:', err)
    }
  }

  const handleAuthorize = async () => {
    if (!address) return

    setSigningError(null)
    setIsSigning(true)

    try {
      await sign(address as any)
      // On success, redirect to dashboard
      router.push('/control/dashboard')
    } catch (err) {
      setSigningError(err instanceof Error ? err.message : 'Authorization failed')
    } finally {
      setIsSigning(false)
    }
  }

  return (
    <div className="min-h-screen bg-obsidian text-marble">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 px-6 py-4 bg-obsidian/90 backdrop-blur-md border-b border-gold/20">
        <div className="max-w-7xl mx-auto">
          <h1 className="font-serif font-bold text-xl tracking-widest text-gold">ALEXANDROS</h1>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-24 px-6 py-12">
        <div className="max-w-lg mx-auto space-y-12">
          {/* Header */}
          <div className="text-center space-y-2">
            <h2 className="font-serif text-3xl font-bold text-marble">ALEXANDROS Authorization</h2>
            <p className="font-mono text-sm text-marble/60">
              Connect your wallet and authorize delegation
            </p>
          </div>

          {/* Step 1: Connect Wallet */}
          <section className="space-y-4">
            <div className="border border-gold/30 bg-stone p-6 rounded">
              <div className="font-serif text-lg font-bold text-marble mb-4">
                Step 1: Connect Your Wallet
              </div>

              {connectError && (
                <ErrorState error={connectError} onRetry={handleConnect} />
              )}

              {!isConnected ? (
                <button
                  onClick={handleConnect}
                  disabled={connectLoading}
                  className="w-full py-3 px-4 bg-tyrian text-obsidian font-serif font-bold tracking-widest uppercase rounded hover:bg-[#4a012b] transition-all disabled:opacity-50"
                >
                  {connectLoading ? 'Connecting...' : 'Connect MetaMask'}
                </button>
              ) : (
                <div className="space-y-3">
                  <div className="bg-obsidian p-4 rounded border border-verdigris">
                    <div className="font-mono text-xs text-verdigris/70 mb-2">Connected Wallet</div>
                    <AddressBadge address={address || ''} truncate={false} />
                  </div>
                  <div className="text-sm font-mono text-verdigris">✓ Wallet connected</div>
                </div>
              )}
            </div>
          </section>

          {/* Step 2: Review Authorization */}
          {isConnected && (
            <section className="space-y-4">
              <div className="border border-gold/30 bg-stone p-6 rounded space-y-4">
                <div className="font-serif text-lg font-bold text-marble">
                  Step 2: Review Authorization Scope
                </div>

                {scopeError && (
                  <ErrorState error={scopeError} />
                )}

                {scopeLoading && (
                  <LoadingState message="Loading permission scope..." />
                )}

                {scope && !scopeLoading && (
                  <div className="space-y-4">
                    {/* Manager Agent */}
                    <div className="bg-obsidian p-4 rounded border border-gold/20">
                      <div className="font-mono text-xs text-gold/70 mb-2">Manager Agent Address</div>
                      <AddressBadge address={scope.managerAgent} />
                    </div>

                    {/* Permission Scope Details */}
                    <div className="bg-obsidian p-4 rounded border border-gold/20 space-y-3">
                      <div className="font-mono text-xs text-gold/70 uppercase tracking-widest font-bold">
                        Permission Scope Limits
                      </div>

                      <div>
                        <div className="text-sm text-marble/70 mb-1">Max Spending Cap</div>
                        <div className="font-mono text-lg font-bold text-marble">
                          {scope.spendingCap} {scope.asset ? 'units' : 'ETH'}
                        </div>
                      </div>

                      {scope.duration && (
                        <div>
                          <div className="text-sm text-marble/70 mb-1">Duration</div>
                          <div className="font-mono text-marble">
                            {Math.floor(scope.duration / 86400)} days
                          </div>
                        </div>
                      )}

                      <div>
                        <div className="text-sm text-marble/70 mb-1">Revocation Rights</div>
                        <div className="font-mono text-marble">At-will by account owner</div>
                      </div>
                    </div>

                    {/* Warning */}
                    <div className="bg-oxide/10 border border-oxide p-4 rounded space-y-2">
                      <div className="font-mono text-sm text-oxide font-bold">⚠️ Important</div>
                      <div className="font-mono text-sm text-oxide/80">
                        You can revoke this authorization at any time from your dashboard. Review all
                        permissions carefully before signing.
                      </div>
                    </div>

                    {/* Expandable Raw Data */}
                    <details className="bg-obsidian p-4 rounded border border-gold/20">
                      <summary className="cursor-pointer font-mono text-sm text-gold hover:text-marble transition-colors">
                        Show raw permission data
                      </summary>
                      <pre className="mt-3 text-xs text-marble/60 overflow-auto max-h-48 p-2 bg-stone rounded border border-gold/10">
                        {JSON.stringify(scope, null, 2)}
                      </pre>
                    </details>
                  </div>
                )}
              </div>
            </section>
          )}

          {/* Step 3: Sign Authorization */}
          {isConnected && scope && (
            <section className="space-y-4">
              <div className="border border-gold/30 bg-stone p-6 rounded space-y-4">
                <div className="font-serif text-lg font-bold text-marble">
                  Step 3: Sign EIP-7702 Authorization
                </div>

                {signingError && (
                  <ErrorState error={signingError} />
                )}

                <button
                  onClick={handleAuthorize}
                  disabled={isSigning}
                  className="w-full py-3 px-4 bg-gold text-obsidian font-serif font-bold tracking-widest uppercase rounded hover:bg-gold/90 transition-all disabled:opacity-50"
                >
                  {isSigning ? 'Signing in MetaMask...' : 'Sign EIP-7702 Authorization'}
                </button>

                <p className="font-mono text-xs text-marble/60 text-center">
                  You will be prompted to sign with MetaMask Smart Accounts
                </p>
              </div>
            </section>
          )}

          {/* Footer */}
          <div className="text-center">
            <p className="font-mono text-xs text-marble/40">
              © 2024 ALEXANDROS PROTOCOL. ALL RIGHTS RESERVED.
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
