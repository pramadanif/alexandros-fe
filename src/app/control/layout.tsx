'use client'

import React from 'react'
import Link from 'next/link'

export default function ControlLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-obsidian text-marble">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 px-6 py-4 bg-obsidian/90 backdrop-blur-md border-b border-gold/20">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link href="/control/dashboard" className="font-serif font-bold text-xl tracking-widest text-gold hover:text-marble transition-colors">
            ALEXANDROS
          </Link>
          <div className="flex gap-8 font-mono text-xs tracking-wider text-marble/60">
            <Link
              href="/control/dashboard"
              className="hover:text-gold transition-colors"
            >
              DASHBOARD
            </Link>
            <Link
              href="/control/permissions"
              className="hover:text-gold transition-colors"
            >
              PERMISSIONS
            </Link>
            <Link
              href="/control/agents"
              className="hover:text-gold transition-colors"
            >
              AGENTS
            </Link>
            <Link
              href="/control/performance"
              className="hover:text-gold transition-colors"
            >
              PERFORMANCE
            </Link>
            <Link
              href="/control/audit"
              className="hover:text-gold transition-colors"
            >
              AUDIT
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-24 px-6 py-12">
        <div className="max-w-7xl mx-auto">{children}</div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gold/20 bg-stone py-8 px-6 mt-24">
        <div className="max-w-7xl mx-auto text-center font-mono text-xs text-marble/40">
          © 2024 ALEXANDROS PROTOCOL. ALL RIGHTS RESERVED.
        </div>
      </footer>
    </div>
  )
}
